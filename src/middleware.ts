import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';


// JWT Secret - should match the one in API route
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Paths that require authentication
const PROTECTED_ADMIN_PATHS = [
  '/admin/dashboard',
  '/admin/kategori',
  '/admin/brand', 
  '/admin/review',
  '/admin/artikel',
  '/admin/komentar',
  '/admin/user',
  '/admin/iklan',
  '/admin/pengaturan'
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get token from cookie
  const token = request.cookies.get('admin_token')?.value;
  
  console.log('Middleware: Path:', pathname, 'Token exists:', !!token);

  // If user is trying to access login page, allow access
  if (pathname === '/admin/login') {
    console.log('Middleware: Accessing login page, allowing through');
    return NextResponse.next();
  }

  // Check if the path is a protected admin route
  if (PROTECTED_ADMIN_PATHS.some(path => pathname.startsWith(path))) {
    // If no token, redirect to login with redirect parameter
    if (!token) {
      console.log('Middleware: No token found, redirecting to login with redirect param');
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Decode JWT token without verification (Edge runtime approach since jsonwebtoken uses crypto)
      // The actual signature verification happens at the backend API
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid token format');
      }

      // Convert base64url to base64
      let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) {
        base64 += '=';
      }

      const payload = JSON.parse(atob(base64));
      
      // Check expiration
      if (payload.exp && Date.now() >= payload.exp * 1000) {
        throw new Error('Token expired');
      }

      console.log('Middleware: Token decoded successfully');
      console.log('Middleware: Token is valid, allowing access');
      // Token is valid, allow access
      return NextResponse.next();
      
    } catch (error: any) {
      console.log('Middleware: Invalid token, error:', error.message);
      console.log('Middleware: Redirecting to login with redirect param');
      // Token is invalid, redirect to login
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Allow access to all other paths
  console.log('Middleware: Public path, allowing access');
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
