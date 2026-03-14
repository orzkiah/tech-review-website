import { Client } from 'pg';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function testConnection() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:123@localhost:5432/tech_review_db'
  });

  try {
    console.log('🔄 Testing database connection...');
    await client.connect();
    
    // Test query
    const result = await client.query('SELECT NOW() as current_time, version() as postgres_version');
    
    console.log('✅ Database connected successfully!');
    console.log('📅 Current Time:', result.rows[0].current_time);
    console.log('🐘 PostgreSQL Version:', result.rows[0].postgres_version.split(' ')[0]);
    
    // Test if tables exist
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    console.log('📊 Tables in database:', tablesResult.rows.map(row => row.table_name));
    
  } catch (error: any) {
    console.error('❌ Database connection failed:');
    console.error('Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Suggestions:');
      console.log('1. Pastikan PostgreSQL service running');
      console.log('2. Cek port (default: 5432)');
      console.log('3. Verifikasi username dan password');
    } else if (error.code === '3D000') {
      console.log('\n💡 Database tidak ditemukan. Buat database dengan:');
      console.log('CREATE DATABASE tech_review_db;');
    }
  } finally {
    await client.end();
  }
}

testConnection();
