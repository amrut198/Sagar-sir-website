"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const areas = [
  { name: "Old city shops", img: "/images/women/needle.webp", pos: "50% 60%", text: ["Many shops in the peths, on Laxmi Road and in Tulshibaug are decades old, and a father and son often run them together. Their customers trust them, and their suppliers have known the family for years.", "The pressure is new. Young customers check the price on the phone while standing at the counter. Delivery apps bring basic goods in minutes. The next generation wants to change what the elders built. We usually work on billing and stock, a WhatsApp catalogue, Google reviews, and who decides what inside the family."] },
  { name: "The new suburbs", img: "/images/women/slice.webp", pos: "50% 40%", text: ["Baner, Wakad, Hinjewadi and Kharadi are full of cafés, salons, gyms, clinics and preschools that serve people from the IT companies. Rents are high, and most customers find you online before they ever see your board.", "Here we look at two questions first. Can the business pay this rent on an ordinary Tuesday? And do people come back without a discount?"] },
  { name: "The industrial belt", img: "/images/msme/workshop.webp", pos: "50% 50%", text: ["Small manufacturers and job-workers in Bhosari, Chakan, Talegaon and Ranjangaon mostly supply larger companies. One or two buyers give them most of the work, payment takes 60 to 90 days, and every year the buyer asks for a lower rate.", "The work is about cash, about finding a third and a fourth customer, and about systems that let the owner leave the shop floor for a day."] },
  { name: "Homes and Instagram", img: "/images/women/dinner.webp", pos: "50% 50%", text: ["Every society has a home baker, a tiffin service or somebody selling clothes on Instagram. The first orders come from friends and neighbours, and then things go quiet.", "We work on a steady set of customers, a price that pays for your own hours, and on deciding when the home kitchen has become too small."] },
];

/* 9. Four Punes in detail: small square photos hung on a centre line, the text falling to alternate sides of it. */
export function PUDetail() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Problems by area")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Area by area" title="What Owners Face Across the City" />
      <div className="gutter relative">
        <span aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px bg-veil/20 lg:block" />
        <div className="grid gap-12 lg:gap-6">
          {areas.map((a, k) => (
            <motion.article key={a.name} {...rise(0, 30)} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:items-center lg:gap-12">
              <div className="relative h-48 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:order-2 lg:h-60">
                <Image src={a.img} alt={photoAlt(a.img)} fill sizes="(max-width: 1024px) 96vw, 24rem" quality={90} style={{ objectPosition: a.pos }} className="object-cover" />
              </div>
              <div className={k % 2 ? "lg:order-3" : "lg:order-1 lg:text-right"}>
                <h3 className="font-display text-[clamp(2rem,2.9vw,2.9rem)] leading-none tracking-wide text-bone">{t(a.name)}</h3>
                {a.text.map((line) => (
                  <p key={line} className="mt-3 text-base leading-[1.75] text-mist">
                    {t(line)}
                  </p>
                ))}
              </div>
              <span aria-hidden className={`hidden lg:block ${k % 2 ? "lg:order-1" : "lg:order-3"}`} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const months = [
  { name: "Month one", text: "We find out where the business stands. You bring your sales, costs, cash, team and customers, however rough the figures are. Many owners find at least one number they had never worked out before." },
  { name: "Month two", text: "We go after the biggest leak. For a shop it may be old stock or credit. For a service firm it is often weak follow-up and low prices. For a manufacturer it is usually collections." },
  { name: "Month three", text: "You set a weekly routine: a simple sheet of numbers, one meeting with the team, and one improvement at a time. The weekly call checks two things. Did you make the change you agreed to, and what did it do to the numbers?" },
];

/* 10. The first three months: one wide photo of Sagar by his window, cut by three upright panels of text. */
export function PUMonths() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The first three months of mentorship")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="If you join the mentorship" title="The First Three Months" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The full programme is six months. This is how the first half usually goes for a Pune owner.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl text-paper ring-1 ring-white/10">
          <div className="relative h-80 sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-20 lg:h-auto">
            <Image src="/images/course-bundle.webp" alt="Sagar Babar sitting by a window above the city" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover object-[50%_20%] lg:object-[50%_38%]" />
          </div>
          <div className="bg-[#0b1119] lg:flex lg:h-[38rem] lg:gap-3 lg:bg-transparent lg:p-3">
            {months.map((m, k) => (
              <div key={m.name} className={`bg-[#0b1119]/90 p-6 backdrop-blur-sm lg:w-1/3 lg:self-end lg:rounded-xl lg:p-8 ${k ? "border-t border-white/15 lg:border-t-0" : ""}`}>
                <h3 className="font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-none tracking-wide">{t(m.name)}</h3>
                <p className="mt-3 text-base leading-[1.7] text-paper/90">{t(m.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const talks = [
  { img: "/images/women/thali.webp", pos: "50% 50%", old: "“Our customers have come here for thirty years. Why do we need Google?”", young: "“My friends do not even know we exist.”", agree: "Keep the old service exactly as it is. Give the younger person the Google profile and the WhatsApp catalogue for three months, and count how many new faces come in." },
  { img: "/images/msme/aisle.webp", pos: "50% 60%", old: "“I know what is in the store. I have it all in my head.”", young: "“We ordered the same item twice again.”", agree: "Start with the fifty items that sell most. Put only those on a sheet or in billing software, and leave the rest for later." },
  { img: "/images/women/spoon.webp", pos: "50% 50%", old: "“He is my old friend. How can I ask him for money?”", young: "“He has not paid us since Diwali.”", agree: "Set one credit limit for everybody, friends included. Let the younger person make the reminder calls, so that the old friendship stays out of it." },
];

/* 11. Two generations: three columns, the older voice above each photo, the younger voice below it, and what to agree on. */
export function PUFamily() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("When two generations run one shop")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="In Pune’s family shops" title="When Two Generations Run One Shop" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Both sides are usually right about something. These are three talks that families keep having, and one way to settle each of them.")}</p>} />
      <div className="gutter grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
        {talks.map((m, k) => (
          <motion.article key={m.img} {...rise(k * 0.08, 30)} className={k === 1 ? "md:pt-16" : ""}>
            <p className="font-serif text-[clamp(1.4rem,1.8vw,1.75rem)] italic leading-snug text-bone">{t(m.old)}</p>
            <div className="relative my-5 h-52 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:h-64">
              <Image src={m.img} alt={photoAlt(m.img)} fill sizes="(max-width: 768px) 100vw, 45vw" quality={90} style={{ objectPosition: m.pos }} className="object-cover" />
            </div>
            <p className="text-right font-serif text-[clamp(1.4rem,1.8vw,1.75rem)] italic leading-snug text-crimson-2">{t(m.young)}</p>
            <p className="mt-4 border-t border-veil/20 pt-4 text-base leading-[1.7] text-mist">{t(m.agree)}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
