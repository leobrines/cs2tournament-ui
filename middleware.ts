import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to public routes
        if (req.nextUrl.pathname.startsWith('/api/auth/')) {
          return true;
        }
        if (req.nextUrl.pathname === '/') {
          return true;
        }
        if (req.nextUrl.pathname === '/tournaments') {
          return true;
        }
        if (req.nextUrl.pathname.startsWith('/tournaments/') && req.nextUrl.pathname.split('/').length === 3) {
          return true;
        }
        
        // Require authentication for protected routes
        if (req.nextUrl.pathname.startsWith('/dashboard')) {
          return !!token;
        }
        if (req.nextUrl.pathname.startsWith('/api/user/')) {
          return !!token;
        }
        if (req.nextUrl.pathname.startsWith('/api/tournaments/') && 
            (req.nextUrl.pathname.includes('/register') || req.nextUrl.pathname.includes('/unregister'))) {
          return !!token;
        }
        
        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/user/:path*',
    '/api/tournaments/:path*/register',
    '/api/tournaments/:path*/unregister',
  ],
};
