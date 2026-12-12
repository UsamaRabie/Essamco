import { NextRequest, NextResponse } from 'next/server';

/**
 * The route owns the language, so the server needs the path while it renders
 * the document shell. Forwarding it as a request header lets the root layout
 * set <html lang dir> before anything is sent, instead of fixing it in the
 * browser after first paint.
 *
 * The same response carries the Content-Security-Policy. Scripts run only from
 * this origin and from tags carrying the per-response nonce (Next picks the
 * nonce up from the request header and stamps its own scripts with it), so an
 * injected inline script has nothing to run under. Styles keep 'unsafe-inline'
 * because React sets style attributes and Tailwind ships one stylesheet; images
 * may come from anywhere https because the dashboard stores image URLs; frames
 * are limited to the Google Maps embed the contact page uses.
 */
function apiOrigin(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  try {
    return new URL(raw).origin;
  } catch {
    return 'http://localhost:5000';
  }
}

export function middleware(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const isHttps = req.nextUrl.protocol === 'https:';

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isHttps ? '' : " 'unsafe-eval'"}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${apiOrigin()}${isHttps ? ' https:' : ''}`,
    'frame-src https://maps.google.com https://www.google.com',
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ');

  const headers = new Headers(req.headers);
  headers.set('x-pathname', req.nextUrl.pathname);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', csp);

  const res = NextResponse.next({ request: { headers } });
  res.headers.set('Content-Security-Policy', csp);
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images|api).*)'],
};
