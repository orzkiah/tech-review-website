import express, { Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const {
      page = 1,
      limit = 20,
      search,
      role,
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (Number(page) - 1) * Number(limit);
    
    let whereClause = 'WHERE 1=1';
    const queryParams: (string | number)[] = [];
    let paramIndex = 1;

    if (search) {
      whereClause += ` AND (name ILIKE $${paramIndex++} OR email ILIKE $${paramIndex++})`;
      queryParams.push(`%${search}%`, `%${search}%`);
    }

    if (role) {
      whereClause += ` AND role = $${paramIndex++}`;
      queryParams.push(role);
    }

    const validSortFields = ['created_at', 'name', 'email', 'role'];
    const sortField = validSortFields.includes(sortBy as string) ? sortBy : 'created_at';
    const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM users ${whereClause}`;
    const countResult = await query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].total);

    // Get users
    const usersQuery = `
      SELECT 
        id, name, email, role, avatar, bio, website, created_at, updated_at
      FROM users
      ${whereClause}
      ORDER BY ${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;

    queryParams.push(Number(limit), offset);
    
    const usersResult = await query(usersQuery, queryParams);

    res.json({
      success: true,
      data: {
        users: usersResult.rows,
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
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single user by ID
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Users can only view their own profile unless they're admin
    if (req.user.userId !== id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }

    const userQuery = `
      SELECT 
        id, name, email, role, avatar, bio, website, created_at, updated_at
      FROM users
      WHERE id = $1
    `;

    const result = await query(userQuery, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get user's reviews if viewing own profile or admin
    let reviews = [];
    if (req.user.userId === id || req.user.role === 'admin') {
      const reviewsQuery = `
        SELECT 
          r.id, r.title, r.rating, r.published_at,
          p.name as product_name, p.slug as product_slug
        FROM reviews r
        LEFT JOIN products p ON r.product_id = p.id
        WHERE r.author_id = $1 AND r.is_published = true
        ORDER BY r.published_at DESC
        LIMIT 5
      `;
      
      const reviewsResult = await query(reviewsQuery, [id]);
      reviews = reviewsResult.rows;
    }

    // Get user's wishlist if viewing own profile
    let wishlist = [];
    if (req.user.userId === id) {
      const wishlistQuery = `
        SELECT 
          w.created_at,
          p.id, p.name, p.slug, p.price, p.rating,
          (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as main_image
        FROM wishlists w
        LEFT JOIN products p ON w.product_id = p.id
        WHERE w.user_id = $1
        ORDER BY w.created_at DESC
      `;
      
      const wishlistResult = await query(wishlistQuery, [id]);
      wishlist = wishlistResult.rows;
    }

    res.json({
      success: true,
      data: {
        user: {
          ...result.rows[0],
          reviews,
          wishlist
        }
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user role (admin only)
router.put('/:id/role', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['admin', 'editor', 'user'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Must be admin, editor, or user'
      });
    }

    // Prevent admin from changing their own role
    if (req.user.userId === id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot change your own role'
      });
    }

    const result = await query(
      `UPDATE users 
       SET role = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, name, email, role, updated_at`,
      [role, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      data: { user: result.rows[0] }
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Prevent admin from deleting themselves
    if (req.user.userId === id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account'
      });
    }

    const result = await query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Add product to wishlist
router.post('/wishlist', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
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

    // Check if already in wishlist
    const existingWishlist = await query(
      'SELECT id FROM wishlists WHERE user_id = $1 AND product_id = $2',
      [req.user.userId, product_id]
    );

    if (existingWishlist.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Product already in wishlist'
      });
    }

    const result = await query(
      'INSERT INTO wishlists (user_id, product_id) VALUES ($1, $2) RETURNING *',
      [req.user.userId, product_id]
    );

    res.status(201).json({
      success: true,
      message: 'Product added to wishlist',
      data: { wishlist: result.rows[0] }
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Remove product from wishlist
router.delete('/wishlist/:product_id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { product_id } = req.params;

    const result = await query(
      'DELETE FROM wishlists WHERE user_id = $1 AND product_id = $2 RETURNING id',
      [req.user.userId, product_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in wishlist'
      });
    }

    res.json({
      success: true,
      message: 'Product removed from wishlist'
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
