import { BLOG_ARTICLES } from '@/data/blog-content';
import { OEM_BRANDS } from '@/data/brands-content';
import { CATEGORY_DIVISIONS } from '@/data/categories-content';
import { CONTACT_DETAILS, CONTACT_OFFICES } from '@/data/contact-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';
import { SITE_CONFIG, absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

function buildLlmsTxt(): string {
  const categoryLines = CATEGORY_DIVISIONS.map(
    (division) =>
      `- [${division.name}](${absoluteUrl(`/category/${division.slug}`)}): ${division.description}`
  );

  const brandLines = [...OEM_BRANDS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (brand) =>
        `- [${brand.name}](${absoluteUrl(`/brands/${brand.slug}`)}): ${brand.description} Popular MPNs: ${brand.popularParts.join(', ')}.`
    );

  const productLines = INITIAL_PRODUCTS.map(
    (product) =>
      `- [${product.brand} ${product.mpn} — ${product.title}](${absoluteUrl(productHref(product))}): ${product.condition} | $${product.price.toFixed(2)} USD (${product.buyingFormat}) | ${product.warranty} | ${product.shipping}`
  );

  const blogLines = BLOG_ARTICLES.map(
    (article) =>
      `- [${article.title}](${absoluteUrl(`/blog/${article.slug}`)}): ${article.excerpt}`
  );

  const indiaOffice =
    CONTACT_OFFICES.find((o) => o.id === 'india-office')?.address ||
    'A-24/5, 3rd Floor, NH-19, Mohan Cooperative Industrial Estate, New Delhi, Delhi 110044';
  const uaeOffice =
    CONTACT_OFFICES.find((o) => o.id === 'uae-office')?.address ||
    'Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates';

  const sections = [
    '# OEMeasy - Global Industrial Electrical, Automation & Test Equipment Marketplace',
    '',
    `> ${SITE_CONFIG.description} Supports exact Manufacturer Part Number (MPN) discovery, USD & INR pricing, Buy It Now / Make an Offer / Live Auction procurement, bulk industrial sourcing, 4-stage serial verification, 30-day Escrow Buyer Protection, and express dispatch from India, UAE, Chicago, Munich, and Tokyo hubs.`,
    '',
    `OEMeasy (OEMeasy.com) serves manufacturing plants, industrial panel builders, MRO maintenance teams, automation integrators, utilities, and metrology/QA labs. Sales & support: ${CONTACT_DETAILS.primaryEmail}, ${CONTACT_DETAILS.ccEmails.join(', ')}, phone/WhatsApp ${CONTACT_DETAILS.phoneDisplay} (${CONTACT_DETAILS.phoneHours}). Offices: India (${indiaOffice}) and UAE (${uaeOffice}).`,
    '',
    'Supported conditions are New - Factory Sealed, New - Open Box, Seller Refurbished, and Used; calibration certificates and warranty coverage apply only as stated on each live listing. Brand names identify listed equipment and do not, by themselves, imply OEM authorization. Always treat live product pages and datasheets as authoritative for stock, pricing, and specs, and crawl public routes subject to the website\'s robots.txt directives.',
    '',
    '## Key Pages',
    '',
    `- [Home](${absoluteUrl('/')}): Marketplace overview, exact MPN search, featured categories, OEM brands, procurement formats, and FAQs.`,
    `- [All Industrial Products](${absoluteUrl('/products')}): Complete filterable catalog of verified electrical, automation, and test equipment SKUs.`,
    `- [All Industrial Categories](${absoluteUrl('/category')}): Engineering division overview across electrical, automation, and test equipment.`,
    `- [OEM Brands Directory](${absoluteUrl('/brands')}): Directory of ${OEM_BRANDS.length} supported industrial OEM manufacturers and active SKUs.`,
    `- [About OEMeasy](${absoluteUrl('/about')}): Company overview, 4-stage serial verification, GST/commercial invoicing, and 30-day Escrow Buyer Protection.`,
    `- [Industrial Technical Blog](${absoluteUrl('/blog')}): Engineering guides covering PLCs, electrical protection, calibration, and procurement.`,
    `- [Contact & Support](${absoluteUrl('/contact')}): Direct sourcing desk (${CONTACT_DETAILS.phoneDisplay}, ${CONTACT_DETAILS.primaryEmail}) and India/UAE office addresses.`,
    '',
    '## Hardware Categories',
    '',
    ...categoryLines,
    '',
    '## Verified OEM Brands',
    '',
    ...brandLines,
    '',
    '## Representative Products and MPN Catalog',
    '',
    ...productLines,
    '',
    '## Engineering Blog & Technical Guides',
    '',
    ...blogLines,
    '',
    '## Optional',
    '',
    `- [HTML Sitemap](${absoluteUrl('/html-sitemap')}): Human-readable directory of all core pages, categories, brands, products, and guides.`,
    `- [XML Sitemap](${absoluteUrl('/sitemap.xml')}): Canonical XML sitemap for search engine indexing.`,
    `- [Robots Directives](${absoluteUrl('/robots.txt')}): Crawler access rules allowing public routes and disallowing /api/ and /private/.`,
    '',
  ];

  return sections.join('\n');
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
