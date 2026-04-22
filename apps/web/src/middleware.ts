import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define protected routes
  const protectedRoutes = [
    '/dashboard',
    '/admin',
    '/faculty',
    '/parent',
    '/tutor',
    '/forum',
    '/learning',
    '/settings',
    '/profile'
  ];

  // Check if the current path is protected
  const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

  if (isProtected) {
    // In a production app, we check for a real session cookie (e.g., next-auth.session-token)
    // For this development platform, we look for a bsa-session indicator
    const session = request.cookies.get('bsa-session');

    if (!session) {
      // Redirect to login if unauthenticated
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (local public images)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|admissions|academic-pathways|register|login).*)',
  ],
};
