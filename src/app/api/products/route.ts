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

// GET all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    // Check if database is available
    const dbAvailable = await isDatabaseAvailable();
    
    if (!dbAvailable) {
      // Use mock data
      const products = mockDataManager.getProducts();
      let filteredProducts = products;
      
      if (category) {
        filteredProducts = filteredProducts.filter(p => p.category === category);
      }
      
      if (search) {
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(search.toLowerCase()) || 
          p.brand.toLowerCase().includes(search.toLowerCase())
        );
      }

      const startIndex = (page - 1) * limit;
      const paginatedProducts = filteredProducts.slice(startIndex, startIndex + limit);

      return NextResponse.json({
        success: true,
        data: paginatedProducts,
        pagination: {
          page,
          limit,
          total: filteredProducts.length,
          totalPages: Math.ceil(filteredProducts.length / limit)
        }
      });
    }

    // Database operations (original code)
    const client = await pool.connect();
    
    try {
      const productsQuery = `
        SELECT 
          p.id, p.name, p.slug, p.price, p.rating, p.description, p."releaseDate", p."viewCount" as views, p."createdAt" as created_at, p."updatedAt" as updated_at,
          c.name as category,
          b.name as brand
        FROM products p
        LEFT JOIN categories c ON p."categoryId" = c.id
        LEFT JOIN brands b ON p."brandId" = b.id
        ORDER BY p."createdAt" DESC
        LIMIT $1 OFFSET $2
      `;

      const offset = (page - 1) * limit;
      const result = await client.query(productsQuery, [limit, offset]);

      // Get total count for pagination
      const countQuery = 'SELECT COUNT(*) FROM products';
      const countResult = await client.query(countQuery);
      const total = parseInt(countResult.rows[0].count);

      const products = result.rows.map(row => ({
        id: row.id,
        name: row.name,
        slug: row.slug,
        price: parseFloat(row.price),
        rating: parseFloat(row.rating),
        description: row.description,
        release_date: row.release_date,
        views: parseInt(row.views),
        created_at: row.created_at,
        updated_at: row.updated_at,
        category: row.category,
        brand: row.brand
      }));

      return NextResponse.json({
        success: true,
        data: products,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      });

    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST new product
export async function POST(request: NextRequest) {
  try {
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
      images,
      specs 
    } = body;

    // Validate required fields
    if (!name || !brand || !category || !price) {
      return NextResponse.json(
        { success: false, message: 'Name, brand, category, and price are required' },
        { status: 400 }
      );
    }

    // Check if database is available
    const dbAvailable = await isDatabaseAvailable();
    
    if (!dbAvailable) {
      // Mock creation - add to persistent mock data
      const newProduct = {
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

      // Add to shared mock products array
      const addedProduct = mockDataManager.addProduct(newProduct);

      return NextResponse.json({
        success: true,
        message: 'Product created successfully (mock)',
        data: addedProduct
      });
    }

    // Database operations (original code)
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      const productResult = await client.query(`
        INSERT INTO products (name, slug, price, rating, description, "releaseDate", "categoryId", "brandId", status, "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
        RETURNING id, name, slug, price, rating, description, "releaseDate", status, "createdAt", "updatedAt"
      `, [
        name,
        name.toLowerCase().replace(/\s+/g, '-'),
        price,
        rating || 0,
        description,
        release_date || null,
        1, // Default category
        1, // Default brand
        status || 'draft'
      ]);

      const product = productResult.rows[0];

      await client.query('COMMIT');

      return NextResponse.json({
        success: true,
        message: 'Product created successfully',
        data: {
          id: product.id,
          name: product.name,
          slug: product.slug,
          price: parseFloat(product.price),
          rating: parseFloat(product.rating),
          description: product.description,
          release_date: product.release_date,
          status: product.status,
          created_at: product.created_at,
          updated_at: product.updated_at
        }
      });

    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }

  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create product' },
      { status: 500 }
    );
  }
}

// DELETE product
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ success: false, message: 'Product ID required' }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query('DELETE FROM products WHERE id = $1', [id]);
      return NextResponse.json({ success: true, message: 'Product deleted' });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete' }, { status: 500 });
  }
}
