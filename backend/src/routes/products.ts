import express, { Request, Response } from 'express';
import { query } from '../database/connection';
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all products with pagination and filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      brand,
      minPrice,
      maxPrice,
      minRating,
      sortBy = 'created_at',
      sortOrder = 'DESC',
      search
    } = req.query;

    const offset = (Number(page) - 1) * Number(limit);
    
    let whereClause = 'WHERE p.id IS NOT NULL';
    const queryParams: (string | number)[] = [];
    let paramIndex = 1;

    // Add filters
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

    // Validate sortBy
    const validSortFields = ['created_at', 'name', 'price', 'rating', 'view_count'];
    const sortField = validSortFields.includes(sortBy as string) ? sortBy : 'created_at';
    const sortDirection = sortOrder === 'ASC' ? 'ASC' : 'DESC';

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereClause}
    `;
    
    const countResult = await query(countQuery, queryParams);
    const total = parseInt(countResult.rows[0].total);

    // Get products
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
    
    const productsResult = await query(productsQuery, queryParams);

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
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get single product by slug
router.get('/:slug', async (req: Request, res: Response) => {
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

    const productResult = await query(productQuery, [slug]);

    if (productResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const product = productResult.rows[0];

    // Get product images
    const imagesQuery = `
      SELECT id, url, alt, is_main, order_index
      FROM product_images
      WHERE product_id = $1
      ORDER BY order_index ASC
    `;
    const imagesResult = await query(imagesQuery, [product.id]);

    // Get specifications
    const specsQuery = `
      SELECT name, value, category
      FROM specifications
      WHERE product_id = $1
      ORDER BY category, name
    `;
    const specsResult = await query(specsQuery, [product.id]);

    // Get affiliate links
    const affiliateQuery = `
      SELECT store, url, price, availability
      FROM affiliate_links
      WHERE product_id = $1
      ORDER BY store
    `;
    const affiliateResult = await query(affiliateQuery, [product.id]);

    // Get reviews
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
    const reviewsResult = await query(reviewsQuery, [product.id]);

    // Increment view count
    await query(
      'UPDATE products SET view_count = view_count + 1 WHERE id = $1',
      [product.id]
    );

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
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create product (admin/editor only)
router.post('/', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const {
      name,
      slug,
      brand_id,
      category_id,
      price,
      description,
      release_date,
      specifications = [],
      images = [],
      affiliateLinks = [],
    } = req.body;

    // Validate required fields
    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: 'Name and slug are required'
      });
    }

    // Check if slug already exists
    const existingProduct = await query('SELECT id FROM products WHERE slug = $1', [slug]);
    if (existingProduct.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Product with this slug already exists'
      });
    }

    // Start transaction
    await query('BEGIN');

    try {
      // Create product
      const productResult = await query(
        `INSERT INTO products (name, slug, brand_id, category_id, price, description, release_date)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [name, slug, brand_id, category_id, price, description, release_date]
      );

      const product = productResult.rows[0];

      // Add specifications
      if (specifications.length > 0) {
        const specValues = specifications.map((spec: {name: string; value: string; category?: string}) => 
          `('${product.id}', '${spec.name}', '${spec.value}', '${spec.category || 'general'}')`
        ).join(',');
        
        await query(
          `INSERT INTO specifications (product_id, name, value, category) VALUES ${specValues}`
        );
      }

      // Add images
      if (images.length > 0) {
        const imageValues = images.map((img: {url: string; alt?: string; is_main?: boolean}, index: number) => 
          `('${product.id}', '${img.url}', '${img.alt || ''}', ${img.is_main || index === 0}, ${index})`
        ).join(',');
        
        await query(
          `INSERT INTO product_images (product_id, url, alt, is_main, order_index) VALUES ${imageValues}`
        );
      }

      // Add affiliate links
      if (affiliateLinks.length > 0) {
        const affiliateValues = affiliateLinks.map((link: {store: string; url: string; price?: number; availability?: string}) => 
          `('${product.id}', '${link.store}', '${link.url}', ${link.price || 0}, '${link.availability || 'in_stock'}')`
        ).join(',');
        
        await query(
          `INSERT INTO affiliate_links (product_id, store, url, price, availability) VALUES ${affiliateValues}`
        );
      }

      await query('COMMIT');

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: { product }
      });
    } catch (error) {
      await query('ROLLBACK');
      throw error;
    }
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update product (admin/editor only)
router.put('/:id', authenticateToken, requireRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      slug,
      brand_id,
      category_id,
      price,
      description,
      release_date
    } = req.body;

    // Check if product exists
    const existingProduct = await query('SELECT id FROM products WHERE id = $1', [id]);
    if (existingProduct.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if new slug conflicts with existing product
    if (slug) {
      const slugConflict = await query('SELECT id FROM products WHERE slug = $1 AND id != $2', [slug, id]);
      if (slugConflict.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Product with this slug already exists'
        });
      }
    }

    const result = await query(
      `UPDATE products 
       SET name = COALESCE($1, name),
           slug = COALESCE($2, slug),
           brand_id = COALESCE($3, brand_id),
           category_id = COALESCE($4, category_id),
           price = COALESCE($5, price),
           description = COALESCE($6, description),
           release_date = COALESCE($7, release_date),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [name, slug, brand_id, category_id, price, description, release_date, id]
    );

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: { product: result.rows[0] }
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete product (admin only)
router.delete('/:id', authenticateToken, requireRole(['admin']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query('DELETE FROM products WHERE id = $1 RETURNING id', [id]);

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
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;
