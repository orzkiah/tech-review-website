import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('🔍 Database Configuration Check:');
console.log('DATABASE_URL:', process.env.DATABASE_URL || 'Not set in .env file');
console.log('');

// Parse DATABASE_URL untuk menampilkan info
const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/tech_review_db';
const url = new URL(dbUrl);

console.log('📊 Connection Details:');
console.log('Username:', url.username);
console.log('Password:', url.password ? '***' : 'Not set');
console.log('Host:', url.hostname);
console.log('Port:', url.port);
console.log('Database:', url.pathname.substring(1));
console.log('');

console.log('💡 Solutions:');
console.log('1. Update password di .env file');
console.log('2. Atau reset password PostgreSQL');
console.log('3. Atau buat user baru di PostgreSQL');
