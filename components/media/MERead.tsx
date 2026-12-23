"use client";

import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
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
  const { rise } = useRise();
  return (
    <section aria-label="Background to the story ideas" className="pt-14 lg:pt-20">
      <motion.div {...rise(0, 30)} className="gutter">
        <h2 className="border-y border-veil/20 py-4 font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-none tracking-wide text-bone">Background to Those Six Stories</h2>
        <div className="mt-7 gap-12 [column-rule:1px_solid_color-mix(in_oklab,var(--veil)_15%,transparent)] md:columns-2 lg:columns-3">
          {news.map((n) => (
            <article key={n.head} className="mb-9 break-inside-avoid">
              <h3 className="font-serif text-[1.65rem] leading-[1.12] text-bone">{n.head}</h3>
              <p className="mt-2.5 text-base leading-[1.7] text-mist">{n.text}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

const offers = [
  { name: "Business 1.0", price: "₹999", what: "A Marathi course you take at your own pace. It has 15 modules, from choosing an idea to cash flow and sales, with worksheets and templates." },
  { name: "Sales & Marketing", price: "₹2,999", what: "A Marathi course on finding customers and selling to them, including how to answer objections." },
  { name: "Business Canvas", price: "₹499", what: "A short course on putting a business model on one page." },
  { name: "LinkedIn Playbook", price: "₹1,999", what: "Selling to other businesses through a personal profile. It can be refunded within 7 days." },
  { name: "Ultimate Business Bundle", price: "₹3,499", what: "Business 1.0, Sales & Marketing and Business Canvas together." },
  { name: "6-month mentorship", price: "By application", what: "A small batch with six sessions, one-on-one time in each, and a review call every week." },
  { name: "Growth community", price: "Free", what: "A WhatsApp community for business owners." },
];

const guests = [
  ["Prathmesh Rane", "Business lessons from Shivaji Maharaj’s forts"],
  ["Ashish Achlerkar", "From Nagar to a business in the USA"],
  ["Atul Shirodkar", "Building a real estate business as a first-generation owner"],
  ["Sunil Kulkarni", "Fidel Softech and working with Japan"],
  ["Sundeep Waslekar", "From Maharashtra to global influence"],
  ["Dr. Prasad Pradhaan", "Taking a company from ₹1 crore to ₹1,000 crore"],
  ["Vinod Jadhav", "Thirteen years in a job, then his own business"],
];

/* 10. Reference: what he offers and whom he has interviewed, as two plain ledgers of different widths. */
export function MEReference() {
  const { rise } = useRise();
  return (
    <section aria-label="Courses and podcast, for reference" className="pt-16 lg:pt-24">
      <SectionHeading kicker="For your reference" title="His Courses and His Podcast" aside={<p className="max-w-md text-base leading-relaxed text-mist">Writers often need one accurate line about what he offers, so here it is for each course. The prices are from the course platform in December 2026. Please check the courses page before you print one, because prices can change.</p>} />
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <motion.dl {...rise()}>
          {offers.map((o) => (
            <div key={o.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-t border-veil/15 py-4">
              <dt className="text-lg font-semibold leading-snug text-bone">{o.name}</dt>
              <dd className="font-display text-2xl leading-none tracking-wide text-crimson-2">{o.price}</dd>
              <dd className="col-span-2 max-w-2xl text-base leading-relaxed text-mist">{o.what}</dd>
            </div>
          ))}
        </motion.dl>
        <motion.div {...rise(0.1)}>
          <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-bone">Conversations That Matter</h3>
          <p className="mt-3 text-base leading-[1.7] text-mist">This is his own Marathi interview show. He talks to people who have built something themselves, and most of the time goes into how they did it. The conversations usually last about an hour. These are some of the early guests.</p>
          <ul className="mt-5">
            {guests.map(([name, topic]) => (
              <li key={name} className="border-t border-veil/15 py-3">
                <span className="block text-base font-semibold text-bone">{name}</span>
                <span className="block text-base leading-snug text-mist">{topic}</span>
              </li>
            ))}
          </ul>
          <Link href="/podcast" className="mt-3 inline-flex min-h-11 items-center text-base font-bold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            See every conversation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
