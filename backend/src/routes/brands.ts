import express, { Request, Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all brands
router.get('/', async (req: Request, res: Response) => {
  try {
    const brandsQuery = `
      SELECT 
        b.*,
        (SELECT COUNT(*) FROM products WHERE brand_id = b.id) as product_count
      FROM brands b
      ORDER BY b.name ASC
    `;

    const result = await query(brandsQuery);

    res.json({
      success: true,
      data: {
        brands: result.rows
      }
    });
  } catch (error) {
    console.error('Get brands error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single brand by slug
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const brandQuery = `
      SELECT 
        b.*,
        (SELECT COUNT(*) FROM products WHERE brand_id = b.id) as product_count
      FROM brands b
      WHERE b.slug = $1
    `;

    const result = await query(brandQuery, [slug]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    // Get products from this brand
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

    const productsResult = await query(productsQuery, [result.rows[0].id]);

    res.json({
      success: true,
      data: {
        brand: result.rows[0],
        products: productsResult.rows
      }
    });
  } catch (error) {
    console.error('Get brand error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create brand (admin/editor only)
router.post('/', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { name, slug, description, logo, website } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: 'Name and slug are required'
      });
    }

    // Check if slug already exists
    const existingBrand = await query('SELECT id FROM brands WHERE slug = $1', [slug]);
    if (existingBrand.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Brand with this slug already exists'
      });
    }

    const result = await query(
      `INSERT INTO brands (name, slug, description, logo, website)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, slug, description, logo, website]
    );

    res.status(201).json({
      success: true,
      message: 'Brand created successfully',
      data: { brand: result.rows[0] }
    });
  } catch (error) {
    console.error('Create brand error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update brand (admin/editor only)
router.put('/:id', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, description, logo, website } = req.body;

    // Check if brand exists
    const existingBrand = await query('SELECT id FROM brands WHERE id = $1', [id]);
    if (existingBrand.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    // Check if new slug conflicts with existing brand
    if (slug) {
      const slugConflict = await query('SELECT id FROM brands WHERE slug = $1 AND id != $2', [slug, id]);
      if (slugConflict.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Brand with this slug already exists'
        });
      }
    }

    const result = await query(
      `UPDATE brands 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           description = COALESCE($3, description),
           logo = COALESCE($4, logo),
           website = COALESCE($5, website),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [name, slug, description, logo, website, id]
    );

    res.json({
      success: true,
      message: 'Brand updated successfully',
      data: { brand: result.rows[0] }
    });
  } catch (error) {
    console.error('Update brand error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete brand (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if brand has products
    const productsCount = await query('SELECT COUNT(*) as count FROM products WHERE brand_id = $1', [id]);
    if (parseInt(productsCount.rows[0].count) > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete brand with existing products'
      });
    }

    const result = await query('DELETE FROM brands WHERE id = $1 RETURNING id', [id]);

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
  } catch (error) {
    console.error('Delete brand error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
