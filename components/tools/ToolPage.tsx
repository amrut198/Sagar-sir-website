import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import SeriesRoot from "@/components/home/SeriesRoot";
import Faq from "@/components/home/sections/Faq";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta, { type ClosingCtaProps } from "@/components/shared/ClosingCta";
import { SHARE_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site-config";
import CourseRail from "./CourseRail";
import LanguageSync from "./LanguageSync";
import Prose from "./Prose";
import { toolBySlug } from "./registry";
import "./tools.css";

type Lang = "en" | "mr";
export const toolPath = (slug: string, lang: Lang = "en") => (lang === "mr" ? `/mr/tools/${slug}` : `/tools/${slug}`);

export function toolMetadata(slug: string, title: string, description: string, lang: Lang = "en"): Metadata {
  const url = absoluteUrl(toolPath(slug, lang));
  const both = toolBySlug(slug).mr && { "en-IN": absoluteUrl(toolPath(slug)), "mr-IN": absoluteUrl(toolPath(slug, "mr")), "x-default": absoluteUrl(toolPath(slug)) };
  return { title, description, alternates: { canonical: url, ...(both && { languages: both }) }, openGraph: { title, description, url, images: [SHARE_IMAGE] } };
}

type Props = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  calculator: ReactNode;
  /** The article under the calculator. */
  children: ReactNode;
  faqs: { q: string; a: string }[];
  faqIntro: string;
  sources: { label: string; href: string }[];
  /** The date on which the rules and prices were last checked. */
  checked: string;
  cta: Pick<ClosingCtaProps, "lead" | "title" | "primary" | "secondary">;
  lang?: Lang;
};

const text = {
  en: { home: "Home", tools: "Free tools", privacy: "Free, no sign-up. Your numbers stay on this device.", sources: "Sources", checked: "Last checked on", more: "Other tools you may need", faqKicker: "Before you use it", faq: "Common Questions" },
  mr: { home: "मुख्यपृष्ठ", tools: "मोफत टूल्स", privacy: "मोफत, नोंदणी नको. तुमचे आकडे याच फोनवर राहतात.", sources: "माहितीचे स्रोत", checked: "शेवटची तपासणी:", more: "उपयोगी पडतील अशी इतर टूल्स", faqKicker: "वापरण्यापूर्वी", faq: "नेहमीचे प्रश्न" },
};

export default function ToolPage({ slug, title, description, intro, calculator, children, faqs, faqIntro, sources, checked, cta, lang = "en" }: Props) {
  const tool = toolBySlug(slug);
  const path = toolPath(slug, lang);
  const w = text[lang];
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(path)}#tool`,
    name: title,
    description,
    url: absoluteUrl(path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: lang === "mr" ? "mr-IN" : "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
    publisher: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: SITE_URL },
  };

  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path={path} name={title} description={description} parent={{ name: w.tools, path: "/tools" }} faqs={faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, "\\u003c") }} />
      {tool.mr && <LanguageSync page={lang} other={toolPath(slug, lang === "mr" ? "en" : "mr")} />}
      <main lang={lang === "mr" ? "mr" : undefined}>
        <div className="gutter mx-auto max-w-[90rem] pt-28 lg:pt-32">
          <nav aria-label="Breadcrumb" className="text-sm text-mist"><Link href="/" className="hover:text-bone">{w.home}</Link> / <Link href="/tools" className="hover:text-bone">{w.tools}</Link></nav>
          <h1 className="tool-title mt-5 max-w-4xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.92] tracking-wide text-bone">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">{intro}</p>
          <p className="mt-2 text-sm text-mist">
            {w.privacy}
            {tool.mr && <> <Link href={toolPath(slug, lang === "mr" ? "en" : "mr")} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4">{lang === "mr" ? "Use it in English" : "Use it in Marathi"}</Link></>}
          </p>

          <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_21rem] xl:gap-14">
            <div className="min-w-0">
              {calculator}
              <div className="mt-14 max-w-[52rem]">
                <Prose>
                  {children}
                  <h2>{w.sources}</h2>
                  <ul>{sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
                  <p>{w.checked} {checked}.</p>
                </Prose>
                <section aria-labelledby="more-tools" className="mt-14">
                  <h2 id="more-tools" className="text-lg font-semibold text-bone">{w.more}</h2>
                  <ul className="mt-3 border-t border-veil/15">
                    {tool.related.map((s) => {
                      const r = toolBySlug(s);
                      const inMarathi = lang === "mr" && r.mr;
                      return <li key={s} className="border-b border-veil/15"><Link href={toolPath(s, inMarathi ? "mr" : "en")} className="group block py-4"><span className="block text-base font-semibold text-bone group-hover:text-crimson-2">{inMarathi ? inMarathi.name : r.name}</span><span className="mt-0.5 block text-base text-mist">{inMarathi ? inMarathi.short : r.short}</span></Link></li>;
                    })}
                  </ul>
                </section>
              </div>
            </div>
            <aside className="mt-14 lg:mt-0"><div className="lg:sticky lg:top-24"><CourseRail ids={tool.courses} lang={lang} /></div></aside>
          </div>
        </div>
        <section aria-label={w.faq} className="py-14 sm:py-20"><Faq items={faqs} kicker={w.faqKicker} title={w.faq} intro={faqIntro} /></section>
        <ClosingCta id={`${slug}-cta-title`} {...cta} />
      </main>
    </SeriesRoot>
  );
}
