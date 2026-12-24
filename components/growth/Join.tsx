"use client";

import { useLanguage } from "@/app/i18n";
import { useEffect, useState, type FormEvent } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { hero, inviteLink, joinAnchor, leadEndpoint } from "./data";

const btn = "group inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson font-bold text-white transition hover:bg-[#c41024]";

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function JoinButton({ label = "Join free on WhatsApp", className = "" }: { label?: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <a href={joinAnchor} className={`${btn} min-h-12 px-6 text-sm ${className}`}>
      <WhatsAppIcon className="size-5" /> {t(label)}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

type Key = "name" | "email" | "phone" | "consent";
type Errors = Partial<Record<Key, string>>;

function validate(name: string, email: string, phone: string, consent: boolean): Errors {
  const e: Errors = {};
  if (!name.trim()) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Please enter a valid email address.";
  if (!/^\d{10}$/.test(phone)) e.phone = "Please enter a 10-digit mobile number.";
  if (!consent) e.consent = "Please tick the box to continue.";
  return e;
}

/* Autofill and paste often include the country code or a leading zero. */
function localNumber(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d.slice(0, 10);
}

export function JoinForm() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const clear = (k: Key) => setErrors((e) => ({ ...e, [k]: undefined }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(name, email, phone, consent);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`join-${first}`)?.focus();
      return;
    }
    setState("sending");
    const fullName = name.trim();
    const mail = email.trim();
    const mobileNumber = `+91${phone}`;
    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    try {
      await fetch(leadEndpoint, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({ fullName, email: mail, mobileNumber, timestamp, data: [fullName, mail, mobileNumber, timestamp] }),
      });
      setState("done");
    } catch {
      setState("error");
    }
  };

  const field = "w-full rounded-xl bg-white/[0.07] px-4 py-3 text-base text-paper outline-none ring-1 transition placeholder:text-haze focus:ring-2 focus:ring-paper";
  const ring = (k: Key) => (errors[k] ? "ring-[#ff3d5a]" : "ring-white/15");
  const aria = (k: Key) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `join-${k}-err` : undefined });
  const error = (k: Key) =>
    errors[k] && (
      <p id={`join-${k}-err`} className="mt-1.5 text-xs font-medium text-[#ff8496]">
        {t(errors[k])}
      </p>
    );

  return (
    <div id="join" className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-[#0f0b0d] ring-1 ring-white/15">
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#6e0d1d] to-transparent" />
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <motion.div key="done" role="status" className="relative px-6 py-12 text-center sm:px-7" initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-crimson text-white">
              <Check className="size-8" strokeWidth={2.5} aria-hidden />
            </span>
            <p className="mt-6 font-display text-5xl leading-[0.92] tracking-wide text-paper">{t("One last tap, {name}").replace("{name}", () => name.trim().split(" ")[0])}</p>
            <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-haze">{t("Open the invite in WhatsApp and press Join to enter the community.")}</p>
            <a href={inviteLink} target="_blank" rel="noopener noreferrer" className={`${btn} mt-7 min-h-14 w-full px-6 text-base`}>
              <WhatsAppIcon className="size-6" /> {t("Open WhatsApp")}
            </a>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={submit} className="relative p-6 sm:p-7" exit={{ opacity: 0 }}>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#ff8496]">
              <WhatsAppIcon className="size-4" /> {t("Growth Community")}
            </p>
            <p className="mt-2 font-display text-[2.4rem] leading-[0.95] tracking-wide text-paper">{t("Join free in 30 seconds")}</p>
            <div className="mt-5 space-y-3">
              <div>
                <label htmlFor="join-name" className="sr-only">
                  {t("Full name")}
                </label>
                <input id="join-name" autoComplete="name" placeholder={t("Full name")} value={name} onChange={(e) => (setName(e.target.value), clear("name"))} {...aria("name")} className={`${field} ${ring("name")}`} />
                {error("name")}
              </div>
              <div>
                <label htmlFor="join-email" className="sr-only">
                  {t("Email address")}
                </label>
                <input id="join-email" type="email" autoComplete="email" placeholder={t("Email address")} value={email} onChange={(e) => (setEmail(e.target.value), clear("email"))} {...aria("email")} className={`${field} ${ring("email")}`} />
                {error("email")}
              </div>
              <div>
                <label htmlFor="join-phone" className="sr-only">
                  {t("WhatsApp number")}
                </label>
                <div className={`flex overflow-hidden rounded-xl bg-white/[0.07] ring-1 transition focus-within:ring-2 focus-within:ring-paper ${ring("phone")}`}>
                  <span className="flex items-center border-r border-white/10 px-4 text-base font-semibold text-haze">+91</span>
                  <input
                    id="join-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder={t("WhatsApp number")}
                    value={phone}
                    onChange={(e) => (setPhone(localNumber(e.target.value)), clear("phone"))}
                    {...aria("phone")}
                    className="w-full min-w-0 bg-transparent px-4 py-3 text-base text-paper outline-none placeholder:text-haze"
                  />
                </div>
                {error("phone")}
              </div>
              <div>
                <div className="flex items-start gap-3 text-xs leading-relaxed text-haze">
                  <input id="join-consent" type="checkbox" checked={consent} onChange={(e) => (setConsent(e.target.checked), clear("consent"))} {...aria("consent")} className="mt-0.5 size-5 shrink-0 accent-crimson" />
                  <label htmlFor="join-consent" className="cursor-pointer">
                    {t("I agree to the")}{" "}
                    <Link href="/terms-conditions" className="font-semibold text-paper underline underline-offset-2">
                      {t("Terms of Service")}
                    </Link>{" "}
                    {t("and")}{" "}
                    <Link href="/privacy-policy" className="font-semibold text-paper underline underline-offset-2">
                      {t("Privacy Policy")}
                    </Link>
                    {t(", including consent to receive SMS, RCS and WhatsApp messages.")}
                  </label>
                </div>
                {error("consent")}
              </div>
            </div>
            <button type="submit" disabled={state === "sending"} className={`${btn} sb-slide-btn mt-5 min-h-14 w-full px-4 text-base disabled:opacity-70`}>
              <WhatsAppIcon className="size-6" />
              {t(state === "sending" ? "One moment…" : "Join the community")}
            </button>
            {state === "error" && (
              <p role="alert" className="mt-3 text-center text-sm text-[#ff8496]">
                {t("That didn’t go through. Please check your connection and try again.")}
              </p>
            )}
            <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-haze">
              {hero.promise.map((p) => (
                <li key={p} className="flex items-center gap-1">
                  <Check className="size-3.5 text-[#ff3d5a]" strokeWidth={2.5} aria-hidden /> {t(p)}
                </li>
              ))}
            </ul>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Follows the visitor down the page, and steps aside while the form, the closing block or the footer is on screen. */
export function StickyJoin() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [document.getElementById("join"), document.getElementById("growth-cta-title")?.closest("section"), document.querySelector("footer")].filter((n): n is HTMLElement => !!n);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0 && window.scrollY > 200);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-6 left-4 right-20 z-[60] flex lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
          initial={{ opacity: 0, y: reduced ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : 40 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="flex w-full items-center gap-4 rounded-full bg-[#0f0b0d]/95 p-1.5 ring-1 ring-white/15 lg:pl-6">
            <span className="hidden whitespace-nowrap text-sm font-semibold text-paper lg:block">{t("Free Marathi business community")}</span>
            <JoinButton label="Join free" className="w-full !min-h-11 lg:w-auto" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
