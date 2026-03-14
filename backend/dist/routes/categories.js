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
        const categoriesQuery = `
      SELECT 
        c.*,
        (SELECT COUNT(*) FROM products WHERE category_id = c.id) as product_count,
        parent.name as parent_name
      FROM categories c
      LEFT JOIN categories parent ON c.parent_id = parent.id
      ORDER BY c.name ASC
    `;
        const result = await (0, connection_1.query)(categoriesQuery);
        res.json({
            success: true,
            data: {
                categories: result.rows
            }
        });
    }
    catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const categoryQuery = `
      SELECT 
        c.*,
        (SELECT COUNT(*) FROM products WHERE category_id = c.id) as product_count,
        parent.name as parent_name
      FROM categories c
      LEFT JOIN categories parent ON c.parent_id = parent.id
      WHERE c.slug = $1
    `;
        const result = await (0, connection_1.query)(categoryQuery, [slug]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }
        const productsQuery = `
      SELECT 
        p.id, p.name, p.slug, p.price, p.rating, p.description,
        p.created_at, p.view_count,
        b.name as brand_name, b.slug as brand_slug,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as main_image
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.id
      WHERE p.category_id = $1
      ORDER BY p.created_at DESC
      LIMIT 12
    `;
        const productsResult = await (0, connection_1.query)(productsQuery, [result.rows[0].id]);
        res.json({
            success: true,
            data: {
                category: result.rows[0],
                products: productsResult.rows
            }
        });
    }
    catch (error) {
        console.error('Get category error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { name, slug, description, icon, parent_id } = req.body;
        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });
        }
        const existingCategory = await (0, connection_1.query)('SELECT id FROM categories WHERE slug = $1', [slug]);
        if (existingCategory.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Category with this slug already exists'
            });
        }
        const result = await (0, connection_1.query)(`INSERT INTO categories (name, slug, description, icon, parent_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`, [name, slug, description, icon, parent_id]);
        res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: { category: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Create category error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug, description, icon, parent_id } = req.body;
        const existingCategory = await (0, connection_1.query)('SELECT id FROM categories WHERE id = $1', [id]);
        if (existingCategory.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }
        if (slug) {
            const slugConflict = await (0, connection_1.query)('SELECT id FROM categories WHERE slug = $1 AND id != $2', [slug, id]);
            if (slugConflict.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Category with this slug already exists'
                });
            }
        }
        const result = await (0, connection_1.query)(`UPDATE categories 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           description = COALESCE($3, description),
           icon = COALESCE($4, icon),
           parent_id = COALESCE($5, parent_id),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`, [name, slug, description, icon, parent_id, id]);
        res.json({
            success: true,
            message: 'Category updated successfully',
            data: { category: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update category error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const productsCount = await (0, connection_1.query)('SELECT COUNT(*) as count FROM products WHERE category_id = $1', [id]);
        if (parseInt(productsCount.rows[0].count) > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete category with existing products'
            });
        }
        const subcategoriesCount = await (0, connection_1.query)('SELECT COUNT(*) as count FROM categories WHERE parent_id = $1', [id]);
        if (parseInt(subcategoriesCount.rows[0].count) > 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete category with existing subcategories'
            });
        }
        const result = await (0, connection_1.query)('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });
        }
        res.json({
            success: true,
            message: 'Category deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete category error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=categories.js.map