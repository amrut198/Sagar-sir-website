import type { Metadata } from "next";
import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import TemplateBody, { type TemplateText } from "./TemplateBody";
import TemplateMarathi from "./TemplateMarathi";
import { templateBySlug } from "./registry";

export function templateMetadata(slug: string, title: string, description: string): Metadata {
  const url = absoluteUrl(`/templates/${templateBySlug(slug).slug}`);
  return { title, description, alternates: alternatesFor(`/templates/${slug}`), openGraph: { title, description, url, ...OPEN_GRAPH } };
}

export default function TemplatePage({ slug, description, ...text }: TemplateText & { slug: string; description: string }) {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path={`/templates/${slug}`} name={text.title} description={description} parent={{ name: "Free templates", path: "/templates" }} faqs={text.faqs} />
      <TemplateMarathi slug={slug}>
        <TemplateBody slug={slug} {...text} />
      </TemplateMarathi>
    </SeriesRoot>
  );
}
