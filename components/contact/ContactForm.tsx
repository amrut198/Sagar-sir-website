"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Mail } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { answersDirectly, courseNames, goesToSagar, topics, type TopicId } from "./data";

const label = "text-sm font-semibold text-bone";
const fieldBase =
  "mt-2 block w-full rounded-xl border bg-ink px-4 py-3 text-base text-bone placeholder:text-smoke transition focus:outline-none focus:ring-2";
const fieldOk = "border-veil/15 focus:border-crimson-2 focus:ring-crimson-2/25";
const fieldBad = "border-crimson-2 ring-1 ring-crimson-2/40 focus:ring-crimson-2/40";

const MESSAGE_MIN = 20;
const MESSAGE_MAX = 2000;

type Values = { name: string; phone: string; email: string; city: string; topic: TopicId | ""; course: string; paid: string; utr: string; message: string };
type Key = keyof Values;
type Sent = { subject: string; body: string };

const empty: Values = { name: "", phone: "", email: "", city: "", topic: "", course: "", paid: "", utr: "", message: "" };
const order: Key[] = ["name", "phone", "email", "city", "topic", "course", "paid", "utr", "message"];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function validate(v: Values): Partial<Record<Key, string>> {
  const e: Partial<Record<Key, string>> = {};
  const name = v.name.trim();
  if (!name) e.name = "Please enter your name.";
  else if (name.replace(/[^\p{L}]/gu, "").length < 2) e.name = "Please enter your full name.";
  else if (name.length > 80) e.name = "Please keep your name under 80 characters.";

  const email = v.email.trim();
  if (!email) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email, for example name@example.com.";

  const digits = v.phone.replace(/[\s()-]/g, "").replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  if (v.phone.trim() && !/^[6-9]\d{9}$/.test(digits)) e.phone = "Please enter a 10-digit Indian mobile number, or leave it empty.";

  if (v.city.trim().length > 80) e.city = "Please keep this under 80 characters.";

  if (!v.topic) e.topic = "Please choose what you want to talk about.";

  if (v.topic === "course") {
    if (!v.course) e.course = "Please choose the course you bought.";
    if (v.paid && v.paid > today()) e.paid = "The payment date cannot be in the future.";
    if (v.utr.trim() && !/^[A-Za-z0-9]{6,22}$/.test(v.utr.trim())) e.utr = "A UTR is 6 to 22 letters and numbers, with no spaces.";
  }

  const msg = v.message.trim();
  if (!msg) e.message = "Please write your message.";
  else if (msg.length < MESSAGE_MIN) e.message = `Please add a little more detail (at least ${MESSAGE_MIN} characters).`;
  else if (msg.length > MESSAGE_MAX) e.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return e;
}

function Field({ id, text, optional, error, children }: { id: Key; text: string; optional?: boolean; error?: string; children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div>
      <label htmlFor={`cf-${id}`} className={label}>
        {t(text)} {optional ? <span className="font-normal text-smoke">({t("optional")})</span> : <span aria-hidden className="text-crimson-2">*</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`cf-${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-2 flex items-start gap-1.5 text-sm text-crimson-2"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {t(error)}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = validate(values);
  const course = values.topic === "course";
  const show = (k: Key) => (tried || touched[k] ? errors[k] : undefined);
  const count = Object.keys(errors).length;

  const set = (k: Key) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: Key) => () => setTouched((old) => ({ ...old, [k]: true }));
  const a11y = (k: Key) => ({
    id: `cf-${k}`,
    name: k,
    "aria-invalid": show(k) ? true : undefined,
    "aria-describedby": show(k) ? `cf-${k}-error` : undefined,
    className: `${fieldBase} ${show(k) ? fieldBad : fieldOk}`,
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (count > 0) {
      const first = order.find((k) => errors[k]);
      if (first) document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    const topic = topics.find((x) => x.id === values.topic)!;
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()])) as Values;
    const subject = course ? `Course support: ${v.course}` : `${topic.label}: ${v.name}`;
    const details = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.phone && `Phone (WhatsApp): ${v.phone}`,
      v.city && `City and district: ${v.city}`,
      `Topic: ${topic.label}`,
      course && `Course: ${v.course}`,
      course && v.paid && `Payment date: ${v.paid}`,
      course && v.utr && `UTR / payment reference: ${v.utr}`,
    ].filter(Boolean);
    const body = `${details.join("\n")}\n\n${v.message}`;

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

  const msgLen = values.message.trim().length;

  return (
    <section id="contact-form" aria-label={t("Send a message")} className="scroll-mt-24 pt-16">
      <SectionHeading kicker="Write to us" title="Send Your Message" />

      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative isolate overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(229,19,43,0.28),transparent_60%),linear-gradient(160deg,#1a0a0e,#0b0a0d_75%)]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">{t("Who reads your message")}</p>
            <h3 className="mt-3 font-display text-[2.4rem] leading-[0.92] tracking-wide text-paper">{t("A real team reads every message")}</h3>
            <p className="mt-4 text-base leading-relaxed text-paper/80">
              {t("Sagar runs Comsense Technologies, teaches through his courses and mentorship batches, and records the podcast")} <em className="font-serif">{t("Conversations That Matter")}</em>.{" "}
              {t("He cannot reply to every email himself. His team reads the inbox, answers what it can, and passes questions that need his judgement to him.")}
            </p>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">{t("The team answers directly")}</p>
            <ul className="mt-3 space-y-2">
              {answersDirectly.map((a) => (
                <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-paper/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#ff3d5a]" aria-hidden /> {t(a)}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">{t("Goes to Sagar")}</p>
            <ul className="mt-3 space-y-2">
              {goesToSagar.map((a) => (
                <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-paper/85">
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-[#ff3d5a]" aria-hidden /> {t(a)}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-haze">
              {t("We do not give personal business consulting over email or WhatsApp. If you want Sagar to look closely at your business, that is what the mentorship batch is for.")}
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-paper underline decoration-[#ff3d5a]/60 underline-offset-4 hover:text-[#ff6b80]">
              <Mail className="size-4" aria-hidden /> {CONTACT_EMAIL}
            </a>
          </div>
        </aside>

        <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                role="status"
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex flex-col items-start py-6"
              >
                <CheckCircle2 className="size-12 text-crimson-2" aria-hidden />
                <h3 className="mt-5 font-display text-4xl leading-none tracking-wide text-bone">{t("Your message is ready")}</h3>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-mist">
                  {t("Your email app should have opened with the message and subject filled in. Press send there to reach the team at")}{" "}
                  <span className="font-semibold text-bone">{CONTACT_EMAIL}</span>.
                </p>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-mist">{t("If no email app opened, copy the message and send it from any email account.")}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
                  >
                    {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                    {t(copied ? "COPIED" : "COPY MESSAGE")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSent(null)}
                    className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-6 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
                  >
                    {t("EDIT MESSAGE")}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <AnimatePresence initial={false}>
                  {tried && count > 0 && (
                    <motion.p
                      key="summary"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl bg-crimson-2/10 px-4 py-3 text-sm font-semibold text-crimson-2 ring-1 ring-crimson-2/30 sm:col-span-2"
                    >
                      <AlertCircle className="size-4 shrink-0" aria-hidden />
                      {count === 1 ? t("Please fix 1 field before sending.") : t("Please fix {n} fields before sending.").replace("{n}", String(count))}
                    </motion.p>
                  )}
                </AnimatePresence>

                <Field id="name" text="Name" error={show("name")}>
                  <input {...a11y("name")} value={values.name} onChange={set("name")} onBlur={blur("name")} autoComplete="name" maxLength={80} placeholder={t("Your full name")} />
                </Field>
                <Field id="phone" text="Phone (WhatsApp)" optional error={show("phone")}>
                  <input
                    {...a11y("phone")}
                    value={values.phone}
                    onChange={set("phone")}
                    onBlur={blur("phone")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={16}
                    placeholder="98XXXXXX10"
                  />
                </Field>
                <Field id="email" text="Email" error={show("email")}>
                  <input
                    {...a11y("email")}
                    value={values.email}
                    onChange={set("email")}
                    onBlur={blur("email")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={120}
                    placeholder="name@example.com"
                  />
                </Field>
                <Field id="city" text="City and district" optional error={show("city")}>
                  <input {...a11y("city")} value={values.city} onChange={set("city")} onBlur={blur("city")} autoComplete="address-level2" maxLength={80} placeholder={t("For example, Satara")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="topic" text="I want to talk about" error={show("topic")}>
                    <select {...a11y("topic")} value={values.topic} onChange={set("topic")} onBlur={blur("topic")} className={`${a11y("topic").className} appearance-none`}>
                      <option value="" disabled>
                        {t("Choose a topic…")}
                      </option>
                      {topics.map((x) => (
                        <option key={x.id} value={x.id}>
                          {t(x.label)}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <AnimatePresence initial={false}>
                  {course && (
                    <motion.div
                      key="course-fields"
                      className="grid gap-5 overflow-hidden sm:col-span-2 sm:grid-cols-3"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                    >
                      <Field id="course" text="Course name" error={show("course")}>
                        <select {...a11y("course")} value={values.course} onChange={set("course")} onBlur={blur("course")} className={`${a11y("course").className} appearance-none`}>
                          <option value="" disabled>
                            {t("Choose…")}
                          </option>
                          {courseNames.map((c) => (
                            <option key={c} value={c}>
                              {t(c)}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field id="paid" text="Payment date" optional error={show("paid")}>
                        <input {...a11y("paid")} value={values.paid} onChange={set("paid")} onBlur={blur("paid")} type="date" max={today()} />
                      </Field>
                      <Field id="utr" text="UTR number" optional error={show("utr")}>
                        <input {...a11y("utr")} value={values.utr} onChange={set("utr")} onBlur={blur("utr")} maxLength={22} placeholder={t("From your bank or UPI app")} />
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="sm:col-span-2">
                  <Field id="message" text="Message" error={show("message")}>
                    <textarea
                      {...a11y("message")}
                      value={values.message}
                      onChange={set("message")}
                      onBlur={blur("message")}
                      rows={5}
                      maxLength={MESSAGE_MAX}
                      placeholder={t("What happened, and what do you need?")}
                      className={`${a11y("message").className} resize-y`}
                    />
                  </Field>
                  <p aria-live="polite" className={`mt-1.5 text-right text-xs ${msgLen > 0 && msgLen < MESSAGE_MIN ? "text-crimson-2" : "text-smoke"}`}>
                    {msgLen < MESSAGE_MIN ? `${msgLen} / ${MESSAGE_MIN} ${t("characters minimum")}` : `${msgLen} / ${MESSAGE_MAX}`}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-sm leading-relaxed text-mist">
                    {t("By sending this form you agree that Sagar Babar's team may contact you by email, phone or WhatsApp about your message. Read the")}{" "}
                    <Link href="/privacy-policy" className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
                      {t("Privacy Policy")}
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep sm:w-auto"
                  >
                    {t("SEND MESSAGE")} <ArrowRight className="size-4" aria-hidden />
                  </button>
                  <p className="mt-3 text-xs text-smoke">
                    <span aria-hidden className="text-crimson-2">*</span> {t("Required. Sending opens your email app with the message ready.")}
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
