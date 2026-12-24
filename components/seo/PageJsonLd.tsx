import { extraNodes } from "@/lib/schema/extra";
import { ORG, pageNodes, siteNodes } from "@/lib/schema/base";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site-config";

type Props = {
  path: string;
  name: string;
  description: string;
  parent?: { name: string; path: string };
  course?: { price: number; url: string; language?: string; workload?: string };
  faqs?: { q: string; a: string }[];
  type?: "CollectionPage" | "ContactPage" | "ProfilePage";
  /** Pages listed on this one, in order. */
  list?: string[];
};

export default function PageJsonLd({ path, name, description, parent, course, faqs, type, list }: Props) {
  const url = absoluteUrl(path);
  const crumbs = [{ name: path.startsWith("/mr/") ? "मुख्यपृष्ठ" : "Home", path: "/" }, ...(parent ? [parent] : []), { name, path }];
  const provider = { "@type": "Organization", ...ORG, name: SITE_NAME, url: SITE_URL };
  const instructor = { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: absoluteUrl("/about") };

  const graph: object[] = [
    ...siteNodes,
    ...pageNodes(path, name, description, type),
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
    },
  ];
  if (list) graph.push({ "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(p) })) });
  if (course) {
    graph.push({
      "@type": "Course",
      "@id": `${url}#course`,
      name,
      description,
      url,
      ...(course.language && { inLanguage: course.language }),
      provider,
      image: { "@id": `${url}#primaryimage` },
      ...(path === "/courses/ultimate-business-bundle" && { hasPart: ["business-1.0", "sales-marketing", "business-canvas"].map((c) => ({ "@id": `${absoluteUrl(`/courses/${c}`)}#course` })) }),
      offers: { "@type": "Offer", category: "Paid", price: course.price, priceCurrency: "INR", url: course.url, seller: ORG },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", instructor, ...(course.workload && { courseWorkload: course.workload }) },
    });
  }
  if (faqs) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  graph.push(...extraNodes(path, name, description));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
