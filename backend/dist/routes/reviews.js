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
        const { page = 1, limit = 10, productId, authorId, sortBy = 'published_at', sortOrder = 'DESC' } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE r.is_published = true';
        const queryParams = [];
        let paramIndex = 1;
        if (productId) {
            whereClause += ` AND r.product_id = $${paramIndex++}`;
            queryParams.push(productId);
        }
        if (authorId) {
            whereClause += ` AND r.author_id = $${paramIndex++}`;
            queryParams.push(authorId);
        }
        const validSortFields = ['published_at', 'rating', 'title'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'published_at';
        const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';
        const countQuery = `
      SELECT COUNT(*) as total
      FROM reviews r
      ${whereClause}
    `;
        const countResult = await (0, connection_1.query)(countQuery, queryParams);
        const total = parseInt(countResult.rows[0].total);
        const reviewsQuery = `
      SELECT 
        r.id, r.title, r.content, r.rating, r.pros, r.cons, r.conclusion, r.published_at,
        u.name as author_name, u.avatar as author_avatar,
        p.name as product_name, p.slug as product_slug,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as product_image
      FROM reviews r
      LEFT JOIN users u ON r.author_id = u.id
      LEFT JOIN products p ON r.product_id = p.id
      ${whereClause}
      ORDER BY r.${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;
        queryParams.push(Number(limit), offset);
        const reviewsResult = await (0, connection_1.query)(reviewsQuery, queryParams);
        res.json({
            success: true,
            data: {
                reviews: reviewsResult.rows,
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
        console.error('Get reviews error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const reviewQuery = `
      SELECT 
        r.*,
        u.name as author_name, u.avatar as author_avatar, u.bio as author_bio,
        p.name as product_name, p.slug as product_slug,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as product_image
      FROM reviews r
      LEFT JOIN users u ON r.author_id = u.id
      LEFT JOIN products p ON r.product_id = p.id
      WHERE r.id = $1
    `;
        const result = await (0, connection_1.query)(reviewQuery, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }
        res.json({
            success: true,
            data: {
                review: result.rows[0]
            }
        });
    }
    catch (error) {
        console.error('Get review error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { product_id, title, content, rating, pros = [], cons = [], conclusion, is_published = false } = req.body;
        if (!product_id || !title || !content || !rating) {
            return res.status(400).json({
                success: false,
                message: 'Product ID, title, content, and rating are required'
            });
        }
        if (rating < 0 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 0 and 5'
            });
        }
        const productCheck = await (0, connection_1.query)('SELECT id FROM products WHERE id = $1', [product_id]);
        if (productCheck.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Product not found'
            });
        }
        const publishedAt = is_published ? new Date().toISOString() : null;
        const result = await (0, connection_1.query)(`INSERT INTO reviews (product_id, author_id, title, content, rating, pros, cons, conclusion, is_published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`, [product_id, req.user.userId, title, content, rating, pros, cons, conclusion, is_published, publishedAt]);
        if (is_published) {
            await (0, connection_1.query)(`UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`, [product_id]);
        }
        res.status(201).json({
            success: true,
            message: 'Review created successfully',
            data: { review: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Create review error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, rating, pros, cons, conclusion, is_published } = req.body;
        const reviewCheck = await (0, connection_1.query)('SELECT * FROM reviews WHERE id = $1', [id]);
        if (reviewCheck.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }
        const review = reviewCheck.rows[0];
        const isAuthor = review.author_id === req.user.userId;
        const isAdminOrEditor = ['admin', 'editor'].includes(req.user.role);
        if (!isAuthor && !isAdminOrEditor) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions'
            });
        }
        const publishedAt = is_published && !review.is_published ? new Date().toISOString() : review.published_at;
        const result = await (0, connection_1.query)(`UPDATE reviews 
       SET title = COALESCE($1, title),
           content = COALESCE($2, content),
           rating = COALESCE($3, rating),
           pros = COALESCE($4, pros),
           cons = COALESCE($5, cons),
           conclusion = COALESCE($6, conclusion),
           is_published = COALESCE($7, is_published),
           published_at = COALESCE($8, published_at),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $9
       RETURNING *`, [title, content, rating, pros, cons, conclusion, is_published, publishedAt, id]);
        if (is_published !== review.is_published) {
            await (0, connection_1.query)(`UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`, [review.product_id]);
        }
        res.json({
            success: true,
            message: 'Review updated successfully',
            data: { review: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update review error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const reviewInfo = await (0, connection_1.query)('SELECT product_id, is_published FROM reviews WHERE id = $1', [id]);
        if (reviewInfo.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }
        const productId = reviewInfo.rows[0].product_id;
        const wasPublished = reviewInfo.rows[0].is_published;
        const result = await (0, connection_1.query)('DELETE FROM reviews WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }
        if (wasPublished) {
            await (0, connection_1.query)(`UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`, [productId]);
        }
        res.json({
            success: true,
            message: 'Review deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=reviews.js.map