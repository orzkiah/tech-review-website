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
        const brandsQuery = `
      SELECT 
        b.*,
        (SELECT COUNT(*) FROM products WHERE brand_id = b.id) as product_count
      FROM brands b
      ORDER BY b.name ASC
    `;
        const result = await (0, connection_1.query)(brandsQuery);
        res.json({
            success: true,
            data: {
                brands: result.rows
            }
        });
    }
    catch (error) {
        console.error('Get brands error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const brandQuery = `
      SELECT 
        b.*,
        (SELECT COUNT(*) FROM products WHERE brand_id = b.id) as product_count
      FROM brands b
      WHERE b.slug = $1
    `;
        const result = await (0, connection_1.query)(brandQuery, [slug]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Brand not found'
            });
        }
        const productsQuery = `
      SELECT 
        p.id, p.name, p.slug, p.price, p.rating, p.description,
        p.created_at, p.view_count,
        c.name as category_name, c.slug as category_slug,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as main_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.brand_id = $1
      ORDER BY p.created_at DESC
      LIMIT 12
    `;
        const productsResult = await (0, connection_1.query)(productsQuery, [result.rows[0].id]);
        res.json({
            success: true,
            data: {
                brand: result.rows[0],
                products: productsResult.rows
            }
        });
    }
    catch (error) {
        console.error('Get brand error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { name, slug, description, logo, website } = req.body;
        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });
        }
        const existingBrand = await (0, connection_1.query)('SELECT id FROM brands WHERE slug = $1', [slug]);
        if (existingBrand.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Brand with this slug already exists'
            });
        }
        const result = await (0, connection_1.query)(`INSERT INTO brands (name, slug, description, logo, website)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`, [name, slug, description, logo, website]);
        res.status(201).json({
            success: true,
            message: 'Brand created successfully',
            data: { brand: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Create brand error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug, description, logo, website } = req.body;
        const existingBrand = await (0, connection_1.query)('SELECT id FROM brands WHERE id = $1', [id]);
        if (existingBrand.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Brand not found'
            });
        }
        if (slug) {
            const slugConflict = await (0, connection_1.query)('SELECT id FROM brands WHERE slug = $1 AND id != $2', [slug, id]);
            if (slugConflict.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Brand with this slug already exists'
                });
            }
        }
        const result = await (0, connection_1.query)(`UPDATE brands 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           description = COALESCE($3, description),
           logo = COALESCE($4, logo),
           website = COALESCE($5, website),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`, [name, slug, description, logo, website, id]);
        res.json({
            success: true,
            message: 'Brand updated successfully',
            data: { brand: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update brand error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const productsCount = await (0, connection_1.query)('SELECT COUNT(*) as count FROM products WHERE brand_id = $1', [id]);
        if (parseInt(productsCount.rows[0].count) > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete brand with existing products'
            });
        }
        const result = await (0, connection_1.query)('DELETE FROM brands WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Brand not found'
            });
        }
        res.json({
            success: true,
            message: 'Brand deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete brand error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=brands.js.map