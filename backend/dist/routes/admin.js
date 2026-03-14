"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const connection_1 = require("../database/connection");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.get('/dashboard/stats', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const [productsCount, reviewsCount, usersCount, commentsCount, articlesCount, totalViews] = await Promise.all([
            (0, connection_1.query)('SELECT COUNT(*) as count FROM products'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM reviews WHERE is_published = true'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM users'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM comments WHERE is_approved = true'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM articles WHERE is_published = true'),
            (0, connection_1.query)('SELECT SUM(view_count) as total FROM products')
        ]);
        const popularProducts = await (0, connection_1.query)(`
      SELECT 
        p.id, p.name, p.slug, p.rating, p.view_count,
        (SELECT url FROM product_images WHERE product_id = p.id AND is_main = true LIMIT 1) as main_image
      FROM products p
      ORDER BY p.view_count DESC
      LIMIT 5
    `);
        const recentReviews = await (0, connection_1.query)(`
      SELECT 
        r.id, r.title, r.rating, r.published_at,
        u.name as author_name,
        p.name as product_name, p.slug as product_slug
      FROM reviews r
      LEFT JOIN users u ON r.author_id = u.id
      LEFT JOIN products p ON r.product_id = p.id
      WHERE r.is_published = true
      ORDER BY r.published_at DESC
      LIMIT 5
    `);
        const userGrowth = await (0, connection_1.query)(`
      SELECT 
        DATE_TRUNC('month', created_at) as month,
        COUNT(*) as users
      FROM users
      WHERE created_at >= NOW() - INTERVAL '6 months'
      GROUP BY DATE_TRUNC('month', created_at)
      ORDER BY month ASC
    `);
        const viewStats = await (0, connection_1.query)(`
      SELECT 
        DATE(created_at) as date,
        SUM(view_count) as views
      FROM products
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);
        const stats = {
            totalProducts: parseInt(productsCount.rows[0].count),
            totalReviews: parseInt(reviewsCount.rows[0].count),
            totalUsers: parseInt(usersCount.rows[0].count),
            totalComments: parseInt(commentsCount.rows[0].count),
            totalArticles: parseInt(articlesCount.rows[0].count),
            totalViews: parseInt(totalViews.rows[0].total) || 0,
            popularProducts: popularProducts.rows,
            recentReviews: recentReviews.rows,
            userGrowth: userGrowth.rows.map((row) => ({
                month: row.month.toISOString().split('T')[0],
                users: parseInt(row.users)
            })),
            viewStats: viewStats.rows.map((row) => ({
                date: row.date.toISOString().split('T')[0],
                views: parseInt(row.views) || 0
            }))
        };
        res.json({
            success: true,
            data: { stats }
        });
    }
    catch (error) {
        console.error('Get dashboard stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/dashboard/activity', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin', 'editor']), async (req, res) => {
    try {
        const { limit = 20 } = req.query;
        const [recentProducts, recentReviews, recentArticles, recentComments] = await Promise.all([
            (0, connection_1.query)(`
        SELECT 'product' as type, id, name as title, created_at, slug
        FROM products
        ORDER BY created_at DESC
        LIMIT $1
      `, [limit]),
            (0, connection_1.query)(`
        SELECT 'review' as type, r.id, r.title, r.published_at as created_at, p.slug
        FROM reviews r
        LEFT JOIN products p ON r.product_id = p.id
        WHERE r.is_published = true
        ORDER BY r.published_at DESC
        LIMIT $1
      `, [limit]),
            (0, connection_1.query)(`
        SELECT 'article' as type, id, title, published_at as created_at, slug
        FROM articles
        WHERE is_published = true
        ORDER BY published_at DESC
        LIMIT $1
      `, [limit]),
            (0, connection_1.query)(`
        SELECT 'comment' as type, c.id, LEFT(c.content, 50) || '...' as title, c.created_at, 
               COALESCE(p.slug, a.slug) as slug
        FROM comments c
        LEFT JOIN products p ON c.product_id = p.id
        LEFT JOIN articles a ON c.article_id = a.id
        WHERE c.is_approved = true
        ORDER BY c.created_at DESC
        LIMIT $1
      `, [limit])
        ]);
        const allActivities = [
            ...recentProducts.rows,
            ...recentReviews.rows,
            ...recentArticles.rows,
            ...recentComments.rows
        ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, Number(limit));
        res.json({
            success: true,
            data: {
                activities: allActivities
            }
        });
    }
    catch (error) {
        console.error('Get activity error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/system/health', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const dbCheck = await (0, connection_1.query)('SELECT 1 as health');
        const dbHealthy = dbCheck.rows.length > 0;
        const dbSize = await (0, connection_1.query)(`
      SELECT pg_size_pretty(pg_database_size(current_database())) as size
    `);
        const tableCounts = await Promise.all([
            (0, connection_1.query)('SELECT COUNT(*) as count FROM users'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM products'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM reviews'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM articles'),
            (0, connection_1.query)('SELECT COUNT(*) as count FROM comments')
        ]);
        const health = {
            status: 'healthy',
            database: {
                connected: dbHealthy,
                size: dbSize.rows[0].size,
                tables: {
                    users: parseInt(tableCounts[0].rows[0].count),
                    products: parseInt(tableCounts[1].rows[0].count),
                    reviews: parseInt(tableCounts[2].rows[0].count),
                    articles: parseInt(tableCounts[3].rows[0].count),
                    comments: parseInt(tableCounts[4].rows[0].count)
                }
            },
            server: {
                uptime: process.uptime(),
                memory: process.memoryUsage(),
                nodeVersion: process.version,
                environment: process.env.NODE_ENV || 'development'
            },
            timestamp: new Date().toISOString()
        };
        res.json({
            success: true,
            data: { health }
        });
    }
    catch (error) {
        console.error('Get system health error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/moderation/queue', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        const pendingComments = await (0, connection_1.query)(`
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
    `, [Number(limit), offset]);
        const pendingReviews = await (0, connection_1.query)(`
      SELECT 
        r.id, r.title, r.rating, r.created_at,
        u.name as author_name, u.email as author_email,
        p.name as product_name, p.slug as product_slug
      FROM reviews r
      LEFT JOIN users u ON r.author_id = u.id
      LEFT JOIN products p ON r.product_id = p.id
      WHERE r.is_published = false
      ORDER BY r.created_at DESC
      LIMIT $1 OFFSET $2
    `, [Number(limit), offset]);
        const pendingArticles = await (0, connection_1.query)(`
      SELECT 
        a.id, a.title, a.excerpt, a.created_at,
        u.name as author_name, u.email as author_email
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.is_published = false
      ORDER BY a.created_at DESC
      LIMIT $1 OFFSET $2
    `, [Number(limit), offset]);
        res.json({
            success: true,
            data: {
                pendingComments: pendingComments.rows,
                pendingReviews: pendingReviews.rows,
                pendingArticles: pendingArticles.rows
            }
        });
    }
    catch (error) {
        console.error('Get moderation queue error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
router.get('/export/:type', auth_1.authenticateToken, (0, auth_1.requireRole)(['admin']), async (req, res) => {
    try {
        const { type } = req.params;
        const { format = 'json' } = req.query;
        let data;
        let filename;
        switch (type) {
            case 'products':
                data = await (0, connection_1.query)(`
          SELECT p.*, c.name as category_name, b.name as brand_name
          FROM products p
          LEFT JOIN categories c ON p.category_id = c.id
          LEFT JOIN brands b ON p.brand_id = b.id
        `);
                filename = 'products';
                break;
            case 'users':
                data = await (0, connection_1.query)(`
          SELECT id, name, email, role, created_at
          FROM users
        `);
                filename = 'users';
                break;
            case 'reviews':
                data = await (0, connection_1.query)(`
          SELECT r.*, u.name as author_name, p.name as product_name
          FROM reviews r
          LEFT JOIN users u ON r.author_id = u.id
          LEFT JOIN products p ON r.product_id = p.id
        `);
                filename = 'reviews';
                break;
            default:
                return res.status(400).json({
                    success: false,
                    message: 'Invalid export type. Must be products, users, or reviews'
                });
        }
        if (format === 'csv') {
            const headers = Object.keys(data.rows[0] || {});
            const csvContent = [
                headers.join(','),
                ...data.rows.map((row) => headers.map(header => `"${row[header] || ''}"`).join(','))
            ].join('\n');
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`);
            res.send(csvContent);
        }
        else {
            res.json({
                success: true,
                data: {
                    [type]: data.rows,
                    exportedAt: new Date().toISOString()
                }
            });
        }
    }
    catch (error) {
        console.error('Export data error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});
exports.default = router;
//# sourceMappingURL=admin.js.map