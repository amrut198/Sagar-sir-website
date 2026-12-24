"use client";

import { useLanguage } from "@/app/i18n";
import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { findPrivate, hidePrivate, kinds } from "@/lib/ai/privacy";

const sample = "Write a polite reminder to Mr. Deshpande (98220 12345). He bought a cupboard on 3 December and still has to pay ₹8,500. He can pay on our UPI raj.furniture@okbank or to A/c no. 012345678901.";
const never = ["Customer phone numbers, addresses, and full names with what they bought", "Aadhaar, PAN, bank accounts, UPI IDs and card details", "Passwords, OTPs and login links", "Salary slips and personal papers of your staff", "A client’s contract or private prices"];

/* 4. The check: a message on the left, the same message with its private parts marked on the right, and a clean copy to take away. */
export default function PrivacyCheck() {
  const { t } = useLanguage();
  const [typed, setText] = useState<string | null>(null);
  const text = typed ?? t(sample);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const found = useMemo(() => findPrivate(text), [text]);
  const marked: ReactNode[] = [];
  let at = 0;
  found.forEach((f) => {
    marked.push(text.slice(at, f.start), <mark key={f.start} className="rounded bg-crimson px-1 font-semibold text-white">{f.text}</mark>);
    at = f.end;
  });
  marked.push(text.slice(at));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hidePrivate(text, found, t));
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 1800);
  };

  return (
    <section aria-label={t("Check a message for private details")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The rule most reels skip" title="Check Before You Paste" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("AI tools may store what you type, and some use it to improve their systems. Treat every chat as if a stranger could read it one day.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-14">
        <div className="overflow-hidden rounded-2xl border border-veil/15 bg-ink-2">
          <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-2">
            <div className="p-5 sm:p-7">
              <label htmlFor="ai-check" className="block text-lg font-semibold text-bone">{t("Your message")}</label>
              <textarea id="ai-check" value={text} maxLength={5000} rows={9} onChange={(e) => setText(e.target.value)} placeholder={t("Paste a message here")} className="mt-3 w-full rounded-lg border border-veil/25 bg-ink px-3.5 py-3 text-base leading-relaxed text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
              <button type="button" onClick={() => setText(text ? "" : null)} className="mt-2 min-h-11 text-sm font-semibold text-bone hover:text-crimson-2">{t(text ? "Clear the box" : "Show the sample")}</button>
            </div>
            <div className="border-t border-veil/15 p-5 sm:p-7 md:border-l md:border-t-0">
              <h3 className="text-lg font-semibold text-bone" role="status">{t(!text.trim() ? "Nothing to check yet" : !found.length ? "No numbers or IDs found" : found.length === 1 ? "{n} private detail found" : "{n} private details found").replace("{n}", String(found.length))}</h3>
              {text.trim() && (
                <>
                  <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-bone [overflow-wrap:anywhere]">{marked}</p>
                  {found.length > 0 && <ul className="mt-4 border-t border-veil/15 text-base text-mist">{found.map((f) => <li key={f.start} className="border-b border-veil/15 py-2">{t(kinds[f.kind].label)}</li>)}</ul>}
                  <p className="mt-4 text-base leading-relaxed text-bone">{t("Now look for names and addresses yourself. This check cannot recognise them. Write “Customer A, Kothrud” in their place.")}</p>
                  {found.length > 0 && <button type="button" onClick={copy} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep">{state === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}<span aria-live="polite">{t({ idle: "Copy without these details", copied: "Copied", failed: "Could not copy" }[state])}</span></button>}
                </>
              )}
            </div>
          </div>
          <p className="border-t border-veil/15 px-5 py-4 text-sm text-mist sm:px-7">{t("The check runs in your browser. Your message is not sent to us or to any AI tool.")}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-bone">{t("Never put these into an AI tool")}</h3>
          <ul className="mt-3 border-t border-veil/15">{never.map((n) => <li key={n} className="border-b border-veil/15 py-3 text-base leading-relaxed text-mist">{t(n)}</li>)}</ul>
          <p className="mt-5 text-base leading-relaxed text-mist">{t("There is a law behind this too. India’s data protection rules were announced in November 2025, and")} <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014" target="_blank" rel="noopener noreferrer" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("organisations got 18 months")}</a> {t("to follow them. That period ends in the middle of May 2027. If you keep health or money records of other people, ask a professional what it means for you.")}</p>
        </div>
      </div>
    </section>
  );
}
