"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const head = "mt-8 break-after-avoid font-display text-[1.9rem] leading-none tracking-wide text-bone first:mt-0";
const para = "mt-3 text-base leading-[1.75] text-mist";

/* 7. The long version: a magazine article in columns, with a drop cap, a photo in the text and one line pulled out. */
export function ABArticle() {
  const { rise } = useRise();
  return (
    <section aria-label="My story in full" className="pt-16 lg:pt-24">
      <SectionHeading kicker="If you have five minutes" title="The Longer Story" />
      <motion.div {...rise(0, 40)} className="gutter">
        <p className="max-w-4xl font-serif text-[clamp(1.5rem,2.4vw,2.3rem)] leading-[1.25] text-bone">People often ask how someone from Junnar ended up running a technology company and teaching business in Marathi. This is how it happened.</p>
        <div className="mt-9 gap-10 md:columns-2 lg:columns-3 lg:gap-12">
          <h3 className={head}>Junnar and Pune</h3>
          <p className={`${para} first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.75] first-letter:text-crimson-2`}>
            Junnar is a taluka town in Pune district, and I grew up there. In a town that size everyone knows whose son you are and what your father does. Business there runs on relationships. People buy from someone they trust, and they remember who treated them fairly.
          </p>
          <p className={para}>I went to Pune University for computer science, first BCS and then MCS. In 2003 I wrote textbooks with a few co-authors for MCS students, and Vision Publication printed them. Writing for students is humbling. You find out very quickly which sentences they understand and which ones you only liked the sound of.</p>
          <h3 className={head}>The IBM years</h3>
          <p className={para}>After that came IBM, for about ten years, in the USA and the UK. The company also paid for my Executive MBA at Steinbeis in Germany. I learned things there that a small business rarely gets to see: how work is written down so that it carries on when someone is on leave, and how a team decides with numbers when people disagree.</p>
          <p className={para}>I also learned what I did not know. I could work well inside a big system that somebody else had built. Building one from nothing was a different skill, and I did not have it yet.</p>
          <figure className="my-7 break-inside-avoid">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/10">
              <Image src="/images/gallery/podcast-01.webp" alt="Sagar Babar with podcast guests Vikram Gaikwad and Ankush Asbe" fill sizes="(max-width: 768px) 130vw, 45vw" quality={90} className="object-cover object-[25%_50%]" />
            </div>
            <figcaption className="mt-2 text-sm text-mist">After a podcast recording with Vikram Gaikwad and Ankush Asbe.</figcaption>
          </figure>
          <h3 className={head}>Leaving a good job</h3>
          <p className={para}>By then I had what many families hope for: a job in a global company, work in two countries and an MBA the company had paid for. In 2014 a group of us, all from IBM, left that path and started Comsense Technologies.</p>
          <p className={para}>In a job, the salary arrives on a fixed date and you do not think about where it came from. When it is your company, somebody has to earn it first. You start to look at a client, a price and an unpaid invoice in a new way.</p>
          <p className={para}>If you have a job and a business idea in your notebook, please do not copy my route blindly. Test the idea with paying customers while your salary is still coming in.</p>
          <h3 className={head}>Building Comsense</h3>
          <p className={para}>Today Comsense has more than 100 clients. They come to us for data, Salesforce, marketing technology and AI, and we work in India, the USA, Germany, Singapore and South Africa.</p>
          <p className={para}>The company taught me what no job had: how to hire, how to sell to people who have never heard of you, and how to manage cash for months when payments are late. So when an owner tells me the business is running but no money stays in hand, I first ask who owes them, and since when. That is why Business 1.0 has a full module on cash flow.</p>
          <blockquote className="my-8 break-inside-avoid border-l-2 border-crimson-2 pl-5 font-serif text-[1.7rem] italic leading-tight text-bone">Most owners I meet already work hard enough. Nobody ever showed them how to price their work.</blockquote>
          <h3 className={head}>Why I began teaching</h3>
          <p className={para}>Whenever I went home, or met owners at events in Pune, Nashik and Kolhapur, I heard the same problems. These were people running shops, workshops, farms and home kitchens. They knew their trade well and had never been taught pricing, hiring or cash flow.</p>
          <p className={para}>I started with videos on YouTube and Instagram. The courses came next, and then the mentorship batches. I still run Comsense, and I record the lessons and lead the mentorship sessions myself.</p>
        </div>
      </motion.div>
    </section>
  );
}

const changes = [
  { name: "Mindset", text: "At first she calls it extra income from the kitchen. I ask her to treat it as a business with customers, costs and a future. The question she takes home is simple: what would this look like with 100 customers?" },
  { name: "Foundation", text: "Next we work out what one tiffin really costs, with the gas, the packaging and her own time included. She finds she has been charging too little. She corrects the price, then registers under Udyam and with FSSAI so that offices can order from her." },
  { name: "Execution", text: "Then she fixes one routine for the week. On Monday she collects payments, on Wednesday she plans the menu, and on Saturday she sends a message to old customers. It is ordinary work, and it gets done every week." },
];

/* 8. How he teaches: one wide photo of a tiffin with the example written under it in three plain columns. */
export function ABMethod() {
  const { rise } = useRise();
  return (
    <section aria-label="How I teach" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Mindset, Foundation, Execution" title="How I Teach, With One Example" aside={<p className="max-w-md text-base leading-relaxed text-mist">Think of a woman in Nashik who cooks for 25 regular customers. She is a made-up example, and the changes come in this order.</p>} />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative h-56 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-80 lg:h-[24rem]">
          <Image src="/images/women/tiffin.webp" alt="A steel tiffin plate with roti, vegetables and chutney" fill sizes="96vw" quality={90} className="object-cover object-[50%_55%]" />
        </motion.div>
        <div className="mt-7 grid gap-8 lg:mt-9 lg:grid-cols-3 lg:gap-12">
          {changes.map((c, k) => (
            <motion.div key={c.name} {...rise(k * 0.08)}>
              <h3 className="font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-none tracking-wide text-crimson-2">{c.name}</h3>
              <p className="mt-3 text-base leading-[1.75] text-mist">{c.text}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-bone">I teach in this order for a reason. It is hard to keep a routine for a business you do not take seriously yet, and even a good routine cannot save a price that is too low. All my courses follow the same three steps. Business 1.0 covers them for the whole business, and the other courses go deeper into one part, such as selling or the business model. In the mentorship we work through them on your own numbers.</p>
      </div>
    </section>
  );
}
