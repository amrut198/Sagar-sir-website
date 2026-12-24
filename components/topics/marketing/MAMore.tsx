"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Copy, Phone, Play, Scissors } from "lucide-react";
import Faq from "@/components/home/sections/Faq";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { topics } from "@/components/videos/data";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import { maFaqs } from "./data";

const grid = [
  { img: "women/spoon", pos: "50% 50%", t: "How it is made" },
  { img: "women/dinner", pos: "50% 50%", t: "Today’s lunch, ₹120" },
  { img: "women/spice-box", pos: "50% 50%", t: "Before: whole spices" },
  { img: "women/masala", pos: "60% 40%", t: "After: ready masala" },
  { img: "women/thali", pos: "68% 50%", t: "Sunday thali, order by 10" },
  { img: "women/tiffin", pos: "35% 55%", t: "“Just like home”, a customer" },
  { img: "women/slice", pos: "55% 50%", t: "Is it eggless? Yes." },
  { img: "women/candles", pos: "50% 80%", t: "Her first birthday order" },
  { img: "women/cake", pos: "50% 60%", t: "1 kg, ₹700, message us" },
];

/* 6. Instagram: a full profile page, its nine posts each labelled with the job it does. */
export function MAInstagram() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Instagram for a small business")} className="pt-16 lg:pt-24">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
        <motion.div {...rise()} className="lg:sticky lg:top-28">
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Nine Posts That Bring Messages")}</h2>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("Instagram suits work that looks good or is interesting to watch: food, clothes, jewellery, interiors, salons, handmade things and fitness.")}</p>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("If people like your posts and nobody orders, check three things. Does the post say who it is for? Does it show the price? Does it tell them how to buy?")}</p>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("Three posts every week will do more for you than ten posts in one week followed by silence. A new visitor should see that your business is alive.")}</p>
        </motion.div>
        <motion.div {...rise(0.1, 50)} className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/15">
          <div className="flex items-center gap-5 p-5 sm:gap-7 sm:p-7">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-full ring-2 ring-crimson-2 ring-offset-4 ring-offset-ink-2 sm:size-24">
              <Image src="/images/women/thali.webp" alt="A thali with nine bowls and a basket of rotis" fill sizes="200px" quality={90} className="object-cover object-[68%_50%]" />
            </span>
            <div className="text-base leading-snug text-bone">
              <p className="text-lg font-bold">sunitas.kitchen</p>
              <p className="mt-1">{t("Home tiffin for working people in Wakad")}</p>
              <p>{t("Weekly menu every Sunday")}</p>
              <p className="font-semibold text-crimson-2">{t("Order on WhatsApp, link here")}</p>
            </div>
          </div>
          <ul className="grid grid-cols-3 gap-0.5">
            {grid.map((g) => (
              <li key={g.t} className="relative aspect-[4/5] overflow-hidden">
                <Image src={`/images/${g.img}.webp`} alt={photoAlt(`/images/${g.img}.webp`)} fill sizes="(max-width: 1024px) 60vw, 30vw" quality={90} style={{ objectPosition: g.pos }} className="object-cover" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#07070a]/90 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-2 text-sm font-semibold leading-tight text-paper sm:p-3.5">{t(g.t)}</span>
              </li>
            ))}
          </ul>
          <p className="px-5 py-4 text-sm text-mist sm:px-7">{t("A sample profile")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const channels = [
  { name: "5,000 pamphlets", spend: "₹3,000 spent", n: 12, each: "₹250" },
  { name: "Boosted Instagram post", spend: "₹2,000 spent", n: 8, each: "₹250" },
  { name: "Google profile with reviews", spend: "Nothing spent", n: 30, each: "₹0" },
];
const weekly = [
  ["Enquiries by source", "which channel works"],
  ["Cost of one enquiry", "where money is being wasted"],
  ["New Google reviews", "if the next customer will trust you"],
  ["Calls from Google", "if people nearby can find you"],
  ["Repeat customers", "if people come back"],
  ["Referred customers", "if people talk about you"],
];

/* 7. Cost of an enquiry: every enquiry is one ringing phone, in three rows over a photo of a classroom. */
export function MACost() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What each enquiry costs")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <Image src="/images/gallery/reci-07.webp" alt="Students and teachers listening in a full hall at NMIET" fill sizes="(max-width: 1024px) 180vw, 100vw" quality={90} className="-z-20 object-cover object-[50%_60%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/85" />
        <div className="gutter py-14 lg:py-24">
          <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-14">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Which One Made the Phone Ring?")}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed lg:mt-0">{t("A home tuition centre tries three things in one month and writes down where each call came from. An example, with round numbers.")}</p>
          </motion.div>
          <ul className="mt-10 lg:mt-14">
            {channels.map((c) => (
              <motion.li key={c.name} {...rise(0, 24)} className="grid gap-4 border-t border-white/25 py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)_9rem] lg:items-center lg:gap-10">
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{t(c.name)}</h3>
                  <p className="mt-0.5 text-base text-paper/80">{t(c.spend)}, {t("{n} enquiries").replace("{n}", String(c.n))}</p>
                </div>
                <span aria-hidden className="flex flex-wrap gap-2">
                  {Array.from({ length: c.n }, (_, k) => (
                    <motion.span key={k} className={`grid size-8 place-items-center rounded-full lg:size-9 ${c.n === 30 ? "bg-crimson text-white" : "bg-paper text-[#0b0a0d]"}`} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.25, delay: k * 0.035 }}>
                      <Phone className="size-4" />
                    </motion.span>
                  ))}
                </span>
                <p className="lg:text-right">
                  <span className="font-display text-[clamp(2.8rem,4.6vw,4.6rem)] leading-none">{c.each}</span>
                  <span className="ml-2 text-base lg:ml-0 lg:block">{t("per enquiry")}</span>
                </p>
              </motion.li>
            ))}
          </ul>
          <p className="max-w-4xl border-t border-white/25 pt-6 text-base leading-relaxed">{t("All three worked, and the free one brought the most. Without counting, the owner would have printed pamphlets again next month because everyone does it. Ask every caller, “How did you hear about us?” A notebook next to the phone is enough.")}</p>
        </div>
      </div>
      <dl className="gutter mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {weekly.map(([k, v]) => (
          <div key={k} className="border-l-2 border-crimson-2 pl-4">
            <dt className="text-lg font-semibold leading-snug text-bone">{t(k)}</dt>
            <dd className="text-base leading-relaxed text-mist">{t("Check it every week to see {what}.").replace("{what}", t(v))}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* 8. What a customer is worth: a salon loyalty card with thirty visits punched over three years. */
export function MACard() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("What a customer is worth over time")} className="pt-16 lg:pt-24">
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden rounded-2xl px-4 py-12 sm:px-12 lg:py-20">
          <Image src="/images/women/hands.webp" alt="Hands decorated with mehndi" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="-z-20 object-cover object-[50%_45%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/30" />
          <div className="rounded-2xl bg-paper p-5 text-[#0b0a0d] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.9)] sm:p-8 lg:-rotate-2">
            <p className="flex items-baseline justify-between gap-4">
              <span className="font-serif text-3xl italic sm:text-4xl">{t("Salon visit card")}</span>
              <span className="text-base font-semibold">{t("₹400 a visit")}</span>
            </p>
            <div className="mt-5 space-y-3">
              {[1, 2, 3].map((year) => (
                <div key={year} className="grid grid-cols-[3.4rem_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
                  <span className="text-base font-semibold">{t(`Year ${year}`)}</span>
                  <span aria-hidden className="grid grid-cols-10 gap-1 sm:gap-2">
                    {Array.from({ length: 10 }, (_, k) => (
                      <span key={k} className="relative aspect-square rounded-full border-2 border-dashed border-black/30">
                        <motion.span className="absolute -inset-0.5 grid place-items-center rounded-full bg-crimson text-white" initial={{ scale: reduced ? 1 : 2.2, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, margin: "-12% 0px" }} transition={{ duration: 0.22, delay: reduced ? 0 : 0.3 + ((year - 1) * 10 + k) * 0.06 }}>
                          <Scissors className="size-3 sm:size-4" />
                        </motion.span>
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 flex items-baseline justify-between gap-4 border-t-2 border-black pt-3 text-base font-semibold">
              {t("30 visits")} <span className="font-display text-5xl leading-none tracking-wide sm:text-6xl">₹12,000</span>
            </p>
          </div>
        </motion.div>
        <motion.div {...rise(0.1)}>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("She Is Not a ₹400 Customer")}</h2>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("Think of a regular who comes ten times a year for three years. One bill is ₹400, and she is worth ₹12,000. If she brings a friend who does the same, it doubles.")}</p>
          <p className="mt-4 text-base leading-relaxed text-mist">{t("Now two decisions become easy. Spending ₹300 to win a customer like her is a good deal. And one rude reply at the counter can cost you ₹12,000.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const message = "Hi! I get my daily tiffin from Sunita’s Kitchen in Wakad. It is home food and it comes on time. Tell her I sent you, and we both get a free sweet on the next order. WhatsApp: [your number]";
const refer = [
  ["Ask when they are pleased", "The best moment is when they say “very nice”."],
  ["Make it easy to send", "Give them a message that is ready to forward."],
  ["Give something to both", "A free add-on or a small credit is enough. It should not eat your margin."],
  ["Say thank you yourself", "Call the person who sent you the new customer."],
];

/* 9. Referrals: a photo of two open hands, holding a ready message that can be copied. */
export function MARefer() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(t(message));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };
  return (
    <section aria-label={t("Referrals")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Word of mouth, on purpose" title="Put the Words in Their Hands" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative isolate flex min-h-[38rem] items-end justify-center overflow-hidden rounded-2xl p-4 ring-1 ring-white/10 sm:p-8 lg:min-h-[40rem] lg:items-center lg:justify-end lg:p-16">
          <Image src="/images/women/mehndi.webp" alt="Two hands with mehndi, held open together" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="-z-20 object-cover object-[50%_42%] lg:object-[50%_52%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/70 to-transparent to-50% lg:bg-gradient-to-l lg:from-[#07070a]/75" />
          <div className="w-full max-w-lg rounded-2xl rounded-br-sm bg-paper p-6 text-[#0b0a0d] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] lg:p-8">
            <p className="text-sm font-semibold text-black/60">{t("A message your customer can forward")}</p>
            <p className="mt-2 text-base leading-[1.55]">{t(message)}</p>
            <button type="button" onClick={copy} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
              {copied ? <Check className="size-5" aria-hidden /> : <Copy className="size-5" aria-hidden />} <span aria-live="polite">{t(copied ? "Copied. Now change the details" : "Copy and make it yours")}</span>
            </button>
          </div>
        </motion.div>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {refer.map(([k, v]) => (
            <li key={k}>
              <h3 className="text-lg font-semibold leading-snug text-bone">{t(k)}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-mist">{t(v)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const mixed = [
  { box: "bg-[#34343c] text-[#d9b46a]", name: "SUNITA KITCHEN", font: "font-sans font-black" },
  { box: "bg-[#ff3d5a] text-[#0b0a0d]", name: "Sunita’s Home Food", font: "font-serif italic" },
  { box: "bg-paper text-[#0b0a0d]", name: "Suneeta Tiffins", font: "font-sans" },
  { box: "bg-[#5e4512] text-paper", name: "S.K. Foods", font: "font-display tracking-widest" },
  { box: "bg-[#6e2a0e] text-[#d9b46a]", name: "sunita_foods_22", font: "font-sans font-bold" },
];
const items = [
  { at: "The board", cls: "lg:col-span-7 min-h-44 lg:min-h-56 rounded-md", size: "text-[clamp(2.4rem,5.6vw,4.6rem)]" },
  { at: "The bag", cls: "lg:col-span-3 min-h-56 rounded-b-md rounded-t-xl", size: "text-4xl" },
  { at: "WhatsApp", cls: "lg:col-span-2 aspect-square self-center rounded-full", size: "text-base" },
  { at: "The bill", cls: "lg:col-span-4 min-h-40 rounded-sm", size: "text-3xl" },
  { at: "Instagram", cls: "lg:col-span-8 min-h-40 rounded-2xl", size: "text-[clamp(1.75rem,7.6vw,3rem)]" },
];

/* 10. Branding: one shop's board, bag, bill and profiles laid out together, first in five styles and then in one. */
export function MABrand() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [same, setSame] = useState(false);
  return (
    <section aria-label={t("Branding without a big budget")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Branding without a big budget" title="Is This One Shop or Five?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Your brand is what people remember when the shop is shut. If the name and colours change everywhere, they remember nothing.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <button type="button" aria-pressed={same} onClick={() => setSame(!same)} className="mb-5 inline-flex min-h-14 items-center gap-3 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
          {t(same ? "Show the five looks again" : "Give it one look")}
        </button>
        <div className="relative isolate overflow-hidden rounded-2xl p-4 ring-1 ring-white/10 sm:p-8 lg:p-12">
        <Image src="/images/women/dinner.webp" alt="Rice, dal and vegetables served in brass bowls" fill sizes="(max-width: 1024px) 166vw, 96vw" quality={90} className="-z-10 object-cover" />
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-6">
          {items.map((it, k) => (
            <li key={it.at} className={`relative flex flex-col items-center justify-center overflow-hidden p-5 text-center shadow-[0_26px_44px_-10px_rgba(0,0,0,0.9)] ring-1 ring-black/30 transition-colors duration-700 ${k === 0 || k === 4 ? "col-span-2" : ""} ${it.cls} ${same ? "bg-[#b30f22] text-paper" : mixed[k].box}`}>
              {it.at === "The bag" && <span aria-hidden className="absolute top-4 h-6 w-20 rounded-full bg-[#07070a]/70" />}
              <span className={`leading-[0.95] ${it.size} ${same ? "font-serif italic" : mixed[k].font}`}>{t(same ? "Sunita’s Kitchen" : mixed[k].name)}</span>
              {same && it.at !== "WhatsApp" && <span className="mt-2 text-base font-semibold">{t("Home food, on time, every day")}</span>}
              <span className={`text-sm font-semibold opacity-85 ${it.at === "WhatsApp" ? "mt-1" : "absolute bottom-2.5 right-3.5"}`}>{t(it.at)}</span>
            </li>
          ))}
        </ul>
        </div>
        <div className="mt-8 grid gap-6 text-base leading-relaxed text-mist lg:grid-cols-2 lg:gap-16">
          <p>{t("Choose a name that is easy to say and spell in Marathi and in English. Use the same logo and colours on the board, the bills, the bags, WhatsApp and Instagram, and do not change them every year.")}</p>
          <p>{t("Then repeat one promise and keep it. It can be delivery on time, one fixed price, or the same taste every day. The way your staff talk to people is part of the brand too.")}</p>
        </div>
      </motion.div>
    </section>
  );
}

const labels = [
  ["Price", "What do they charge?"],
  ["What you get", "What is included, and what costs extra?"],
  ["Reply time", "How long before they answered?"],
  ["Manners", "How did they treat you?"],
  ["Reviews", "What do people complain about?"],
];
const compete = topics.find((t) => t.name === "Sales")!.videos[1];

/* 11. Competitors: price labels along the shelf edge of a store, each with one thing to note, and a video under them. */
export function MAShelf() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Studying competitors")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <Image src="/images/msme/racks.webp" alt="Cartons stacked on high warehouse racks" fill sizes="(max-width: 1024px) 187vw, 100vw" quality={90} className="-z-20 object-cover object-[60%_40%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#07070a]/85 via-[#07070a]/60 to-[#07070a]/85" />
        <div className="gutter pt-14 lg:pt-24">
          <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-14">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Go Shopping at Your Competitor’s")}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed lg:mt-0">{t("Visit or call three of them this week, as an ordinary customer. Note these five things. You will usually find at least one that they do badly and you can do well.")}</p>
          </motion.div>
        </div>
        <div className="mt-10 border-y-[10px] border-[#a7a6ad] bg-[#34343c] py-4 lg:mt-14">
          <ul className="gutter grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {labels.map(([k, v]) => (
              <motion.li key={k} {...rise(0, 14)} className="rounded-sm bg-paper px-4 pb-4 pt-3 text-[#0b0a0d] shadow-md">
                <h3 className="font-display text-[clamp(1.9rem,2.4vw,2.5rem)] leading-none tracking-wide text-[#b30f22]">{t(k)}</h3>
                <p className="mt-1.5 text-base font-medium leading-[1.45]">{t(v)}</p>
                <span aria-hidden className="mt-3 block h-6 bg-[repeating-linear-gradient(90deg,#0b0a0d_0_2px,transparent_2px_5px,#0b0a0d_5px_6px,transparent_6px_10px)]" />
              </motion.li>
            ))}
          </ul>
        </div>
        <PlayerProvider>
          <div className="gutter grid gap-6 py-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14 lg:py-20">
            <Screen slot="ma-compete" video={compete} sizes="(max-width: 1024px) 100vw, 52vw" />
            <div>
              <p className="font-serif text-[clamp(1.6rem,2.4vw,2.3rem)] italic leading-snug">{t(compete.title)}</p>
              <p className="mt-3 max-w-md text-base leading-relaxed">{t("Sagar’s video on this subject, in Marathi and free on YouTube. Watch it before you go out with your notebook.")}</p>
            </div>
          </div>
        </PlayerProvider>
      </div>
    </section>
  );
}

const recipes = [
  { w: "First week", dish: "A complete Google profile", need: "Your phone, ten photos, correct timings", how: "Set it up, or correct the old one. Check the category, the number and the holiday hours." },
  { w: "Second week", dish: "Ten honest reviews", need: "The names of your ten happiest customers", how: "Send each one the review link with a personal line. Do not send it to a group." },
  { w: "Third week", dish: "One useful message", need: "A broadcast list of past customers", how: "Send the menu, new stock or a tip. Leave the advertisement for another day." },
  { w: "Fourth week", dish: "A count of enquiries", need: "The notebook next to your phone", how: "See where people came from. Do more of what worked, and stop what did not." },
];

/* 12. The four-week plan: four recipe cards lying on a table of spices, each with what you need and how to do it. */
export function MARecipes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A four-week marketing plan")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden">
        <Image src="/images/women/masala.webp" alt="Spices spread over a dark table" fill sizes="(max-width: 1024px) 216vw, 100vw" quality={90} className="-z-10 object-cover" />
        <div className="gutter py-12 lg:py-20">
          <motion.div {...rise()} className="max-w-3xl bg-[#07070a] p-6 text-paper sm:p-9">
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Four Weeks, One Hour Each")}</h2>
            <p className="mt-3 text-base leading-relaxed">{t("Keep the same hour every week, for example Monday at 3 pm when the shop is quiet. You need no agency and no advertising money for the first month.")}</p>
          </motion.div>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {recipes.map((r, k) => (
              <motion.li key={r.w} {...rise(k * 0.07, 40)} className={`flex flex-col bg-paper p-6 text-[#0b0a0d] shadow-[0_26px_44px_-14px_rgba(0,0,0,0.85)] ${["lg:-rotate-1", "lg:rotate-1 lg:translate-y-5", "lg:-rotate-2", "lg:rotate-2 lg:translate-y-4"][k]}`}>
                <p className="border-b-2 border-[#b30f22] pb-2 font-serif text-xl italic text-[#b30f22]">{t(r.w)}</p>
                <h3 className="mt-3 font-display text-[clamp(2rem,2.5vw,2.5rem)] leading-[0.95] tracking-wide">{t(r.dish)}</h3>
                <p className="mt-4 text-sm font-bold">{t("You need")}</p>
                <p className="text-base leading-[1.55]">{t(r.need)}</p>
                <p className="mt-3 text-sm font-bold">{t("Method")}</p>
                <p className="text-base leading-[1.55]">{t(r.how)}</p>
                <p className="mt-auto pt-5 text-sm font-semibold text-black/70">{t("Time: 1 hour. Cost: ₹0")}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const skips = [
  { img: "msme/warehouse", t: "A big brand’s advertisement, copied with a small budget.", s: "lg:col-span-6" },
  { img: "women/slice", t: "“New arrivals!” with no price, no area and no way to order.", s: "lg:col-span-6" },
  { img: "msme/calculator", t: "Money spent on ads before the Google profile was complete.", s: "lg:col-span-4" },
  { img: "msme/night-chair", t: "The same good-morning forward, every single day.", s: "lg:col-span-4" },
  { img: "msme/dark-desk", t: "Nobody asked the customer, “How did you find us?”", s: "lg:col-span-4" },
  { img: "women/needle", t: "A new logo, new colours and a new name every year.", s: "lg:col-span-6" },
  { img: "msme/stock", t: "“50% off!” as the only idea, month after month.", s: "lg:col-span-6" },
];

/* 13. Common mistakes: seven video ads that people skip, each with its Skip button already showing. */
export function MASkip() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common marketing mistakes")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Seven common mistakes" title="People Will Skip This" />
      <ul className="gutter grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        {skips.map((s, k) => (
          <motion.li key={s.t} {...rise((k % 3) * 0.06, 30)} className={`relative isolate flex min-h-60 flex-col justify-between overflow-hidden rounded-xl bg-[#07070a] p-5 text-paper ring-1 ring-white/10 last:sm:col-span-2 lg:min-h-72 lg:p-6 ${s.s} ${k === 6 ? "lg:!col-span-6" : ""}`}>
            <Image src={`/images/${s.img}.webp`} alt={photoAlt(`/images/${s.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 52vw" quality={90} className="-z-20 object-cover grayscale" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/60" />
            <h3 className="max-w-md text-lg font-semibold leading-[1.35]">{t(s.t)}</h3>
            <span aria-hidden className="mt-6 flex items-end justify-between gap-4">
              <span className="text-sm font-semibold text-[#d9b46a]">{t("Ad,")} 0:{String(12 + k * 5).padStart(2, "0")}</span>
              <span className="flex items-center gap-2 rounded-l-md bg-[#07070a]/85 py-2.5 pl-4 pr-3 text-base font-semibold ring-1 ring-white/50">
                {t("Skip")} <Play className="size-4 fill-current" />
              </span>
            </span>
            <span aria-hidden className="absolute bottom-0 left-0 h-1 bg-[#d9b46a]" style={{ width: `${14 + k * 6}%` }} />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const signal = [
  "I can say in one sentence who my business is for.",
  "My Google profile is complete, with photos and correct timings.",
  "I have at least 20 real reviews, and I reply to them.",
  "I use WhatsApp Business for the shop.",
  "People can see my prices before they call.",
  "I ask every new enquiry how they found me.",
  "I know which channel brings the most enquiries.",
  "Old customers hear from me at least every two months.",
  "I have a simple referral offer.",
  "My name, logo and colours look the same everywhere.",
];

/* 14. Self-check: ten network bars. Every yes adds a bar to your shop's signal. Nothing is saved. */
export function MASignal() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const word = n === 0 ? "No signal. Tap every line that is true for you." : n < 4 ? "Weak signal. People nearby may not know that you exist." : n < 8 ? "Fair signal. Some people can find you." : n < 10 ? "Strong signal. Finish the last few." : "Full signal. Everyone nearby can find you.";
  return (
    <section aria-label={t("Is your marketing working")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Ten checks" title="How Strong Is Your Signal?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-2xl bg-[#07070a] px-5 pb-6 pt-8 text-paper ring-1 ring-white/10 sm:px-10 lg:px-14 lg:pt-12">
          <div aria-hidden className="flex h-32 items-end gap-1.5 sm:gap-3 lg:h-64 lg:gap-5">
            {signal.map((s, k) => (
              <span key={s} className={`flex-1 rounded-t-md transition-colors duration-500 ${k < n ? "bg-crimson shadow-[0_0_30px_rgba(229,19,43,0.5)]" : "bg-[#16161d] ring-1 ring-white/10"}`} style={{ height: `${10 + k * 10}%` }} />
            ))}
          </div>
          <p role="status" className="mt-5 text-lg font-semibold leading-snug">
            <span className="text-[#ff3d5a]">{t("{n} of 10.").replace("{n}", String(n))}</span> {t(word)}
          </p>
        </div>
        <ul className="mt-5 grid gap-x-10 lg:grid-cols-2">
          {signal.map((s) => {
            const yes = on.includes(s);
            return (
              <li key={s}>
                <button type="button" aria-pressed={yes} onClick={() => setOn((o) => (yes ? o.filter((x) => x !== s) : [...o, s]))} className="group flex min-h-14 w-full items-center justify-between gap-4 border-b border-veil/15 py-3 text-left">
                  <span className={`text-base leading-snug transition-colors lg:text-lg ${yes ? "font-semibold text-bone" : "text-mist group-hover:text-bone"}`}>{t(s)}</span>
                  <span aria-hidden className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${yes ? "bg-crimson" : "bg-veil/20"}`}>
                    <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-[left] duration-300 ${yes ? "left-7" : "left-1"}`} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function MAFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about marketing")} className="pt-16 lg:pt-24">
      <Faq items={maFaqs} kicker="Before you spend" title="Questions About Marketing" intro="Short answers on ads, budgets, Instagram and where to begin." />
    </section>
  );
}
