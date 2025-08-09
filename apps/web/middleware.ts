import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const publicPaths = ['/auth/login', '/auth/signup', '/favicon.ico', '/_next', '/api'];

  if (publicPaths.some(path => pathname.startsWith(path))) {
    const cookie = req.cookies.get('userInfo')?.value;
    if (cookie) {
      try {
        const decoded = jwt.decode(cookie) as { role?: string };
        const role = decoded?.role?.toLowerCase();

        // Normalize pathname for trailing slash issues
        const normalizedPath = pathname.toLowerCase().replace(/\/$/, '');

        if ((normalizedPath === '/auth/login' || normalizedPath === '/auth/signup') && role) {
          console.log(`Redirecting logged-in user with role: ${role}`);
          if (role === 'admin') {
            return NextResponse.redirect(new URL('/admin/dashboard/feed', req.url));
          }
          if (role === 'user') {
            return NextResponse.redirect(new URL('/user/dashboard/feed', req.url));
          }
          if (role === 'employer') {
            return NextResponse.redirect(new URL('/employer/dashboard/feed', req.url));
          }
        }
      } catch (err) {
        console.error('Invalid userInfo cookie', err);
      }
    }
    return NextResponse.next();
  }

  // Protected routes
  const cookie = req.cookies.get('userInfo')?.value;
  if (!cookie) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  try {
    const decoded = jwt.decode(cookie) as { role?: string };
    const role = decoded?.role?.toLowerCase();

    if (!role) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    if (pathname.startsWith('/admin') && role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
    if (pathname.startsWith('/user') && role !== 'user') {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
    if (pathname.startsWith('/employer') && role !== 'employer') {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
  } catch (err) {
    console.error('Invalid userInfo cookie', err);
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/auth/login',
    '/auth/signup',
    '/admin/:path*',
    '/user/:path*',
    '/employer/:path*',
  ],
};
