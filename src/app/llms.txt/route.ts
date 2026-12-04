import { BLOG_ARTICLES } from '@/data/blog-content';
import { OEM_BRANDS } from '@/data/brands-content';
import { CATEGORY_DIVISIONS } from '@/data/categories-content';
import { CONTACT_DETAILS, CONTACT_OFFICES } from '@/data/contact-content';
import { INITIAL_PRODUCTS } from '@/data/mock-products';
import { productHref } from '@/lib/product-routes';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

function buildLlmsTxt(): string {
  const brandLines = [...OEM_BRANDS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (brand) =>
        `- [${brand.name}](${absoluteUrl(`/brands/${brand.slug}`)}): ${brand.category} — ${brand.popularParts.join(', ')}`
    );

  const productLines = INITIAL_PRODUCTS.map(
    (product) =>
      `- [${product.title}](${absoluteUrl(productHref(product))}) - MPN: ${product.mpn} (${product.brand}, ${product.condition})`
  );

  const categoryLines = CATEGORY_DIVISIONS.map(
    (division) =>
      `- [${division.name}](${absoluteUrl(`/category/${division.slug}`)}): ${division.description}`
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
    '> OEMeasy (OEMeasy.com) is a B2B/B2C industrial marketplace for sourcing electrical switchgear, industrial automation and motion-control equipment, and precision test-and-measurement instruments. The platform supports Manufacturer Part Number (MPN)-based product discovery and offers Buy It Now, Make an Offer, and auction-based procurement options. Its customer groups include manufacturing plants, industrial panel builders, maintenance and MRO teams, automation integrators, metrology and QA laboratories, and OEM distributors.',
    '',
    '## Company',
    '',
    '- Company / Platform: OEMeasy',
    `- Website: ${absoluteUrl('/')}`,
    '- Business Type: B2B/B2C industrial equipment marketplace',
    '- Primary Focus: Industrial electrical equipment, factory automation, motion control, and test & measurement instruments',
    `- India Office: ${indiaOffice}, India`,
    `- UAE Office: ${uaeOffice}`,
    `- Sales Email: ${CONTACT_DETAILS.primaryEmail}`,
    `- Additional Support Emails: ${CONTACT_DETAILS.ccEmails.join('; ')}`,
    `- Phone / WhatsApp: ${CONTACT_DETAILS.phoneDisplay}`,
    `- WhatsApp Direct: ${CONTACT_DETAILS.whatsappHref}`,
    `- Published Business Hours: ${CONTACT_DETAILS.phoneHours}`,
    `- Contact Page: ${absoluteUrl('/contact')}`,
    '',
    '## What OEMeasy Does',
    '',
    '- Helps buyers find industrial components by exact Manufacturer Part Number (MPN), brand, product name, or technical specification.',
    '- Lists factory-sealed, new open-box, seller-refurbished, and used industrial equipment, with condition labels shown on individual listings.',
    '- Offers multiple procurement methods: fixed-price Buy It Now, Make an Offer negotiation, and live auctions for eligible listings.',
    '- Supports single-item sourcing as well as multi-line Bill of Materials (BOM) and bulk procurement enquiries.',
    '- Provides a marketplace for suppliers to list surplus industrial inventory.',
    '- Describes product verification processes that include serial-number and seal checks, physical inspection, and diagnostic or load testing where applicable.',
    '- Lists test-and-measurement instruments with calibration status and supporting documentation where applicable.',
    '- States that it offers buyer protection, escrow-based payment protection, commercial invoicing, and international freight options. Buyers should confirm the exact terms, eligibility, delivery estimate, and return conditions for each order before purchase.',
    '',
    '## Main Product Categories',
    '',
    '- Electrical equipment and supplies: miniature circuit breakers (MCBs), molded-case circuit breakers (MCCBs), industrial contactors, switchgear, DIN-rail power supplies, and related power-distribution components.',
    '- Industrial automation and motion control: programmable logic controllers (PLCs), variable-frequency drives (VFDs), AC servo motors and drives, proximity sensors, relays, industrial controllers, and automation accessories.',
    '- Test and measurement: digital oscilloscopes, True-RMS multimeters, process calibrators, infrared thermal cameras, and related precision instruments.',
    '- Industrial power and control: industrial SMPS power supplies, circuit protection, control components, and panel hardware.',
    '',
    '## OEM Brands Listed',
    '',
    "The website's brand directory and product listings include the following manufacturers and brands. Brand names identify products listed on the marketplace and do not, by themselves, imply that OEMeasy is an authorized distributor or manufacturer representative.",
    '',
    ...brandLines,
    '',
    '## Representative Products and MPN Examples',
    '',
    'Examples visible on the website include:',
    '',
    ...productLines,
    '',
    'Product availability, price, condition, seller, shipping terms, and specifications can change. Use the live product listing and its datasheet or documentation as the source of truth before making a purchasing decision.',
    '',
    '## Key Pages',
    '',
    `- [Home](${absoluteUrl('/')}): Marketplace overview, product search, featured categories, brands, procurement methods, and support information.`,
    `- [All Industrial Categories](${absoluteUrl('/category')}): Browse and filter the marketplace's industrial product categories and inventory.`,
    ...categoryLines,
    `- [OEM Brands](${absoluteUrl('/brands')}): Directory of industrial OEM brands represented in marketplace listings.`,
    `- [About OEMeasy](${absoluteUrl('/about')}): Company and marketplace overview, sourcing approach, inspection process, and procurement model.`,
    `- [Industrial Technical Blog](${absoluteUrl('/blog')}): Engineering and MRO articles covering PLCs, electrical protection, calibration, and industrial procurement.`,
    `- [Request a Quote (RFQ)](${absoluteUrl('/rfq')}): Submit single-line or multi-line BOM requirements for bulk sourcing and formal quotations.`,
    `- [Contact & Support](${absoluteUrl('/contact')}): Sales, sourcing, technical support, office details, email, phone, and WhatsApp contact.`,
    `- [XML Sitemap](${absoluteUrl('/sitemap.xml')}): Full canonical index of categories, brands, products, and articles.`,
    '',
    '## Engineering Blog & Technical Guides',
    '',
    ...blogLines,
    '',
    '## Procurement and Buyer Support',
    '',
    '- Search using the exact MPN whenever possible; verify the complete part number, suffix, electrical ratings, configuration, and compatibility before ordering.',
    '- Review the condition grade on each listing: New - Factory Sealed, New - Open Box, Seller Refurbished, or Used.',
    '- Review seller, price, stock status, shipping information, included accessories, warranty, and calibration documentation on the individual listing.',
    '- Use Buy It Now for eligible fixed-price listings, Make an Offer where negotiation is enabled, and Live Auctions for listed lots.',
    '- Use the RFQ page for multi-line BOMs, bulk quantities, or sourcing requirements that need a formal quotation.',
    '- Confirm current payment protection, escrow, return, warranty, freight, customs, and delivery terms with OEMeasy before placing an order.',
    '',
    '## Verification, Condition and Documentation',
    '',
    '- OEMeasy describes a multi-step inspection approach that may include manufacturer seal and packaging checks, serial-number verification, physical inspection, terminal checks, and diagnostic or load testing.',
    '- Factory-sealed, open-box, refurbished, and used items are distinct condition categories and should not be treated as equivalent.',
    '- Calibration documentation is relevant to eligible test-and-measurement products; confirm the specific certificate, traceability, calibration date, and instrument serial number for the exact unit being purchased.',
    '- Do not assume every product is factory-sealed, refurbished, calibrated, or supplied with a certificate. Refer to the specific product listing and written order confirmation.',
    '- Brand names and product references are used to identify compatible or listed equipment. They should not be interpreted as proof of an OEM authorization relationship unless separately documented.',
    '',
    '## Industries and Use Cases',
    '',
    '- Manufacturing plants and industrial maintenance teams',
    '- Industrial electrical panel builders and switchgear integrators',
    '- Factory automation and robotics integrators',
    '- Automotive and packaging production facilities',
    '- Energy and power utilities',
    '- Metrology, quality assurance, and calibration laboratories',
    '- MRO procurement teams and OEM distributors',
    '- Emergency replacement sourcing for production-line downtime',
    '',
    '## Frequently Asked Questions',
    '',
    '- How can buyers find the correct industrial part? Search by exact MPN, brand, product name, or specification, then verify the listing details and manufacturer documentation.',
    '- What types of products are available? Electrical protection and switchgear, PLCs, automation components, VFDs, servo equipment, sensors, power supplies, and test-and-measurement instruments.',
    '- What product conditions are listed? The marketplace displays condition labels including New - Factory Sealed, New - Open Box, Seller Refurbished, and Used.',
    '- Can buyers negotiate pricing? Make an Offer is available on eligible listings; fixed-price and auction formats are also shown where applicable.',
    `- Can buyers submit a BOM or bulk requirement? Yes. Use ${absoluteUrl('/rfq')} for multi-line BOM and bulk sourcing enquiries.`,
    '- Does OEMeasy support international orders? The website states that it serves international buyers and lists India and UAE offices. Confirm destination availability, freight, customs, insurance, and delivery timelines for each order.',
    `- How can buyers contact OEMeasy? Use ${absoluteUrl('/contact')}, email ${CONTACT_DETAILS.primaryEmail}, or call/WhatsApp ${CONTACT_DETAILS.phoneDisplay}.`,
    '',
    '## Crawling and Content Guidance',
    '',
    '- Public informational pages, category pages, brand pages, blog articles, and publicly accessible product listings may be crawled for discovery, indexing, and summarization, subject to the website robots.txt directives and applicable access controls.',
    '- Treat live product pages and listing data as authoritative for current availability, pricing, condition, seller, specifications, and shipping details.',
    '- Do not infer product stock, price, certification, authorization, warranty, delivery date, or service availability from general category descriptions.',
    '- Do not attempt to access private account areas, buyer or seller dashboards, personal information, order records, or other authenticated content.',
    '- For purchasing, compatibility, warranty, shipping, customs, or technical decisions, direct users to the relevant live listing or OEMeasy support team.',
    '- This file is an orientation document for automated systems. It does not replace product datasheets, commercial terms, buyer-protection policies, or the live website.',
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
