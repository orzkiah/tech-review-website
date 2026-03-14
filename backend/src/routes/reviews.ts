import express, { Request, Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all reviews with pagination
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      productId,
      authorId,
      sortBy = 'published_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (Number(page) - 1) * Number(limit);
    
    let whereClause = 'WHERE r.is_published = true';
    const queryParams: any[] = [];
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
    const sortField = validSortFields.includes(sortBy as string) ? sortBy : 'published_at';
    const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM reviews r
      ${whereClause}
    `;
    
    const countResult = await query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].total);

    // Get reviews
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
    
    const reviewsResult = await query(reviewsQuery, queryParams);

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
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single review
router.get('/:id', async (req: Request, res: Response) => {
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

    const result = await query(reviewQuery, [id]);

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
  } catch (error) {
    console.error('Get review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create review (admin/editor only)
router.post('/', authenticateToken, requireRole(['admin', 'editor']), async (req: any, res) => {
  try {
    const {
      product_id,
      title,
      content,
      rating,
      pros = [],
      cons = [],
      conclusion,
      is_published = false
    } = req.body;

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

    // Check if product exists
    const productCheck = await query('SELECT id FROM products WHERE id = $1', [product_id]);
    if (productCheck.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Product not found'
      });
    }

    const publishedAt = is_published ? new Date().toISOString() : null;

    const result = await query(
      `INSERT INTO reviews (product_id, author_id, title, content, rating, pros, cons, conclusion, is_published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [product_id, req.user.userId, title, content, rating, pros, cons, conclusion, is_published, publishedAt]
    );

    // Update product rating if review is published
    if (is_published) {
      await query(
        `UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`,
        [product_id]
      );
    }

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: { review: result.rows[0] }
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update review (admin/editor or author)
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      title,
      content,
      rating,
      pros,
      cons,
      conclusion,
      is_published
    } = req.body;

    // Check if review exists and user has permission
    const reviewCheck = await query(
      'SELECT * FROM reviews WHERE id = $1',
      [id]
    );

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

    const result = await query(
      `UPDATE reviews 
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
       RETURNING *`,
      [title, content, rating, pros, cons, conclusion, is_published, publishedAt, id]
    );

    // Update product rating if review publication status changed
    if (is_published !== review.is_published) {
      await query(
        `UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`,
        [review.product_id]
      );
    }

    res.json({
      success: true,
      message: 'Review updated successfully',
      data: { review: result.rows[0] }
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete review (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req: any, res) => {
  try {
    const { id } = req.params;

    // Get review info before deletion
    const reviewInfo = await query('SELECT product_id, is_published FROM reviews WHERE id = $1', [id]);
    
    if (reviewInfo.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    const productId = reviewInfo.rows[0].product_id;
    const wasPublished = reviewInfo.rows[0].is_published;

    const result = await query('DELETE FROM reviews WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Update product rating if review was published
    if (wasPublished) {
      await query(
        `UPDATE products 
         SET rating = (
           SELECT COALESCE(AVG(rating), 0) 
           FROM reviews 
           WHERE product_id = $1 AND is_published = true
         )
         WHERE id = $1`,
        [productId]
      );
    }

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
