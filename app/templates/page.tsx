import type { Metadata } from "next";
import SeriesRoot from "@/components/home/SeriesRoot";
import Faq from "@/components/home/sections/Faq";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { TPCourses, TPFiles } from "@/components/templates/hub/TPMore";
import { TPBank, TPCanvas, TPMistakes } from "@/components/templates/hub/TPRead";
import { TPOrder } from "@/components/templates/hub/TPOrder";
import { TPFinder, TPHero } from "@/components/templates/hub/TPTop";
import { templates } from "@/components/templates/registry";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "Free Business Templates in Marathi: Word, Excel, PDF";
const description = "12 free business templates in Marathi and English: quotation, GST invoice, PMEGP and CMEGP project report, offer letter and more. Add your name and download.";
export const metadata: Metadata = { title, description, alternates: { canonical: absoluteUrl("/templates") }, openGraph: { title, description, url: absoluteUrl("/templates"), images: [SHARE_IMAGE] } };

const faqs = [
  { q: "Do I have to give my phone number or email?", a: "No. Open a template, fill it in and download it. The paper is made in your own browser, so there is nothing for us to send you." },
  { q: "Can I edit the templates?", a: "Yes. You can change every field on the page. After the download, the Word and Excel files are fully editable. The PDF is meant for printing and sending." },
  { q: "Are these templates in Marathi or English?", a: "The quotation, partnership deed, offer letter, salary slip, stock register, daily sales report, canvas and gram panchayat application come in both. The GST invoice and the three project reports are in English, because banks and tax offices usually work with English formats." },
  { q: "Will a bank accept the project report?", a: "The reports follow the order that banks commonly expect, but a branch can ask for its own form or for changes. Show the officer a draft first. No template can promise a loan." },
  { q: "Which template should I fill first?", a: "If you are starting, take the Business Model Canvas. If you already run a shop, take the stock register or the daily sales report and use it for one month." },
  { q: "Can I share these with my staff or my bachat gat?", a: "Yes. Share the link to the page, so that everybody gets the latest version when a rule changes." },
  { q: "Where do my details go?", a: "They stay in your browser. Your business name is remembered on this device so that you do not have to type it again. Clear the box at the top of this page to remove it." },
  { q: "Do the files open on a phone?", a: "Yes, with an app such as Google Docs, Google Sheets or Microsoft Office. For long papers, such as a project report, a computer is easier." },
];

export default function TemplatesPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path="/templates" name="Free Business Templates" description={description} faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Free business templates", itemListElement: templates.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: absoluteUrl(`/templates/${t.slug}`) })) }).replace(/</g, "\\u003c") }}
      />
      <main>
        <TPHero />
        <TPFinder />
        <TPMistakes />
        <TPBank />
        <TPOrder />
        <TPCanvas />
        <TPFiles />
        <TPCourses />
        <section aria-label="Questions about the templates" className="py-14 sm:py-20"><Faq items={faqs} kicker="Before you download" title="Questions About the Templates" intro="Privacy, languages, banks and what to fill first." /></section>
        <ClosingCta id="templates-cta-title" lead="The paper is ready." title="Now run the business." primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }} secondary={{ label: "Open the free tools", href: "/tools" }} />
      </main>
    </SeriesRoot>
  );
}
