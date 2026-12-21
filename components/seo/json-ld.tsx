import React from "react";

type JsonLdProps = {
  id?: string;
  data: Record<string, unknown>;
};

/**
 * Renders JSON-LD structured data directly into the server-rendered HTML
 * so search engines and rich-result validators can parse it without JS hydration.
 */
export function JsonLd({ id, data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
