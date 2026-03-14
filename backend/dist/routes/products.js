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
        const { page = 1, limit = 12, category, brand, minPrice, maxPrice, minRating, sortBy = 'created_at', sortOrder = 'DESC', search } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE p.id IS NOT NULL';
        const queryParams = [];
        let paramIndex = 1;
        if (category) {
            whereClause += ` AND c.slug = $${paramIndex++}`;
            queryParams.push(category);
        }
        if (brand) {
            whereClause += ` AND b.slug = $${paramIndex++}`;
            queryParams.push(brand);
        }
        if (minPrice) {
            whereClause += ` AND p.price >= $${paramIndex++}`;
            queryParams.push(minPrice);
        }
        if (maxPrice) {
            whereClause += ` AND p.price <= $${paramIndex++}`;
            queryParams.push(maxPrice);
        }
        if (minRating) {
            whereClause += ` AND p.rating >= $${paramIndex++}`;
            queryParams.push(minRating);
        }
        if (search) {
            whereClause += ` AND (p.name ILIKE $${paramIndex++} OR p.description ILIKE $${paramIndex++})`;
            queryParams.push(`%${search}%`, `%${search}%`);
        }
        const validSortFields = ['created_at', 'name', 'price', 'rating', 'view_count'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
        const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';
        const countQuery = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereClause}
    `;
        const countResult = await (0, connection_1.query)(countQuery, queryParams);
        const total = parseInt(countResult.rows[0].total);
        const productsQuery = `
      SELECT 
        p.id, p.name, p.slug, p.price, p.rating, p.description, 
        p.release_date, p.view_count, p.created_at,
        c.name as category_name, c.slug as category_slug,
        b.name as brand_name, b.slug as brand_slug,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as main_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereClause}
      ORDER BY p.${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;
        queryParams.push(Number(limit), offset);
        const productsResult = await (0, connection_1.query)(productsQuery, queryParams);
        res.json({
            success: true,
            data: {
                products: productsResult.rows,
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
        console.error('Get products error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const productQuery = `
      SELECT 
        p.*,
        c.name as category_name, c.slug as category_slug,
        b.name as brand_name, b.slug as brand_slug, b.logo as brand_logo
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      WHERE p.slug = $1
    `;
        const productResult = await (0, connection_1.query)(productQuery, [slug]);
        if (productResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        const product = productResult.rows[0];
        const imagesQuery = `
      SELECT id, url, alt, is_main, order_index
      FROM product_images
      WHERE product_id = $1
      ORDER BY order_index ASC
    `;
        const imagesResult = await (0, connection_1.query)(imagesQuery, [product.id]);
        const specsQuery = `
      SELECT name, value, category
      FROM specifications
      WHERE product_id = $1
      ORDER BY category, name
    `;
        const specsResult = await (0, connection_1.query)(specsQuery, [product.id]);
        const affiliateQuery = `
      SELECT store, url, price, availability
      FROM affiliate_links
      WHERE product_id = $1
      ORDER BY store
    `;
        const affiliateResult = await (0, connection_1.query)(affiliateQuery, [product.id]);
        const reviewsQuery = `
      SELECT 
        r.id, r.title, r.content, r.rating, r.pros, r.cons, r.conclusion, r.published_at,
        u.name as author_name, u.avatar as author_avatar
      FROM reviews r
      LEFT JOIN users u ON r.author_id = u.id
      WHERE r.product_id = $1 AND r.is_published = true
      ORDER BY r.published_at DESC
      LIMIT 5
    `;
        const reviewsResult = await (0, connection_1.query)(reviewsQuery, [product.id]);
        await (0, connection_1.query)('UPDATE products SET view_count = view_count + 1 WHERE id = $1', [product.id]);
        res.json({
            success: true,
            data: {
                product: {
                    ...product,
                    images: imagesResult.rows,
                    specifications: specsResult.rows,
                    affiliateLinks: affiliateResult.rows,
                    reviews: reviewsResult.rows
                }
            }
        });
    }
    catch (error) {
        console.error('Get product error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { name, slug, brand_id, category_id, price, description, release_date, specifications = [], images = [], affiliateLinks = [], } = req.body;
        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });
        }
        const existingProduct = await (0, connection_1.query)('SELECT id FROM products WHERE slug = $1', [slug]);
        if (existingProduct.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Product with this slug already exists'
            });
        }
        await (0, connection_1.query)('BEGIN');
        try {
            const productResult = await (0, connection_1.query)(`INSERT INTO products (name, slug, brand_id, category_id, price, description, release_date)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`, [name, slug, brand_id, category_id, price, description, release_date]);
            const product = productResult.rows[0];
            if (specifications.length > 0) {
                const specValues = specifications.map((spec) => `('${product.id}', '${spec.name}', '${spec.value}', '${spec.category || 'general'}')`).join(',');
                await (0, connection_1.query)(`INSERT INTO specifications (product_id, name, value, category) VALUES ${specValues}`);
            }
            if (images.length > 0) {
                const imageValues = images.map((img, index) => `('${product.id}', '${img.url}', '${img.alt || ''}', ${img.is_main || index === 0}, ${index})`).join(',');
                await (0, connection_1.query)(`INSERT INTO product_images (product_id, url, alt, is_main, order_index) VALUES ${imageValues}`);
            }
            if (affiliateLinks.length > 0) {
                const affiliateValues = affiliateLinks.map((link) => `('${product.id}', '${link.store}', '${link.url}', ${link.price || 0}, '${link.availability || 'in_stock'}')`).join(',');
                await (0, connection_1.query)(`INSERT INTO affiliate_links (product_id, store, url, price, availability) VALUES ${affiliateValues}`);
            }
            await (0, connection_1.query)('COMMIT');
            res.status(201).json({
                success: true,
                message: 'Product created successfully',
                data: { product }
            });
        }
        catch (error) {
            await (0, connection_1.query)('ROLLBACK');
            throw error;
        }
    }
    catch (error) {
        console.error('Create product error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug, brand_id, category_id, price, description, release_date } = req.body;
        const existingProduct = await (0, connection_1.query)('SELECT id FROM products WHERE id = $1', [id]);
        if (existingProduct.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        if (slug) {
            const slugConflict = await (0, connection_1.query)('SELECT id FROM products WHERE slug = $1 AND id != $2', [slug, id]);
            if (slugConflict.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Product with this slug already exists'
                });
            }
        }
        const result = await (0, connection_1.query)(`UPDATE products 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           brand_id = COALESCE($3, brand_id),
           category_id = COALESCE($4, category_id),
           price = COALESCE($5, price),
           description = COALESCE($6, description),
           release_date = COALESCE($7, release_date),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`, [name, slug, brand_id, category_id, price, description, release_date, id]);
        res.json({
            success: true,
            message: 'Product updated successfully',
            data: { product: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update product error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, connection_1.query)('DELETE FROM products WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete product error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=products.js.map