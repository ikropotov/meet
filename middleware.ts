import { NextRequest, NextResponse } from 'next/server';

// Basic auth for the pages that create rooms. Caddy runs as a layer-4 proxy here, so it
// cannot do this. Room pages and the token endpoint are open: they accept only room names
// that the server signed (see lib/room-signature.ts), so a guest needs only the link.
// If MEET_USER or MEET_PASSWORD is not set, the protected pages refuse all requests.
export function middleware(request: NextRequest) {
  const user = process.env.MEET_USER;
  const password = process.env.MEET_PASSWORD;
  const header = request.headers.get('authorization') ?? '';
  if (user && password && header.startsWith('Basic ')) {
    let decoded = '';
    try {
      decoded = atob(header.slice(6));
    } catch {}
    if (decoded === `${user}:${password}`) {
      return NextResponse.next();
    }
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="meet"' },
  });
}

export const config = { matcher: ['/', '/custom/:path*', '/api/create-room'] };
