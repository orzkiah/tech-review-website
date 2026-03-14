import express, { Request, Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get comments for product or article
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      product_id,
      article_id,
      page = 1,
      limit = 20,
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    if (!product_id && !article_id) {
      return res.status(400).json({
        success: false,
        message: 'Either product_id or article_id is required'
      });
    }

    const offset = (Number(page) - 1) * Number(limit);
    
    let whereClause = 'WHERE c.is_approved = true';
    const queryParams: any[] = [];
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
    const sortField = validSortFields.includes(sortBy as string) ? sortBy : 'created_at';
    const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM comments c
      ${whereClause}
    `;
    
    const countResult = await query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].total);

    // Get comments (top-level only)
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
    
    const commentsResult = await query(commentsQuery, queryParams);

    // Get replies for each comment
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
      
      const repliesResult = await query(repliesQuery, [comment.id]);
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
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create comment
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const {
      product_id,
      article_id,
      content,
      rating,
      parent_id
    } = req.body;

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

    // If it's a reply, validate parent comment
    if (parent_id) {
      const parentCheck = await query('SELECT id FROM comments WHERE id = $1', [parent_id]);
      if (parentCheck.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Parent comment not found'
        });
      }
    }

    const result = await query(
      `INSERT INTO comments (product_id, article_id, author_id, content, rating, parent_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [product_id, article_id, req.user.userId, content, rating, parent_id]
    );

    // Get author info for response
    const authorQuery = await query(
      'SELECT name, avatar FROM users WHERE id = $1',
      [req.user.userId]
    );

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
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update comment (author or admin)
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { content, rating } = req.body;

    // Check if comment exists and user has permission
    const commentCheck = await query(
      'SELECT * FROM comments WHERE id = $1',
      [id]
    );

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

    const result = await query(
      `UPDATE comments 
       SET content = COALESCE($1, content),
           rating = COALESCE($2, rating),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [content, rating, id]
    );

    res.json({
      success: true,
      message: 'Comment updated successfully',
      data: { comment: result.rows[0] }
    });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete comment (author or admin)
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if comment exists and user has permission
    const commentCheck = await query(
      'SELECT * FROM comments WHERE id = $1',
      [id]
    );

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

    const result = await query('DELETE FROM comments WHERE id = $1 RETURNING id', [id]);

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
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Approve comment (admin only)
router.put('/:id/approve', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      `UPDATE comments 
       SET is_approved = true, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
      [id]
    );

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
  } catch (error) {
    console.error('Approve comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get pending comments (admin only)
router.get('/pending/all', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const {
      page = 1,
      limit = 20
    } = req.query;

    const offset = (Number(page) - 1) * Number(limit);

    const countQuery = 'SELECT COUNT(*) as total FROM comments WHERE is_approved = false';
    const countResult = await query(countQuery);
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

    const commentsResult = await query(commentsQuery, [Number(limit), offset]);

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
  } catch (error) {
    console.error('Get pending comments error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
