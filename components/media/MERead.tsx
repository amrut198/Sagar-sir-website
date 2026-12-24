"use client";

import { useLanguage } from "@/app/i18n";
import { motion } from "motion/react";
import { useRise } from "@/components/mentorship/MT";

const news = [
  { head: "A company that began among old colleagues", text: "Sagar studied computer science at Pune University and worked with IBM in the USA and the UK for about ten years. In 2014 he and a group of former IBM professionals started Comsense Technologies. It now has more than 100 clients and works in five countries. This will suit readers who follow founders from Maharashtra’s smaller towns." },
  { head: "Learning business in your own language", text: "Most business courses in India are taught in English. What changes when a shop owner in Buldhana can learn pricing and cash flow in the language they think in? Learners mention the language again and again in their reviews of his courses." },
  { head: "AI and the neighbourhood shop", text: "His company works in AI every day, and the people he teaches run small businesses. That puts him in a good position to say which tools a kirana shop or a tiffin service can use now, and which ones it can safely ignore." },
  { head: "Leaving a job at the right time", text: "Many Marathi professionals in Pune and Mumbai want to start something and stay where they are. Sagar made that move himself. So did his podcast guest Vinod Jadhav, who resigned after thirteen years." },
  { head: "What small owners need from policy", text: "He heads AI and IT at MEDC, is a charter member of TiE Pune and co-convenes the Global Entrepreneurs Forum. He also works with individual owners. Ask him what the policy discussions miss." },
  { head: "Forts, food stores and planning", text: "In one podcast episode he and Prathmesh Rane talk about Shivaji Maharaj’s forts as a lesson in planning, supplies and leadership. It is an unusual way into a business story for a Marathi audience." },
];

/* 9. Story notes: six short briefs set like a newspaper page, three columns with thin rules between them. */
export function MENotes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Background to the story ideas")} className="pt-14 lg:pt-20">
      <motion.div {...rise(0, 30)} className="gutter">
        <h2 className="border-y border-veil/20 py-4 font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-none tracking-wide text-bone">{t("Background to Those Six Stories")}</h2>
        <div className="mt-7 gap-12 [column-rule:1px_solid_color-mix(in_oklab,var(--veil)_15%,transparent)] md:columns-2 lg:columns-3">
          {news.map((n) => (
            <article key={n.head} className="mb-9 break-inside-avoid">
              <h3 className="font-serif text-[1.65rem] leading-[1.12] text-bone">{t(n.head)}</h3>
              <p className="mt-2.5 text-base leading-[1.7] text-mist">{t(n.text)}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
