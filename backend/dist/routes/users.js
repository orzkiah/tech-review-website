"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const connection_1 = require("../database/connection");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.get('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { page = 1, limit = 20, search, role, sortBy = 'created_at', sortOrder = 'DESC' } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE 1=1';
        const queryParams = [];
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
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
        const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';
        const countQuery = `SELECT COUNT(*) as total FROM users ${whereClause}`;
        const countResult = await (0, connection_1.query)(countQuery, queryParams);
        const total = parseInt(countResult.rows[0].total);
        const usersQuery = `
      SELECT 
        id, name, email, role, avatar, bio, website, created_at, updated_at
      FROM users
      ${whereClause}
      ORDER BY ${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;
        queryParams.push(Number(limit), offset);
        const usersResult = await (0, connection_1.query)(usersQuery, queryParams);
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
    }
    catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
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
        const result = await (0, connection_1.query)(userQuery, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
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
            const reviewsResult = await (0, connection_1.query)(reviewsQuery, [id]);
            reviews = reviewsResult.rows;
        }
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
            const wishlistResult = await (0, connection_1.query)(wishlistQuery, [id]);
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
    }
    catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id/role', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        if (!['admin', 'editor', 'user'].includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role. Must be admin, editor, or user'
            });
        }
        if (req.user.userId === id) {
            return res.status(400).json({
                success: false,
                message: 'Cannot change your own role'
            });
        }
        const result = await (0, connection_1.query)(`UPDATE users 
       SET role = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, name, email, role, updated_at`, [role, id]);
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
    }
    catch (error) {
        console.error('Update user role error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user.userId === id) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete your own account'
            });
        }
        const result = await (0, connection_1.query)('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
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
    }
    catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/wishlist', auth_1.authenticateToken, async (req, res) => {
    try {
        const { product_id } = req.body;
        if (!product_id) {
            return res.status(400).json({
                success: false,
                message: 'Product ID is required'
            });
        }
        const productCheck = await (0, connection_1.query)('SELECT id FROM products WHERE id = $1', [product_id]);
        if (productCheck.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Product not found'
            });
        }
        const existingWishlist = await (0, connection_1.query)('SELECT id FROM wishlists WHERE user_id = $1 AND product_id = $2', [req.user.userId, product_id]);
        if (existingWishlist.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Product already in wishlist'
            });
        }
        const result = await (0, connection_1.query)('INSERT INTO wishlists (user_id, product_id) VALUES ($1, $2) RETURNING *', [req.user.userId, product_id]);
        res.status(201).json({
            success: true,
            message: 'Product added to wishlist',
            data: { wishlist: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Add to wishlist error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/wishlist/:product_id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { product_id } = req.params;
        const result = await (0, connection_1.query)('DELETE FROM wishlists WHERE user_id = $1 AND product_id = $2 RETURNING id', [req.user.userId, product_id]);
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
    }
    catch (error) {
        console.error('Remove from wishlist error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=users.js.map