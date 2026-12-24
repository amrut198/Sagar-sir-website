import type { ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import Faq from "@/components/home/sections/Faq";
import ClosingCta, { type ClosingCtaProps } from "@/components/shared/ClosingCta";
import CourseRail from "./CourseRail";
import Prose from "./Prose";
import RelatedTools from "./RelatedTools";
import { toolBySlug, toolPath, type Lang } from "./registry";
import "./tools.css";

/** Everything a visitor reads on a calculator page, in one language. */
export type ToolText = {
  title: string;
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
};

const text = {
  en: { home: "Home", tools: "Free tools", privacy: "Free, no sign-up. Your numbers stay on this device.", sources: "Sources", checked: "Last checked on", more: "Other tools you may need", faqKicker: "Before you use it", faq: "Common Questions" },
  mr: { home: "मुख्यपृष्ठ", tools: "मोफत टूल्स", privacy: "मोफत, नोंदणी नको. तुमचे आकडे याच फोनवर राहतात.", sources: "माहितीचे स्रोत", checked: "शेवटची तपासणी:", more: "उपयोगी पडतील अशी इतर टूल्स", faqKicker: "वापरण्यापूर्वी", faq: "नेहमीचे प्रश्न" },
};

/* Drawn on the server for English and for /mr pages, and in the browser when a visitor switches to Marathi. */
export default function ToolBody({ slug, title, intro, calculator, children, faqs, faqIntro, sources, checked, cta, lang = "en" }: ToolText & { slug: string; lang?: Lang }) {
  const tool = toolBySlug(slug);
  const w = text[lang];
  return (
    <main lang={lang === "mr" ? "mr" : undefined}>
      <div className="gutter mx-auto max-w-[90rem] pt-28 lg:pt-32">
        <nav aria-label={lang === "mr" ? "पानाचा मार्ग" : "Breadcrumb"} className="text-sm text-mist"><Link href="/" className="inline-block py-1 hover:text-bone">{w.home}</Link> / <Link href="/tools" className="inline-block py-1 hover:text-bone">{w.tools}</Link></nav>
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
                <RelatedTools slugs={tool.related} />
              </section>
            </div>
          </div>
          <aside className="mt-14 lg:mt-0"><div className="lg:sticky lg:top-24"><CourseRail ids={tool.courses} /></div></aside>
        </div>
      </div>
      <section aria-label={w.faq} className="py-14 sm:py-20"><Faq items={faqs} kicker={w.faqKicker} title={w.faq} intro={faqIntro} /></section>
      <ClosingCta id={`${slug}-cta-title`} {...cta} />
    </main>  );
}
