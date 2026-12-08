import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const markdown = `# Luxa Furniture

Luxa Furniture is a UK retailer offering luxury beds, sofas, dining tables, dining chairs and contemporary home furniture.

## Discover

- [Shop all furniture](https://luxafurniture.com/shop)
- [Browse categories](https://luxafurniture.com/categories)
- [New arrivals](https://luxafurniture.com/shop?sort=newest)
- [About Luxa Furniture](https://luxafurniture.com/about)

## Customer support

- [Contact us](https://luxafurniture.com/contact)
- Email: [support@luxafurniture.com](mailto:support@luxafurniture.com)
- Phone: [+44 7398 178902](tel:+447398178902)
- Address: 85 Great Portland Street, London W1W 7LT, United Kingdom

## Help

- [Frequently asked questions](https://luxafurniture.com/faq)
- [Delivery and returns](https://luxafurniture.com/terms)
- [Privacy policy](https://luxafurniture.com/privacy-policy)

## Machine-readable resources

- [LLMs guide](https://luxafurniture.com/llms.txt)
- [MCP Server Card](https://luxafurniture.com/.well-known/mcp/server-card.json)
- [XML sitemap](https://luxafurniture.com/sitemap.xml)
`;

export async function GET() {
  return new NextResponse(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Signal': 'search=yes, ai-train=no, ai-input=yes',
      'Link': '<https://luxafurniture.com/llms.txt>; rel="alternate"; type="text/plain", <https://luxafurniture.com/>; rel="canonical"',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
      'Vary': 'Accept',
    },
  });
}
