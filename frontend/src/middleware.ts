import { NextRequest, NextResponse } from 'next/server';

const PROTECTED_PREFIXES = ['/panel', '/payspanel'];
const PUBLIC_SUBPATHS = [
  '/panel/admin/login',
  '/panel/portefeuille/login',
  '/panel/societegestionpanel/login',
  '/payspanel/login',
];

const isProtected = (pathname: string) => {
  if (PUBLIC_SUBPATHS.some((p) => pathname.startsWith(p))) return false;
  return PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
};

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  if (!isProtected(pathname)) return NextResponse.next();

  const accessToken = req.cookies.get('access_token')?.value;
  const refreshToken = req.cookies.get('refresh_token')?.value;
  if (accessToken || refreshToken) return NextResponse.next();

  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = '/auth/login';
  loginUrl.searchParams.set('from', pathname + search);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/panel/:path*', '/payspanel/:path*'],
};
