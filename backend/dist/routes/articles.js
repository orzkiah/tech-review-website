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
        const { page = 1, limit = 10, category, author, tags, sortBy = 'published_at', sortOrder = 'DESC', search } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        let whereClause = 'WHERE a.is_published = true';
        const queryParams = [];
        let paramIndex = 1;
        if (category) {
            whereClause += ` AND c.slug = $${paramIndex++}`;
            queryParams.push(category);
        }
        if (author) {
            whereClause += ` AND u.name ILIKE $${paramIndex++}`;
            queryParams.push(`%${author}%`);
        }
        if (tags) {
            const tagArray = Array.isArray(tags) ? tags : [tags];
            const tagConditions = tagArray.map(() => `$${paramIndex++}`).join(', ');
            whereClause += ` AND a.tags && ARRAY[${tagConditions}]`;
            queryParams.push(...tagArray);
        }
        if (search) {
            whereClause += ` AND (a.title ILIKE $${paramIndex++} OR a.excerpt ILIKE $${paramIndex++} OR a.content ILIKE $${paramIndex++})`;
            queryParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }
        const validSortFields = ['published_at', 'title', 'view_count'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'published_at';
        const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';
        const countQuery = `
      SELECT COUNT(*) as total
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      ${whereClause}
    `;
        const countResult = await (0, connection_1.query)(countQuery, queryParams);
        const total = parseInt(countResult.rows[0].total);
        const articlesQuery = `
      SELECT 
        a.id, a.title, a.slug, a.excerpt, a.featured_image, a.tags,
        a.seo_title, a.seo_description, a.published_at, a.view_count,
        u.name as author_name, u.avatar as author_avatar,
        c.name as category_name, c.slug as category_slug
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      LEFT JOIN categories c ON a.category_id = c.id
      ${whereClause}
      ORDER BY a.${sortField} ${sortDirection}
      LIMIT $${paramIndex++} OFFSET $${paramIndex++}
    `;
        queryParams.push(Number(limit), offset);
        const articlesResult = await (0, connection_1.query)(articlesQuery, queryParams);
        res.json({
            success: true,
            data: {
                articles: articlesResult.rows,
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
        console.error('Get articles error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const articleQuery = `
      SELECT 
        a.*,
        u.name as author_name, u.avatar as author_avatar, u.bio as author_bio,
        c.name as category_name, c.slug as category_slug
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      LEFT JOIN categories c ON a.category_id = c.id
      WHERE a.slug = $1
    `;
        const result = await (0, connection_1.query)(articleQuery, [slug]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }
        const article = result.rows[0];
        await (0, connection_1.query)('UPDATE articles SET view_count = view_count + 1 WHERE id = $1', [article.id]);
        const relatedQuery = `
      SELECT 
        a.id, a.title, a.slug, a.excerpt, a.featured_image, a.published_at,
        u.name as author_name
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.id != $1 AND a.is_published = true AND a.category_id = $2
      ORDER BY a.published_at DESC
      LIMIT 5
    `;
        const relatedResult = await (0, connection_1.query)(relatedQuery, [article.id, article.category_id]);
        res.json({
            success: true,
            data: {
                article: {
                    ...article,
                    related_articles: relatedResult.rows
                }
            }
        });
    }
    catch (error) {
        console.error('Get article error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { title, slug, content, excerpt, featured_image, category_id, tags = [], seo_title, seo_description, is_published = false } = req.body;
        if (!title || !slug || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title, slug, and content are required'
            });
        }
        const existingArticle = await (0, connection_1.query)('SELECT id FROM articles WHERE slug = $1', [slug]);
        if (existingArticle.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Article with this slug already exists'
            });
        }
        const publishedAt = is_published ? new Date().toISOString() : null;
        const result = await (0, connection_1.query)(`INSERT INTO articles (title, slug, content, excerpt, featured_image, author_id, category_id, tags, seo_title, seo_description, is_published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`, [title, slug, content, excerpt, featured_image, req.user.userId, category_id, tags, seo_title, seo_description, is_published, publishedAt]);
        res.status(201).json({
            success: true,
            message: 'Article created successfully',
            data: { article: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Create article error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.put('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, content, excerpt, featured_image, category_id, tags, seo_title, seo_description, is_published } = req.body;
        const articleCheck = await (0, connection_1.query)('SELECT * FROM articles WHERE id = $1', [id]);
        if (articleCheck.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }
        const article = articleCheck.rows[0];
        const isAuthor = article.author_id === req.user.userId;
        const isAdminOrEditor = ['admin', 'editor'].includes(req.user.role);
        if (!isAuthor && !isAdminOrEditor) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions'
            });
        }
        if (slug && slug !== article.slug) {
            const slugConflict = await (0, connection_1.query)('SELECT id FROM articles WHERE slug = $1 AND id != $2', [slug, id]);
            if (slugConflict.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Article with this slug already exists'
                });
            }
        }
        const publishedAt = is_published && !article.is_published ? new Date().toISOString() : article.published_at;
        const result = await (0, connection_1.query)(`UPDATE articles 
       SET title = COALESCE($1, title),
           slug = COALESCE($2, slug),
           content = COALESCE($3, content),
           excerpt = COALESCE($4, excerpt),
           featured_image = COALESCE($5, featured_image),
           category_id = COALESCE($6, category_id),
           tags = COALESCE($7, tags),
           seo_title = COALESCE($8, seo_title),
           seo_description = COALESCE($9, seo_description),
           is_published = COALESCE($10, is_published),
           published_at = COALESCE($11, publishedAt),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $12
       RETURNING *`, [title, slug, content, excerpt, featured_image, category_id, tags, seo_title, seo_description, is_published, publishedAt, id]);
        res.json({
            success: true,
            message: 'Article updated successfully',
            data: { article: result.rows[0] }
        });
    }
    catch (error) {
        console.error('Update article error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, connection_1.query)('DELETE FROM articles WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }
        res.json({
            success: true,
            message: 'Article deleted successfully'
        });
    }
    catch (error) {
        console.error('Delete article error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=articles.js.map