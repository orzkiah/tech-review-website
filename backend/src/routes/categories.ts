import express, { Request, Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all categories
router.get('/', async (req: Request, res: Response) => {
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

    const result = await query(categoriesQuery);

    res.json({
      success: true,
      data: {
        categories: result.rows
      }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single category by slug
router.get('/:slug', async (req: Request, res: Response) => {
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

    const result = await query(categoryQuery, [slug]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Get products in this category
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

    const productsResult = await query(productsQuery, [result.rows[0].id]);

    res.json({
      success: true,
      data: {
        category: result.rows[0],
        products: productsResult.rows
      }
    });
  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create category (admin/editor only)
router.post('/', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { name, slug, description, icon, parent_id } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: 'Name and slug are required'
      });
    }

    // Check if slug already exists
    const existingCategory = await query('SELECT id FROM categories WHERE slug = $1', [slug]);
    if (existingCategory.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Category with this slug already exists'
      });
    }

    const result = await query(
      `INSERT INTO categories (name, slug, description, icon, parent_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, slug, description, icon, parent_id]
    );

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: { category: result.rows[0] }
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update category (admin/editor only)
router.put('/:id', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, description, icon, parent_id } = req.body;

    // Check if category exists
    const existingCategory = await query('SELECT id FROM categories WHERE id = $1', [id]);
    if (existingCategory.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if new slug conflicts with existing category
    if (slug) {
      const slugConflict = await query('SELECT id FROM categories WHERE slug = $1 AND id != $2', [slug, id]);
      if (slugConflict.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Category with this slug already exists'
        });
      }
    }

    const result = await query(
      `UPDATE categories 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           description = COALESCE($3, description),
           icon = COALESCE($4, icon),
           parent_id = COALESCE($5, parent_id),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [name, slug, description, icon, parent_id, id]
    );

    res.json({
      success: true,
      message: 'Category updated successfully',
      data: { category: result.rows[0] }
    });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete category (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if category has products
    const productsCount = await query('SELECT COUNT(*) as count FROM products WHERE category_id = $1', [id]);
    if (parseInt(productsCount.rows[0].count) > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category with existing products'
      });
    }

    // Check if category has subcategories
    const subcategoriesCount = await query('SELECT COUNT(*) as count FROM categories WHERE parent_id = $1', [id]);
    if (parseInt(subcategoriesCount.rows[0].count) > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category with existing subcategories'
      });
    }

    const result = await query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);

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
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
