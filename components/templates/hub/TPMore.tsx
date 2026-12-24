"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { Check } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { courses } from "@/components/home/sections/data";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { buyUrl } from "@/components/tools/CourseRail";

/* true = good at this, "" = not for this, any other text is shown as written. */
const files: { job: string; word: true | string; excel: true | string; pdf: true | string }[] = [
  { job: "Send it on WhatsApp", word: "", excel: "", pdf: true },
  { job: "Add your logo or change a sentence", word: true, excel: "", pdf: "" },
  { job: "Let the totals work themselves out", word: "", excel: true, pdf: "" },
  { job: "Print a blank copy and write by hand", word: true, excel: "", pdf: true },
  { job: "Keep one file for the whole month", word: "", excel: true, pdf: "" },
  { job: "Open it on a phone", word: "With Google Docs", excel: "With Google Sheets", pdf: true },
  { job: "Best used for", word: "Letters and deeds", excel: "Bills, stock and salaries", pdf: "The final copy" },
];

function Mark({ v }: { v: true | string }) {
  const { t } = useLanguage();
  if (v === true) return <span className="inline-grid size-7 place-items-center rounded-full bg-crimson text-white"><Check className="size-4" strokeWidth={3} aria-hidden /><span className="sr-only">{t("Yes")}</span></span>;
  if (v === "") return <span className="text-smoke"><span aria-hidden>–</span><span className="sr-only">{t("No")}</span></span>;
  return <span className="text-sm font-medium text-bone sm:text-base">{t(v)}</span>;
}

/* 7. Choosing the file: a comparison table in the style of the courses page, and beside it Sagar with the four papers that need a professional. */
export function TPFiles() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Which file to download")} className="py-14 sm:py-20">
      <SectionHeading kicker="Before you press download" title="Word, Excel or PDF?" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Find the job in the first column and follow the line to the tick. You can always come back and take another file.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-12">
        <div>
          <div className="overflow-x-auto" role="region" aria-label={t("Word, Excel and PDF compared")} tabIndex={0}>
            <table className="w-full border-separate border-spacing-0 text-left">
              <caption className="sr-only">{t("What each file is good for")}</caption>
              <thead>
                <tr>
                  <td className="w-[40%]" />
                  {["Word", "Excel", "PDF"].map((h) => <th key={h} scope="col" className="px-1.5 pb-4 text-center font-display text-[2.2rem] font-normal leading-none tracking-wide text-bone">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {files.map((r) => (
                  <tr key={r.job} className="group">
                    <th scope="row" className="border-t border-veil/15 py-4 pr-4 text-base font-semibold leading-snug text-bone">{t(r.job)}</th>
                    {[r.word, r.excel, r.pdf].map((v, i) => <td key={i} className="border-t border-veil/15 px-1.5 py-4 text-center transition-colors group-hover:bg-veil/[0.03]"><Mark v={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-x-10 gap-y-5 border-t-2 border-bone pt-6 text-base leading-relaxed text-mist sm:grid-cols-2">
            <p><strong className="font-semibold text-bone">{t("English or Marathi?")}</strong> {t("Eight of the templates switch to Marathi with one button. Use it when the other person reads Marathi more easily. The project reports stay in English, because banks often ask for that.")}</p>
            <p><strong className="font-semibold text-bone">{t("Did they give you a form?")}</strong> {t("If the bank, the panchayat or the buyer has its own form, use theirs. Fill ours first, and copy the figures from it. You will not have to think at the counter.")}</p>
          </div>
        </div>
        <div className="relative isolate flex min-h-[34rem] items-end overflow-hidden rounded-2xl">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office, with staff at work behind him" fill sizes="(max-width: 1024px) 92vw, 36vw" className="-z-20 object-cover object-[35%_20%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-25% via-black/70 via-50% to-transparent" />
          <div className="p-6 sm:p-7">
            <h3 className="font-display text-[2.4rem] leading-[0.95] tracking-wide text-paper">{t("Four papers to show a professional")}</h3>
            <dl className="mt-4 text-base leading-relaxed">
              <div className="border-t border-white/20 py-2.5"><dt className="font-semibold text-paper">{t("A lawyer")}</dt><dd className="text-haze">{t("Partnership deed and offer letter")}</dd></div>
              <div className="border-t border-white/20 py-2.5"><dt className="font-semibold text-paper">{t("Your CA")}</dt><dd className="text-haze">{t("GST invoice and salary slip")}</dd></div>
            </dl>
            <p className="mt-3 text-base leading-relaxed text-haze">{t("Ours are samples. We checked the rules and list the sources on each page, but we do not know your case. One hour of a professional’s time costs far less than a dispute.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const lessons: Record<string, string> = {
  "business-1": "If you have downloaded five formats and finished none, you need somebody to explain what goes in each box, and why. Business 1.0 does that in Marathi, with worksheets and an Excel sheet for cash.",
  "business-canvas": "If only the canvas interests you, this short course takes the nine boxes one at a time, and you fill your own while you watch.",
};

/* 8. Two courses: each one a wide row, the poster on one side and the price with the buy button on the other. */
export function TPCourses() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Courses")} className="py-14 sm:py-20">
      <SectionHeading kicker="Our courses" title="From a form to a business" />
      <div className="gutter">
        {Object.entries(lessons).map(([id, text], i) => {
          const c = courses.find((x) => x.id === id)!;
          return (
            <article key={id} className="grid gap-6 border-t border-veil/15 py-9 lg:grid-cols-2 lg:items-center lg:gap-14">
              <Link href={c.href} aria-label={`${t(c.title)}: ${t("read more")}`} className={`relative block aspect-[16/8] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}><CourseArt course={c} sizes="(max-width: 1024px) 92vw, 46vw" /></Link>
              <div>
                <h3 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-none tracking-wide text-bone">{t(c.title)}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-mist">{t(text)}</p>
                <p className="mt-4 text-lg font-semibold text-bone">{c.price} {c.mrp && <s className="ml-1 text-sm font-normal text-mist">{c.mrp}</s>}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href={buyUrl[id]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Buy now for {price}").replace("{price}", c.price)}</a>
                  <Link href={c.href} className="inline-flex min-h-11 items-center text-base font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("What is in the course")}</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
