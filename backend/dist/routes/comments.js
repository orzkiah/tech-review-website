"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const connection_1 = require("../database/connection");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.get('/', async (req, res) => {
    try {
        const { product_id, article_id, page = 1, limit = 20, sortBy = 'created_at', sortOrder = 'DESC' } = req.query;
        if (!product_id && !article_id) {
            return res.status(400).json({
                success: false,
                message: 'Either product_id or article_id is required'
            });
        }
        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE c.is_approved = true';
        const queryParams = [];
        let paramIndex = 1;
        if (product_id) {
            whereClause += ` AND c.product_id = $${paramIndex++}`;
            queryParams.push(product_id);
        }
        if (article_id) {
            whereClause += ` AND c.article_id = $${paramIndex++}`;
            queryParams.push(article_id);
        }
        const validSortFields = ['created_at', 'rating'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
        const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';
        const countQuery = `
      SELECT COUNT(*) as total
      FROM comments c
      ${whereClause}
    `;
        const countResult = await (0, connection_1.query)(countQuery, queryParams);
        const total = parseInt(countResult.rows[0].total);
        const commentsQuery = `
      SELECT 
        c.id, c.content, c.rating, c.created_at,
        u.name as author_name, u.avatar as author_avatar,
        (SELECT COUNT(*) FROM comments WHERE parent_id = c.id AND is_approved = true) as reply_count
      FROM comments c
      LEFT JOIN users u ON c.author_id = u.id
      ${whereClause} AND c.parent_id IS NULL
      ORDER BY c.${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;
        queryParams.push(Number(limit), offset);
        const commentsResult = await (0, connection_1.query)(commentsQuery, queryParams);
        for (let comment of commentsResult.rows) {
            const repliesQuery = `
        SELECT 
          c.id, c.content, c.rating, c.created_at,
          u.name as author_name, u.avatar as author_avatar
        FROM comments c
        LEFT JOIN users u ON c.author_id = u.id
        WHERE c.parent_id = $1 AND c.is_approved = true
        ORDER BY c.created_at ASC
      `;
            const repliesResult = await (0, connection_1.query)(repliesQuery, [comment.id]);
            comment.replies = repliesResult.rows;
        }
        res.json({
            success: true,
            data: {
                comments: commentsResult.rows,
                pagination: {
                    page: Number(page),
                    limit: Number(limit),
                    total,
                    totalPages: Math.ceil(total / Number(limit)),
                    hasNext: offset + Number(limit) < total,
                    hasPrev: Number(page) > 1
                }
            }
        });
    }
    catch (error) {
        console.error('Get comments error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const { product_id, article_id, content, rating, parent_id } = req.body;
        if (!content) {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }
        if (!product_id && !article_id) {
            return res.status(400).json({
                success: false,
                message: 'Either product_id or article_id is required'
            });
        }
        if (rating && (rating < 0 || rating > 5)) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 0 and 5'
            });
        }
        if (parent_id) {
            const parentCheck = await (0, connection_1.query)('SELECT id FROM comments WHERE id = $1', [parent_id]);
            if (parentCheck.rows.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Parent comment not found'
                });
            }
        }
        const result = await (0, connection_1.query)(`INSERT INTO comments (product_id, article_id, author_id, content, rating, parent_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`, [product_id, article_id, req.user.userId, content, rating, parent_id]);
        const authorQuery = await (0, connection_1.query)('SELECT name, avatar FROM users WHERE id = $1', [req.user.userId]);
        const comment = {
            ...result.rows[0],
            author_name: authorQuery.rows[0].name,
            author_avatar: authorQuery.rows[0].avatar,
            replies: []
        };
        res.status(201).json({
            success: true,
            message: 'Comment created successfully and is pending approval',
            data: { comment }
        });
    }
    catch (error) {
        console.error('Create comment error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { content, rating } = req.body;
        const commentCheck = await (0, connection_1.query)('SELECT * FROM comments WHERE id = $1', [id]);
        if (commentCheck.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }
        const comment = commentCheck.rows[0];
        const isAuthor = comment.author_id === req.user.userId;
        const isAdmin = req.user.role === 'admin';
        if (!isAuthor && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions'
            });
        }
        const result = await (0, connection_1.query)(`UPDATE comments 
       SET content = COALESCE($1, content),
           rating = COALESCE($2, rating),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`, [content, rating, id]);
        res.json({
            success: true,
            message: 'Comment updated successfully',
            data: { comment: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update comment error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const commentCheck = await (0, connection_1.query)('SELECT * FROM comments WHERE id = $1', [id]);
        if (commentCheck.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }
        const comment = commentCheck.rows[0];
        const isAuthor = comment.author_id === req.user.userId;
        const isAdmin = req.user.role === 'admin';
        if (!isAuthor && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions'
            });
        }
        const result = await (0, connection_1.query)('DELETE FROM comments WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }
        res.json({
            success: true,
            message: 'Comment deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete comment error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id/approve', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, connection_1.query)(`UPDATE comments 
       SET is_approved = true, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Comment not found'
            });
        }
        res.json({
            success: true,
            message: 'Comment approved successfully',
            data: { comment: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Approve comment error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/pending/all', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        const countQuery = 'SELECT COUNT(*) as total FROM comments WHERE is_approved = false';
        const countResult = await (0, connection_1.query)(countQuery);
        const total = parseInt(countResult.rows[0].total);
        const commentsQuery = `
      SELECT 
        c.id, c.content, c.rating, c.created_at,
        u.name as author_name, u.email as author_email,
        p.name as product_name, p.slug as product_slug,
        a.title as article_title, a.slug as article_slug
      FROM comments c
      LEFT JOIN users u ON c.author_id = u.id
      LEFT JOIN products p ON c.product_id = p.id
      LEFT JOIN articles a ON c.article_id = a.id
      WHERE c.is_approved = false
      ORDER BY c.created_at DESC
      LIMIT $1 OFFSET $2
    `;
        const commentsResult = await (0, connection_1.query)(commentsQuery, [Number(limit), offset]);
        res.json({
            success: true,
            data: {
                comments: commentsResult.rows,
                pagination: {
                    page: Number(page),
                    limit: Number(limit),
                    total,
                    totalPages: Math.ceil(total / Number(limit)),
                    hasNext: offset + Number(limit) < total,
                    hasPrev: Number(page) > 1
                }
            }
        });
    }
    catch (error) {
        console.error('Get pending comments error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=comments.js.map