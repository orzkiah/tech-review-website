# Environment Variables Setup

## Required Environment Variables

Copy the following environment variables to your `.env.local` file:

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/techreview_db"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Next.js Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-change-this"

# API Configuration
API_BASE_URL="http://localhost:3000"

# Email Configuration (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# File Upload Configuration (Optional)
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"

# Analytics (Optional)
GOOGLE_ANALYTICS_ID="GA-XXXXXXXXX"

# Social Media (Optional)
FACEBOOK_URL="https://facebook.com/techreview"
TWITTER_URL="https://twitter.com/techreview"
INSTAGRAM_URL="https://instagram.com/techreview"
YOUTUBE_URL="https://youtube.com/techreview"

# Contact Information
CONTACT_EMAIL="info@techreview.com"
CONTACT_PHONE="+62 21 1234 5678"
CONTACT_ADDRESS="Jakarta, Indonesia"

# Development/Production
NODE_ENV="development"
```

## Setup Instructions

### 1. Create Environment File
Create a file named `.env.local` in the root directory of your project and copy the variables above.

### 2. Database Setup
For local development, you can use PostgreSQL with the following connection string:
```bash
DATABASE_URL="postgresql://postgres:123@localhost:5432/techreview_db"
```

### 3. JWT Secret
Generate a secure JWT secret:
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use an online generator
```

### 4. NextAuth Secret
Generate a NextAuth secret:
```bash
openssl rand -base64 32
```

### 5. Email Configuration (Optional)
For Gmail, you'll need to:
1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password as `SMTP_PASS`

### 6. Cloudinary Configuration (Optional)
1. Create a Cloudinary account
2. Get your cloud name, API key, and API secret from the dashboard
3. Add them to your environment variables

## Production Environment Variables

For production deployment, update the following variables:

```bash
# Production URL
NEXTAUTH_URL="https://yourdomain.com"

# Production Database
DATABASE_URL="your-production-database-url"

# Strong secrets
JWT_SECRET="your-production-jwt-secret"
NEXTAUTH_SECRET="your-production-nextauth-secret"

# Production email
SMTP_USER="your-production-email"
SMTP_PASS="your-production-email-password"

# Production analytics
GOOGLE_ANALYTICS_ID="your-production-ga-id"
```

## Security Notes

- Never commit `.env.local` to version control
- Use strong, unique secrets for production
- Regularly rotate your secrets
- Use environment-specific configurations
- Enable database SSL in production

## Testing Environment Variables

You can test if your environment variables are loaded correctly by running:

```bash
npm run dev
```

Check the console for any missing environment variable warnings.
