import React from 'react';

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely embeds schema.org JSON-LD structured data into Next.js pages/layouts.
 * Escapes `<` characters to prevent script tag injection.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
