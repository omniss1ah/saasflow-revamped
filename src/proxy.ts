import { NextRequest, NextResponse } from 'next/server';

/**
 * Next.js caches static pages for a year by default, so visitors could see old pages after a deploy.
 * HTML and API responses must revalidate; hashed files under /_next/ stay cached.
 */
export default function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (!request.nextUrl.pathname.includes('.')) {
    response.headers.set('Cache-Control', 'no-cache, no-store, max-age=0, must-revalidate');
  }
  return response;
}

export const config = { matcher: ['/((?!_next/).*)'] };
