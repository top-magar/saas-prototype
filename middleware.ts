import { auth } from '@/lib/auth/session';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicPaths = [
  '/sign-in',
  '/sign-up',
  '/verify-email',
  '/forgot-password',
  '/api/auth',
  '/api/webhooks',
];

const dashboardPaths = ['/dashboard', '/admin'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if path is public
  const isPublicPath = publicPaths.some((path) => 
    pathname.startsWith(path)
  );

  // Get session
  const session = await auth();
  const isLoggedIn = !!session?.user;

  // Redirect logged-in users away from auth pages
  if (isPublicPath && isLoggedIn) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Protect dashboard routes
  const isDashboardPath = dashboardPaths.some((path) => 
    pathname.startsWith(path)
  );

  if (isDashboardPath && !isLoggedIn) {
    const signInUrl = new URL('/sign-in', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Email verification check for dashboard access
  if (isDashboardPath && isLoggedIn) {
    const emailVerified = (session.user as any).emailVerified;
    
    // Allow access to verify-email page even if logged in
    if (!emailVerified && !pathname.startsWith('/verify-email')) {
      return NextResponse.redirect(new URL('/verify-email', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
