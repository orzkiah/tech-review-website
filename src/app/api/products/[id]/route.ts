import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import { mockDataManager } from '@/lib/mockData';

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://localhost:5432/techreview',
});

// Check if database is available
async function isDatabaseAvailable() {
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
    return true;
  } catch {
    console.log('Database not available, using mock data');
    return false;
  }
}

// GET single product
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const productId = resolvedParams.id;

    // Check if database is available
    const dbAvailable = await isDatabaseAvailable();
    
    if (!dbAvailable) {
      // Use mock data
      const product = mockDataManager.findProduct(productId);
      
      if (!product) {
        return NextResponse.json(
          { success: false, message: 'Product not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: product
      });
    }

    // Database query (original code)
    const client = await pool.connect();
    
    try {
      const productQuery = `
        SELECT 
          p.*,
          COALESCE(
            JSON_AGG(
              JSON_BUILD_OBJECT(
                'id', pi.id,
                'image_url', pi.image_url,
                'alt_text', pi.alt_text
              )
            ) FILTER (WHERE pi.id IS NOT NULL), 
            '[]'
          ) as images,
          COALESCE(
            JSON_AGG(
              JSON_BUILD_OBJECT(
                'id', ps.id,
                'spec_name', ps.spec_name,
                'spec_value', ps.spec_value
              )
            ) FILTER (WHERE ps.id IS NOT NULL), 
            '[]'
          ) as specs
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id
        LEFT JOIN product_specs ps ON p.id = ps.product_id
        WHERE p.id = $1
        GROUP BY p.id
      `;

      const result = await client.query(productQuery, [productId]);

      if (result.rows.length === 0) {
        return NextResponse.json(
          { success: false, message: 'Product not found' },
          { status: 404 }
        );
      }

      const product = result.rows[0];

      return NextResponse.json({
        success: true,
        data: product
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// PUT update product
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const productId = resolvedParams.id;
    const body = await request.json();
    const {
      name,
      brand,
      category,
      price,
      rating,
      description,
      status,
      release_date,
      images = [],
      specs = []
    } = body;

    // Validation
    if (!name || !brand || !category || !price) {
      return NextResponse.json(
        { success: false, message: 'Name, brand, category, and price are required' },
        { status: 400 }
      );
    }

    // Check if database is available
    const dbAvailable = await isDatabaseAvailable();
    
    if (!dbAvailable) {
      // Mock update
      const updateData = {
        name,
        brand,
        category,
        price,
        rating: rating || 0,
        description,
        status: status || 'draft',
        release_date,
        images: images.map((img: { url: string; alt_text?: string }, index: number) => ({
          id: index + 1,
          image_url: img.url,
          alt_text: img.alt_text || ''
        })),
        specs: specs.map((spec: { name: string; value: string }, index: number) => ({
          id: index + 1,
          spec_name: spec.name,
          spec_value: spec.value
        }))
      };

      const updatedProduct = mockDataManager.updateProduct(productId, updateData);
      
      if (!updatedProduct) {
        return NextResponse.json(
          { success: false, message: 'Product not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Product updated successfully (mock)',
        data: updatedProduct
      });
    }

    // Database operations (original code)
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      await client.query(`
        UPDATE products 
        SET name = $1, brand = $2, category = $3, price = $4, rating = $5, 
            description = $6, status = $7, release_date = $8, updated_at = NOW()
        WHERE id = $9
      `, [name, brand, category, price, rating || 0, description, status || 'draft', release_date, productId]);

      await client.query('DELETE FROM product_images WHERE product_id = $1', [productId]);
      await client.query('DELETE FROM product_specs WHERE product_id = $1', [productId]);

      if (images.length > 0) {
        for (const image of images) {
          await client.query(`
            INSERT INTO product_images (product_id, image_url, alt_text)
            VALUES ($1, $2, $3)
          `, [productId, image.url, image.alt_text || '']);
        }
      }

      if (specs.length > 0) {
        for (const spec of specs) {
          await client.query(`
            INSERT INTO product_specs (product_id, spec_name, spec_value)
            VALUES ($1, $2, $3)
          `, [productId, spec.name, spec.value]);
        }
      }

      await client.query('COMMIT');

      const updatedProduct = await client.query(`
        SELECT 
          p.*,
          COALESCE(
            JSON_AGG(
              JSON_BUILD_OBJECT(
                'id', pi.id,
                'image_url', pi.image_url,
                'alt_text', pi.alt_text
              )
            ) FILTER (WHERE pi.id IS NOT NULL), 
            '[]'
          ) as images,
          COALESCE(
            JSON_AGG(
              JSON_BUILD_OBJECT(
                'id', ps.id,
                'spec_name', ps.spec_name,
                'spec_value', ps.spec_value
              )
            ) FILTER (WHERE ps.id IS NOT NULL), 
            '[]'
          ) as specs
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id
        LEFT JOIN product_specs ps ON p.id = ps.product_id
        WHERE p.id = $1
        GROUP BY p.id
      `, [productId]);

      const product = updatedProduct.rows[0];

      return NextResponse.json({
        success: true,
        message: 'Product updated successfully',
        data: product
      });

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update product' },
      { status: 500 }
    );
  }
}

// DELETE product
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const productId = resolvedParams.id;

    // Check if database is available
    const dbAvailable = await isDatabaseAvailable();
    
    if (!dbAvailable) {
      // Mock deletion
      const deleted = mockDataManager.deleteProduct(productId);
      
      if (!deleted) {
        return NextResponse.json(
          { success: false, message: 'Product not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Product deleted successfully (mock)'
      });
    }

    // Database operations (original code)
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      await client.query('DELETE FROM product_images WHERE product_id = $1', [productId]);
      await client.query('DELETE FROM product_specs WHERE product_id = $1', [productId]);
      await client.query('DELETE FROM products WHERE id = $1', [productId]);

      await client.query('COMMIT');

      return NextResponse.json({
        success: true,
        message: 'Product deleted successfully'
      });

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
