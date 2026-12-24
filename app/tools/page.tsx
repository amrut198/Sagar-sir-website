import type { Metadata } from "next";
import SeriesRoot from "@/components/home/SeriesRoot";
import Faq from "@/components/home/sections/Faq";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import CourseRail from "@/components/tools/CourseRail";
import T from "@/components/tools/T";
import ToolFinder from "@/components/tools/ToolFinder";
import ToolsArticle from "@/components/tools/hub/ToolsArticle";
import ToolsArticleMarathi from "@/components/tools/hub/ToolsArticleMarathi";
import { tools } from "@/components/tools/registry";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import "@/components/tools/tools.css";

const title = "Free Business Calculators for Indian Small Business";
const description = "Free business calculators for late payments, CMEGP and PMEGP subsidy, shop profit, FSSAI fees and Marathi business names. No sign-up, made for phones.";
export const metadata: Metadata = { title, description, alternates: alternatesFor("/tools"), openGraph: { title, description, url: absoluteUrl("/tools"), ...OPEN_GRAPH } };

const faqs = [
  { q: "Do I need to sign up to use the calculators?", a: "No. Open a tool, type your numbers and read the answer. There is no login and no email form." },
  { q: "Is my data saved?", a: "The numbers you type into a calculator stay in your browser. They are not sent to us, and they disappear when you close the page. If you press the WhatsApp button, you choose who gets the result." },
  { q: "Are the subsidy and tax figures official?", a: "We took them from official documents wherever we could, and each page lists its sources and the date of the last check. The final amount is always decided by the bank, the department or the council." },
  { q: "I do not have exact numbers. Can I still use them?", a: "Yes. Start with careful guesses and write down that they are guesses. Keep a simple record for one month and run the tool again. Trust the second result more." },
  { q: "Do the calculators work on a mobile phone?", a: "Yes. The boxes and buttons are made for a phone screen, and you can send the result on WhatsApp." },
  { q: "Can I show the result to my CA or bank?", a: "Yes, as a starting point for the talk. Take your bills and bank statement too, because they will ask where the numbers came from." },
  { q: "Are the tools available in Marathi?", a: "Yes. Choose Marathi with the language button at the top of the page. Every tool, its explanation and its questions then change to Marathi." },
  { q: "I found a wrong number. What should I do?", a: "Write to us from the contact page with the name of the tool and the numbers you entered. We will check it against the source and correct it." },
];

export default function ToolsPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/tools" name="Free Business Calculators" description={description} faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Free business calculators", itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: absoluteUrl(`/tools/${t.slug}`) })) }).replace(/</g, "\\u003c") }}
      />
      <main>
        <div className="gutter mx-auto max-w-[90rem] pt-28 lg:pt-32">
          <header>
            <h1 className="flex items-center gap-3 text-sm font-semibold text-crimson-2"><span aria-hidden className="h-px w-8 bg-crimson-2" /> <T>Free business calculators</T></h1>
            <p className="hero-line mt-4 max-w-6xl font-display text-[clamp(3.4rem,8.8vw,8rem)] uppercase leading-[0.84] tracking-wide text-bone"><T>Know your numbers</T> <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2"><T>before</T></span> <T>you decide</T></p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><T>These free business calculators answer the money questions that small owners ask us most. How much interest does the buyer owe me? What will the bank and the government each pay? After rent and salaries, what is really left in my shop? Use figures from your bill book, because hopeful figures give hopeful answers.</T></p>
          </header>

          <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_21rem] xl:gap-14">
            <div className="min-w-0">
              <ToolFinder />
              <div className="mt-16 max-w-[52rem]">
                <ToolsArticleMarathi>
                  <ToolsArticle />
                </ToolsArticleMarathi>
              </div>
            </div>
            <aside className="mt-14 lg:mt-0"><div className="lg:sticky lg:top-24"><CourseRail ids={["business-1", "ultimate-bundle", "sales-marketing", "business-canvas"]} /></div></aside>
          </div>
        </div>
        <section className="py-14 sm:py-20"><Faq items={faqs} kicker="Before you use them" title="Questions About the Tools" intro="Privacy, accuracy and what to do when you are not sure about a number." /></section>
        <ClosingCta id="tools-cta-title" lead="You know the numbers now." title="Learn what to change." primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }} secondary={{ label: "Compare all courses", href: "/courses" }} />
      </main>
    </SeriesRoot>
  );
}
