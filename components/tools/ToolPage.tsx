import type { Metadata } from "next";
import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { OPEN_GRAPH, SITE_NAME, SITE_URL, absoluteUrl, alternatesFor } from "@/lib/site-config";
import LanguageSync from "./LanguageSync";
import ToolBody, { type ToolText } from "./ToolBody";
import ToolMarathi from "./ToolMarathi";
import { toolBySlug, toolPath, type Lang } from "./registry";

export function toolMetadata(slug: string, title: string, description: string, lang: Lang = "en"): Metadata {
  const url = absoluteUrl(toolPath(slug, lang));
  return { title, description, alternates: alternatesFor(toolPath(slug, lang), toolBySlug(slug).mr && toolPath(slug, "mr"), toolPath(slug)), openGraph: { title, description, url, ...OPEN_GRAPH, ...(lang === "mr" && { locale: "mr_IN" }) } };
}

export default function ToolPage({ slug, description, lang = "en", ...text }: ToolText & { slug: string; description: string; lang?: Lang }) {
  const tool = toolBySlug(slug);
  const path = toolPath(slug, lang);
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(path)}#tool`,
    name: text.title,
    description,
    url: absoluteUrl(path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: lang === "mr" ? "mr-IN" : "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  };

  const body = <ToolBody slug={slug} lang={lang} {...text} />;
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path={path} name={text.title} description={description} parent={{ name: lang === "mr" ? "मोफत टूल्स" : "Free tools", path: "/tools" }} faqs={text.faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, "\\u003c") }} />
      {tool.mr ? <><LanguageSync page={lang} other={toolPath(slug, lang === "mr" ? "en" : "mr")} />{body}</> : <ToolMarathi slug={slug}>{body}</ToolMarathi>}
    </SeriesRoot>
  );
}
