import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site-config";

type Props = {
  path: string;
  name: string;
  description: string;
  parent?: { name: string; path: string };
  course?: { price: number; url: string; language?: string; workload?: string };
  faqs?: { q: string; a: string }[];
};

export default function PageJsonLd({ path, name, description, parent, course, faqs }: Props) {
  const url = absoluteUrl(path);
  const crumbs = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name, path }];
  const provider = { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: SITE_URL };

  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
    },
  ];
  if (course) {
    graph.push({
      "@type": "Course",
      "@id": `${url}#course`,
      name,
      description,
      url,
      ...(course.language && { inLanguage: course.language }),
      provider,
      offers: { "@type": "Offer", category: "Paid", price: course.price, priceCurrency: "INR", url: course.url },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", instructor: provider, ...(course.workload && { courseWorkload: course.workload }) },
    });
  }
  if (faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
