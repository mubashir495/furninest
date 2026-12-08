import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const llms = `# Luxa Furniture

> Luxa Furniture is a UK furniture retailer specialising in luxury beds, sofas, dining tables, dining chairs and contemporary home furniture.

## Official information

- [Homepage](https://luxafurniture.com/)
- [Shop all furniture](https://luxafurniture.com/shop)
- [Furniture categories](https://luxafurniture.com/categories)
- [About Luxa Furniture](https://luxafurniture.com/about)
- [Contact Luxa Furniture](https://luxafurniture.com/contact)
- [Frequently asked questions](https://luxafurniture.com/faq)
- [Delivery and returns terms](https://luxafurniture.com/terms)
- [Privacy policy](https://luxafurniture.com/privacy-policy)
- [XML sitemap](https://luxafurniture.com/sitemap.xml)
- [MCP Server Card](https://luxafurniture.com/.well-known/mcp/server-card.json)

## Business details

- Customer email: support@luxafurniture.com
- Customer phone: +44 7398 178902
- Address: 85 Great Portland Street, London W1W 7LT, United Kingdom
- Customer service: Monday to Saturday, 9am to 7pm

## Key catalogue areas

- [Beds](https://luxafurniture.com/categories)
- [Sofas](https://luxafurniture.com/categories)
- [Dining tables](https://luxafurniture.com/categories)
- [Dining chairs](https://luxafurniture.com/categories)
- [New arrivals](https://luxafurniture.com/shop?sort=newest)

## Content policy

Search indexing is permitted. AI training use is not permitted; other AI input use is permitted as indicated by the Content-Signal directive.
`;

export async function GET() {
  return new NextResponse(llms, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-Robots-Tag': 'index, follow',
    },
  });
}
