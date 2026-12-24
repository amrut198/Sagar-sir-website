import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import SeriesRoot from "@/components/home/SeriesRoot";
import Faq from "@/components/home/sections/Faq";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta, { type ClosingCtaProps } from "@/components/shared/ClosingCta";
import CourseRail from "@/components/tools/CourseRail";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Article from "./Article";
import RelatedPapers from "./RelatedPapers";
import { templateBySlug } from "./registry";

export function templateMetadata(slug: string, title: string, description: string): Metadata {
  const url = absoluteUrl(`/templates/${templateBySlug(slug).slug}`);
  return { title, description, alternates: alternatesFor(`/templates/${slug}`), openGraph: { title, description, url, ...OPEN_GRAPH } };
}

type Props = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  /** The client component with the form and the paper. */
  app: ReactNode;
  children: ReactNode;
  faqs: { q: string; a: string }[];
  faqIntro: string;
  /** Laws and official pages behind the format, when it has any. */
  sources?: { label: string; href: string }[];
  checked: string;
  cta: Pick<ClosingCtaProps, "lead" | "title" | "primary" | "secondary">;
};

export default function TemplatePage({ slug, title, description, intro, app, children, faqs, faqIntro, sources, checked, cta }: Props) {
  const info = templateBySlug(slug);
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path={`/templates/${slug}`} name={title} description={description} parent={{ name: "Free templates", path: "/templates" }} faqs={faqs} />
      <main>
        <header className="relative isolate overflow-hidden bg-[#0b0a0d]">
          <div className={`absolute inset-0 -z-20 ${info.photo.beside ? "max-lg:hidden lg:left-[48%]" : ""}`}><Image src={info.photo.src} alt={info.photo.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: info.photo.at }} />{info.photo.beside && <span aria-hidden className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#0b0a0d] to-transparent lg:block" />}</div>
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/60 to-black/70 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/65 lg:to-black/20" style={info.photo.beside ? { opacity: 0.5 } : undefined} />
          <div className="gutter mx-auto max-w-[96rem] pb-28 pt-28 lg:pb-40 lg:pt-36">
            <nav aria-label="Breadcrumb" className="text-sm text-haze"><Link href="/" className="inline-block py-1 hover:text-paper">Home</Link> / <Link href="/templates" className="inline-block py-1 hover:text-paper">Free templates</Link></nav>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6rem)] leading-[0.88] tracking-wide text-paper">{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/90">{intro}</p>
            <p className="mt-5 text-base font-semibold text-paper">{info.formats.join(", ")}<span aria-hidden className="mx-3 text-[#ff3d5a]">/</span>{info.marathi ? "English and Marathi" : "English"}<span aria-hidden className="mx-3 text-[#ff3d5a]">/</span>Free, no sign-up</p>
          </div>
        </header>

        <div className="gutter relative mx-auto -mt-16 max-w-[96rem] lg:-mt-24">
          {app}
          <p className="mt-3 text-sm text-mist">What you type stays in your browser.</p>
        </div>

        <div className="gutter mx-auto mt-14 max-w-[96rem] lg:mt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <Article>{children}</Article>
            <details className="border-y border-veil/15 py-4">
              <summary className="min-h-11 cursor-pointer py-2 text-lg font-semibold text-bone">{sources ? "Sources, last checked on" : "Last checked on"} {checked}</summary>
              {sources ? <ul className="mt-2 space-y-2 pb-2 text-base">{sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{s.label}</a></li>)}</ul> : <p className="pb-2 text-base text-mist">This format does not depend on a law or a government rate.</p>}
            </details>
          </div>
          <aside className="mt-14 lg:mt-0"><div className="lg:sticky lg:top-24"><CourseRail ids={info.courses} /></div></aside>
        </div>

        <section aria-label="Other templates" className="pt-20">
          <SectionHeading kicker="Used together" title="Papers that go with it" />
          <div className="gutter"><RelatedPapers slugs={info.related} /></div>
        </section>
        <section aria-label="Common questions" className="py-14 sm:py-20"><Faq items={faqs} kicker="Before you use it" title="Common Questions" intro={faqIntro} /></section>
        <ClosingCta id={`${slug}-cta-title`} {...cta} />
      </main>
    </SeriesRoot>
  );
}
