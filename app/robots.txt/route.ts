import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET() {
  const robots = `User-agent: *
Allow: /

Disallow: /admin
Disallow: /admin/
Disallow: /dashboard
Disallow: /dashboard/
Disallow: /account
Disallow: /account/
Disallow: /cart
Disallow: /checkout
Disallow: /order-success
Disallow: /api/
Disallow: /auth/

Content-Signal: search=yes, ai-train=no, ai-input=yes

Sitemap: https://luxafurniture.com/sitemap.xml
`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
