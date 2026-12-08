import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    name: 'Luxa Furniture MCP Server',
    version: '1.0.0',
    description: 'Public catalogue and customer resource discovery for Luxa Furniture.',
    endpoint: 'https://luxafurniture.com',
    capabilities: {
      resources: true,
      prompts: false,
      tools: false,
      catalogue: true,
      search: true,
    },
  }, {
    headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
