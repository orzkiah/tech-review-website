-- Reset password PostgreSQL
-- Jalankan ini di pgAdmin atau psql

-- 1. Connect ke PostgreSQL sebagai superuser
-- 2. Jalankan query ini:

ALTER USER postgres PASSWORD 'password_baru_anda';

-- Atau buat user baru:
CREATE USER techreview WITH PASSWORD 'password123';
CREATE DATABASE tech_review_db OWNER techreview;
GRANT ALL PRIVILEGES ON DATABASE tech_review_db TO techreview;
