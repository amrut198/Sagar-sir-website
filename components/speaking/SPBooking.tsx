"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Copy, Mail } from "lucide-react";
import { crimson } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { useLanguage } from "@/app/i18n";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { formats, languages, topics } from "./data";
import { useTopic } from "./SPTop";

const CUSTOM = "Something else";
const empty = { event: "", date: "", city: "", audience: "", size: "", format: "Talk with Q&A", language: languages[0], name: "", org: "", email: "", phone: "", notes: "" };
type Key = keyof typeof empty;

const required: [Key, string][] = [
  ["event", "Please enter the event name."],
  ["date", "Please enter a date or a month."],
  ["city", "Please enter the city, or write “online”."],
  ["audience", "Please tell us who will be in the room."],
  ["name", "Please enter your name."],
  ["org", "Please enter your organisation."],
  ["email", "Please enter your email address."],
];

function validate(v: typeof empty) {
  const e: Partial<Record<Key, string>> = {};
  for (const [k, msg] of required) if (!v[k].trim()) e[k] = msg;
  if (!e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email, for example name@example.com.";
  return e;
}

const box = "mt-2 block min-h-12 w-full rounded-xl border bg-ink px-4 py-3 text-base text-bone placeholder:text-smoke transition focus:outline-none focus:ring-2 focus:border-crimson-2 focus:ring-crimson-2/25";

function Field({ id, label, optional, error, wide, children }: { id: string; label: string; optional?: boolean; error?: string; wide?: boolean; children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`sp-${id}`} className="text-base font-semibold text-bone">
        {t(label)} {optional && <span className="font-normal text-mist">({t("optional")})</span>}
      </label>
      {children}
      {error && (
        <p id={`sp-${id}-error`} className="mt-2 text-sm text-crimson-2">
          {t(error)}
        </p>
      )}
    </div>
  );
}

/* 7. Booking: the organiser's own event poster fills in while they type. The site has no mail server, so the request opens in their email app. */
export function SPBooking() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const { topic, setTopic } = useTopic();
  const [v, setV] = useState(empty);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const errors = validate(v);

  const set = (k: Key) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    setSent(null);
  };
  const err = (k: Key) => (tried ? errors[k] : undefined);
  const bind = (k: Key, max = 100) => ({
    id: `sp-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    maxLength: max,
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `sp-${k}-error` : undefined,
    className: `${box} ${err(k) ? "border-crimson-2" : "border-veil/20"}`,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const first = required.find(([k]) => errors[k]);
    if (first) {
      document.getElementById(`sp-${first[0]}`)?.focus();
      return;
    }
    const subject = `Speaking: ${v.event.trim()}, ${v.date.trim()}, ${v.city.trim()}`;
    const body = [
      `Event: ${v.event}`,
      `Date or month: ${v.date}`,
      `City and venue: ${v.city}`,
      `Audience: ${v.audience}`,
      v.size && `Expected size: ${v.size}`,
      `Topic: ${topic}`,
      `Format: ${v.format}`,
      `Language: ${v.language}`,
      "",
      `Name and role: ${v.name}`,
      `Organisation: ${v.org}`,
      `Email: ${v.email}`,
      v.phone && `Phone: ${v.phone}`,
      v.notes && `\n${v.notes}`,
    ]
      .filter((x) => x === "" || x)
      .join("\n");
    setSent({ subject, body });
    setCopied(false);
    window.location.assign(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const copy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(`To: ${CONTACT_EMAIL}\nSubject: ${sent.subject}\n\n${sent.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section aria-label={t("Send a speaking request")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Send a request" title="Put Him on Your Poster" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Fill in your event and watch the poster change.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 lg:max-h-[calc(100svh-9rem)]">
            <PosterBackdrop palette={crimson} />
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-contain object-[100%_100%] pl-[22%] pt-[26%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#09070a] from-12% via-[#09070a]/50 via-40% to-transparent to-65%" />
            <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
              <p className="line-clamp-2 break-words text-lg font-semibold leading-snug sm:text-xl">{v.event || t("Your event name")}</p>
              <div>
                <p className="line-clamp-4 font-display text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.88] tracking-wide">{t(topic === CUSTOM ? "Your own topic" : topic)}</p>
                <p className="mt-3 font-serif text-2xl italic text-[#d9b46a] sm:text-3xl">{t("with Sagar Babar")}</p>
                <p className="mt-3 line-clamp-2 break-words border-t border-white/25 pt-3 text-base font-semibold leading-snug sm:text-lg">
                  {v.date || t("Your date")}, {v.city || t("your city")}
                </p>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-[34rem] text-sm leading-relaxed text-mist">{t("A preview only. The talk is confirmed after our team replies.")}</p>
        </div>

        <form noValidate onSubmit={submit} className="grid content-start gap-5 rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 sm:grid-cols-2 sm:p-8">
          <Field id="event" label="Event name" error={err("event")} wide>
            <input {...bind("event", 80)} placeholder={t("Annual meet of our association")} />
          </Field>
          <Field id="date" label="Date or month" error={err("date")}>
            <input {...bind("date", 40)} placeholder={t("14 February 2027")} />
          </Field>
          <Field id="city" label="City and venue, or online" error={err("city")}>
            <input {...bind("city", 60)} placeholder={t("Nashik")} />
          </Field>
          <Field id="audience" label="Who will be there?" error={err("audience")}>
            <input {...bind("audience")} placeholder={t("Shop owners, first-year students")} />
          </Field>
          <Field id="size" label="How many people?" optional>
            <input {...bind("size", 20)} inputMode="numeric" placeholder="150" />
          </Field>
          <Field id="topic" label="Talk" wide>
            <select id="sp-topic" name="topic" value={topic} onChange={(e) => { setTopic(e.target.value); setSent(null); }} className={`${box} border-veil/20`}>
              {[...topics.map((x) => x.title), CUSTOM].map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </Field>
          <Field id="format" label="Format">
            <select {...bind("format")}>
              {formats.map((f) => (
                <option key={f.name} value={f.name}>
                  {t(f.name)}
                </option>
              ))}
            </select>
          </Field>
          <Field id="language" label="Language">
            <select {...bind("language")}>
              {languages.map((l) => (
                <option key={l} value={l}>
                  {t(l)}
                </option>
              ))}
            </select>
          </Field>
          <Field id="name" label="Your name and role" error={err("name")}>
            <input {...bind("name")} autoComplete="name" />
          </Field>
          <Field id="org" label="Organisation" error={err("org")}>
            <input {...bind("org")} autoComplete="organization" />
          </Field>
          <Field id="email" label="Email" error={err("email")}>
            <input {...bind("email")} type="email" autoComplete="email" />
          </Field>
          <Field id="phone" label="Phone" optional>
            <input {...bind("phone", 20)} type="tel" autoComplete="tel" />
          </Field>
          <Field id="notes" label="Anything else we should know" optional wide>
            <textarea {...bind("notes", 1000)} rows={3} />
          </Field>
          <div className="sm:col-span-2">
            <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-crimson px-8 text-base font-bold text-white transition hover:bg-blaze-deep sm:w-auto">
              <Mail className="size-5" aria-hidden /> {t("Open my request in email")}
            </button>
            <div aria-live="polite">
              {sent ? (
                <div className="mt-5 border-t border-veil/15 pt-5 text-base leading-relaxed text-bone">
                  <p>{t("Your email app should open with the request ready. Press send there. If nothing opened, copy it and send it to {email}.").replace("{email}", CONTACT_EMAIL)}</p>
                  <button type="button" onClick={copy} className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 font-bold transition hover:border-bone">
                    {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />} {t(copied ? "Copied" : "Copy the request")}
                  </button>
                </div>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-mist">{t("This opens your own email app, addressed to {email}.").replace("{email}", CONTACT_EMAIL)}</p>
              )}
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
