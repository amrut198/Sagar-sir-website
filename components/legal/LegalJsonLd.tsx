import type { LegalDoc } from "@/lib/legal/types";
import { pageNodes, siteNodes } from "@/lib/schema/base";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site-config";

export default function LegalJsonLd({ doc }: { doc: LegalDoc }) {
  const url = absoluteUrl(`/${doc.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...siteNodes,
      ...pageNodes(`/${doc.slug}`, doc.seoTitle, doc.description),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: doc.badge, item: url },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;
}
