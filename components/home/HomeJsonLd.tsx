import { faqs } from "@/components/home/sections/data";
import { pageNodes, siteNodes } from "@/lib/schema/base";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";

const courses = ["business-1.0", "sales-marketing", "business-canvas", "linkedin-growth", "ultimate-business-bundle"];

export default function HomeJsonLd({ name, description }: { name: string; description: string }) {
  const graph = [
    ...siteNodes,
    ...pageNodes("/", name, description),
    { "@type": "ItemList", "@id": `${SITE_URL}/#courses`, name: "Courses", itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/courses/${c}`) })) },
    { "@type": "FAQPage", "@id": `${SITE_URL}/#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}
