"use client";

import Link from "@/components/shared/SiteLink";
import { useLanguage } from "@/app/i18n";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { courses } from "@/components/home/sections/data";
import { ubEnrolUrl } from "@/components/course-page/bundle";
import { business1 } from "@/components/course-page/business-1";
import { bcEnrolUrl } from "@/components/course-page/business-canvas";
import { lgEnrolUrl } from "@/components/course-page/linkedin-growth";
import { smEnrolUrl } from "@/components/course-page/sales-marketing";

export const buyUrl: Record<string, string> = { "business-1": business1.enrolUrl, "sales-marketing": smEnrolUrl, "business-canvas": bcEnrolUrl, "linkedin-growth": lgEnrolUrl, "ultimate-bundle": ubEnrolUrl };

const mr = { title: "मराठीतील कोर्स", all: "सर्व कोर्स पहा", buy: (price: string) => `${price} मध्ये खरेदी करा`, row: "खरेदी करा" };
const en = { title: "Our courses", all: "Compare all courses", buy: (price: string) => `Buy now for ${price}`, row: "Buy now" };

/** The course that fits the page is shown large, the others as rows. Buttons and rows open the buy page. */
export default function CourseRail({ ids }: { ids: string[] }) {
  const { lang, t } = useLanguage();
  const [first, ...others] = ids.map((id) => courses.find((c) => c.id === id)!);
  const w = lang === "mr" ? mr : en;
  return (
    <section aria-labelledby="tool-courses">
      <h2 id="tool-courses" className="font-display text-[2.2rem] leading-none tracking-wide text-bone">{w.title}</h2>
      <div className="mt-4 overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10">
        <Link href={first.href} className="group block">
        <span className="relative block aspect-[16/11] overflow-hidden"><CourseArt course={first} sizes="(max-width: 1024px) 92vw, 22rem" className="transition-transform duration-700 group-hover:scale-[1.04]" /></span>
        <span className="block px-5 pt-5">
          {first.badge && <span className="block text-sm font-semibold text-[#ff3d5a]">{t(first.badge)}</span>}
          <span className="mt-1 block font-display text-[2rem] leading-none tracking-wide text-paper">{t(first.title)}</span>
          <span className="mt-2 block text-base leading-relaxed text-haze">{t(first.logline)}</span>
          <span className="mt-4 flex items-baseline gap-2.5"><span className="text-lg font-semibold text-paper">{first.price}</span>{first.mrp && <s className="text-sm text-haze">{first.mrp}</s>}</span>
        </span>
        </Link>
        <div className="p-5 pt-4"><a href={buyUrl[first.id]} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-full bg-crimson px-5 text-sm font-bold text-white transition hover:bg-blaze-deep">{w.buy(first.price)}</a></div>
      </div>
      <ul className="mt-2">
        {others.map((c) => (
          <li key={c.id} className="border-b border-veil/15">
            <a href={buyUrl[c.id]} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
              <span className="relative block h-16 w-20 shrink-0 overflow-hidden rounded-lg"><CourseArt course={c} sizes="80px" /></span>
              <span className="min-w-0"><span className="block text-base font-semibold leading-snug text-bone group-hover:text-crimson-2">{t(c.title)}</span><span className="mt-0.5 block text-sm text-mist">{c.price}{c.mrp && <> <s>{c.mrp}</s></>}</span><span className="mt-0.5 block text-sm font-semibold text-crimson-2">{w.row}</span></span>
            </a>
          </li>
        ))}
      </ul>
      <Link href="/courses" className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{w.all}</Link>
    </section>
  );
}
