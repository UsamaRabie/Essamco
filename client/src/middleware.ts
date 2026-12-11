import { NextRequest, NextResponse } from 'next/server';

/**
 * The route owns the language, so the server needs the path while it renders
 * the document shell. Forwarding it as a request header lets the root layout
 * set <html lang dir> before anything is sent, instead of fixing it in the
 * browser after first paint.
 */
export function middleware(req: NextRequest) {
  const headers = new Headers(req.headers);
  headers.set('x-pathname', req.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images|api).*)'],
};
