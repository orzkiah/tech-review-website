# Deployment Guide - Tech Review Website

## 🚀 Production Deployment

This guide will help you deploy the Tech Review Website to production.

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Domain name (optional)
- Hosting provider (Vercel, Netlify, Railway, etc.)

### 1. Environment Setup

Create `.env.local` file with production variables:

```bash
# Database
DATABASE_URL="postgresql://username:password@host:5432/database"

# JWT Secrets
JWT_SECRET="your-secure-jwt-secret"
NEXTAUTH_SECRET="your-nextauth-secret"

# Production URL
NEXTAUTH_URL="https://yourdomain.com"

# Email (optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Analytics (optional)
GOOGLE_ANALYTICS_ID="GA-XXXXXXXXX"

# Node Environment
NODE_ENV="production"
```

### 2. Build the Application

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start
```

### 3. Database Setup

#### PostgreSQL Setup

```sql
-- Create database
CREATE DATABASE techreview_db;

-- Create user (optional)
CREATE USER techreview_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE techreview_db TO techreview_user;
```

#### Run Migrations

```bash
# If you have migration files
npm run migrate
```

### 4. Deployment Options

#### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel --prod
```

4. **Set Environment Variables**
   - Go to Vercel dashboard
   - Project settings → Environment Variables
   - Add all variables from `.env.local`

#### Option 2: Railway

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login and Deploy**
```bash
railway login
railway init
railway up
```

3. **Set Environment Variables**
```bash
railway variables set DATABASE_URL="your-database-url"
railway variables set JWT_SECRET="your-jwt-secret"
# ... other variables
```

#### Option 3: DigitalOcean App Platform

1. **Create App**
   - Go to DigitalOcean dashboard
   - Create new App
   - Connect GitHub repository

2. **Configure Build Settings**
```
Build Command: npm run build
Run Command: npm start
Node Version: 18
```

3. **Add Environment Variables**
   - Add all required variables from `.env.local`

#### Option 4: Traditional VPS

1. **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib
```

2. **Deploy Application**
```bash
# Clone repository
git clone your-repo-url
cd tech-review-website

# Install dependencies
npm install

# Build application
npm run build

# Start with PM2
pm2 start npm --name "techreview" -- start
pm2 startup
pm2 save
```

3. **Nginx Configuration**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. SSL Certificate (Recommended)

#### Using Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### 6. Performance Optimization

#### Enable Caching

```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

#### Image Optimization

```javascript
// next.config.js
module.exports = {
  images: {
    domains: ['your-cdn-domain.com'],
    formats: ['image/webp', 'image/avif'],
  },
};
```

### 7. Monitoring and Logging

#### PM2 Monitoring

```bash
# Monitor application
pm2 monit

# View logs
pm2 logs techreview

# Restart application
pm2 restart techreview
```

#### Health Check

Create health check endpoint at `/api/health`:

```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
}
```

### 8. Backup Strategy

#### Database Backup

```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/backups"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump $DATABASE_URL > $BACKUP_DIR/backup_$DATE.sql

# Add to crontab for daily backups
0 2 * * * /path/to/backup-script.sh
```

#### Application Backup

```bash
# Backup application files
tar -czf /backups/app_backup_$(date +%Y%m%d).tar.gz /path/to/app
```

### 9. Security Best Practices

#### Environment Security

- Use strong, unique secrets
- Rotate secrets regularly
- Never commit `.env.local` to version control
- Use environment-specific configurations

#### Application Security

- Enable HTTPS
- Use security headers
- Implement rate limiting
- Regular security updates
- Monitor for vulnerabilities

#### Database Security

- Use database connection with limited privileges
- Enable SSL connections
- Regular backups
- Monitor database access

### 10. Troubleshooting

#### Common Issues

1. **Build Fails**
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Check environment variables

2. **Database Connection Error**
   - Verify database URL format
   - Check database server status
   - Test connection manually

3. **API Errors**
   - Check server logs
   - Verify API endpoints are accessible
   - Test with curl or Postman

#### Debug Commands

```bash
# Check application status
pm2 status

# View real-time logs
pm2 logs --lines 100

# Test database connection
psql $DATABASE_URL -c "SELECT 1;"

# Check SSL certificate
openssl s_client -connect yourdomain.com:443
```

### 11. Scaling Considerations

#### When to Scale

- High CPU usage (>80%)
- High memory usage (>80%)
- Slow response times (>2 seconds)
- Database connection limits

#### Scaling Options

1. **Vertical Scaling**: Increase server resources
2. **Horizontal Scaling**: Add more server instances
3. **Database Scaling**: Read replicas, sharding
4. **CDN**: Content delivery network for static assets

### 12. Maintenance

#### Regular Tasks

- Update dependencies monthly
- Review and rotate secrets quarterly
- Monitor disk space usage
- Check SSL certificate expiry
- Review error logs weekly

#### Update Process

```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Build and restart
npm run build
pm2 restart techreview
```

## 🎯 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database setup and migrated
- [ ] SSL certificate installed
- [ ] Monitoring configured
- [ ] Backup strategy implemented
- [ ] Security measures in place
- [ ] Performance optimization applied
- [ ] Error monitoring setup
- [ ] Domain DNS configured
- [ ] Load testing performed

## 📞 Support

For deployment issues:
1. Check application logs
2. Review this guide
3. Check hosting provider documentation
4. Contact support team

---

**Note**: Always test deployment in a staging environment before deploying to production.
