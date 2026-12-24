"use client";

import { useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { courses } from "@/components/home/sections/data";
import {
  EASE,
  SectionHeading,
  useReducedMotionPref,
} from "@/components/home/sections/sectionFx";

const cols = [
  "business-1",
  "sales-marketing",
  "business-canvas",
  "linkedin-growth",
  "ultimate-bundle",
].map((id) => courses.find((c) => c.id === id)!);
const BUNDLE = cols.length - 1;

/* true = included, "" = not included, "?" = not yet confirmed, any other text is shown as written. */
type Cell = true | "" | "?" | string;

const rows: { label: string; cells: Cell[] }[] = [
  {
    label: "Best for",
    cells: [
      "Starting or structuring",
      "Getting customers",
      "Testing an idea",
      "B2B leads",
      "Idea to ₹2 Cr",
    ],
  },
  { label: "Business basics and cash flow", cells: [true, "", "", "", true] },
  {
    label: "Selling and marketing",
    cells: ["Intro", true, "", "B2B only", true],
  },
  { label: "One-page business model", cells: ["Module", "", true, "", true] },
  { label: "Worksheets", cells: [true, "?", "?", "?", true] },
  { label: "Taught in Marathi", cells: [true, true, true, "?", true] },
  { label: "Printed worksheet book", cells: ["₹99", "₹199", "", "", "₹249"] },
];

function Value({ v }: { v: Cell }) {
  const { t } = useLanguage();
  if (v === true)
    return (
      <span className="inline-grid size-7 place-items-center rounded-full bg-crimson text-white">
        <Check className="size-4" strokeWidth={3} aria-hidden />
        <span className="sr-only">{t("Included")}</span>
      </span>
    );
  if (v === "")
    return (
      <span className="text-smoke">
        <span aria-hidden>–</span>
        <span className="sr-only">{t("Not included")}</span>
      </span>
    );
  if (v === "?")
    return <span className="text-xs text-smoke">{t("See course page")}</span>;
  return <span className="text-sm font-medium text-bone">{t(v)}</span>;
}

/* Wraps a cell's content so the table builds itself: ticks pop, everything else fades up. */
function Pop({
  on,
  delay,
  pop = false,
  reduced,
  children,
}: {
  on: boolean;
  delay: number;
  pop?: boolean;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const hidden = reduced
    ? { opacity: 1 }
    : pop
      ? { opacity: 0, scale: 0 }
      : { opacity: 0, y: 10 };
  return (
    <motion.span
      className="inline-block"
      initial={hidden}
      animate={on ? { opacity: 1, scale: 1, y: 0 } : hidden}
      transition={{
        duration: pop ? 0.4 : 0.5,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.span>
  );
}

export default function CompareTable() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section aria-label={t("Compare the courses")} className="pt-16">
      <SectionHeading kicker="Side by side" title="Compare at a Glance" />

      <div className="gutter">
        <div
          ref={ref}
          className="rail -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-2"
          role="region"
          aria-label={t("Course comparison table")}
          tabIndex={0}
        >
          <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">
              {t("What each course covers, with prices")}
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-10 w-36 bg-ink sm:w-[24%] before:absolute before:inset-y-0 before:right-full before:w-[var(--gutter)] before:bg-ink before:content-[''] pb-4 pr-4 align-bottom text-[11px] font-bold uppercase tracking-[0.22em] text-smoke"
                >
                  {t("Course")}
                </th>
                {cols.map((c, i) => (
                  <th
                    key={c.id}
                    scope="col"
                    className={`px-3 pb-4 pt-4 text-center align-bottom ${i === BUNDLE ? "rounded-t-2xl bg-crimson-2/[0.07] ring-1 ring-inset ring-crimson-2/30" : ""}`}
                  >
                    <Pop on={on} delay={i * 0.08} reduced={reduced}>
                      {i === BUNDLE && (
                        <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">
                          {t("Best value")}
                        </span>
                      )}
                      <span className="block font-display text-[1.6rem] leading-[0.95] tracking-wide text-bone">
                        {t(c.title)}
                      </span>
                      <span className="mt-2 flex items-baseline justify-center gap-1.5">
                        <span className="text-lg font-bold text-bone">
                          {c.price}
                        </span>
                        {c.mrp && (
                          <s className="text-xs font-normal text-smoke">
                            {c.mrp}
                          </s>
                        )}
                      </span>
                    </Pop>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r.label} className="group">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-t border-veil/10 bg-ink before:absolute before:inset-y-0 before:right-full before:w-[var(--gutter)] before:bg-ink before:content-[''] py-4 pr-4 text-sm font-semibold text-bone"
                  >
                    <Pop on={on} delay={0.3 + ri * 0.1} reduced={reduced}>
                      {t(r.label)}
                    </Pop>
                  </th>
                  {r.cells.map((v, i) => (
                    <td
                      key={cols[i].id}
                      className={`border-t border-veil/10 px-3 py-4 text-center transition-colors group-hover:bg-veil/[0.03] ${i === BUNDLE ? "bg-crimson-2/[0.07]" : ""}`}
                    >
                      <Pop
                        on={on}
                        delay={0.4 + ri * 0.1 + i * 0.05}
                        pop={v === true}
                        reduced={reduced}
                      >
                        <Value v={v} />
                      </Pop>
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-ink py-4 pr-4 before:absolute before:inset-y-0 before:right-full before:w-[var(--gutter)] before:bg-ink before:content-['']"
                >
                  <span className="sr-only">{t("Open a course")}</span>
                </th>
                {cols.map((c, i) => (
                  <td
                    key={c.id}
                    className={`px-3 py-4 text-center ${i === BUNDLE ? "rounded-b-2xl bg-crimson-2/[0.07]" : ""}`}
                  >
                    <Pop on={on} delay={1.1 + i * 0.06} reduced={reduced}>
                      <Link
                        href={c.href}
                        className={`inline-flex min-h-10 items-center rounded-full px-4 text-xs font-bold tracking-[0.12em] transition ${
                          i === BUNDLE
                            ? "bg-crimson text-white hover:bg-blaze-deep"
                            : "border border-veil/25 text-bone hover:border-bone"
                        }`}
                      >
                        {t("VIEW")}<span className="sr-only"> {t(c.title)}</span>
                      </Link>
                    </Pop>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-smoke sm:hidden">
          {t("Swipe the table sideways to see every course.")}
        </p>

        <p className="mt-8 max-w-3xl border-t border-veil/10 pt-5 text-sm leading-relaxed text-mist">
          <span className="font-semibold text-bone">{t("A note on prices.")}</span>{" "}
          {t("Each course shows two prices: the offer price you actually pay, and a higher list price shown struck through. The offer price is what you pay at checkout on course.sagarbabar.com. Prices on this page were checked in December 2026 and may change; the checkout page always shows the current price before you pay.")}
        </p>
      </div>
    </section>
  );
}
