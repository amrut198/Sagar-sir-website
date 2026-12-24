"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { byId } from "./data";
import { useEpisode } from "./POTop";

const notes = [
  { id: "C-20CxAVJwI", text: "Most of us first saw these forts on a school trip. Prathmesh Rane looks at them the way a business owner would: why this hill, how the food and water were stored, and who was trusted with what. Listen to it if you enjoy history and want a fresh way to think about planning. While you listen, ask yourself which resource your own business must secure before anything else gets built." },
  { id: "N7OJhneW2BA", text: "Ashish Achlerkar’s journey runs from Ahilyanagar to a business in the USA. It is a good one for people working outside India who still think about starting something of their own, and for anyone curious about what building abroad really takes. Think about which of your habits from home would help you in a new market, and which would slow you down." },
  { id: "MNBSxvriNJg", text: "Atul Shirodkar was born in a slum and went on to build a real estate business, the first in his family to do so. Send this one to anybody who believes business is only for families that already have one. A good question to sit with afterwards is what your own background has given you that someone from a comfortable home might not have." },
  { id: "Th8L-mwMXKM", text: "Sunil Kulkarni leads Fidel Softech, a listed company, and much of our conversation is about working with Japan. If you run a service or technology business, listen for how he talks about demanding clients. What would have to change in your quality, your paperwork or your communication before a client like that would trust you?" },
  { id: "c_7NsnEfHLU", text: "Sundeep Waslekar is known for his work on questions much larger than one company. This is the episode to choose when you want a break from daily problems and a wider view of where Maharashtra stands. He may leave you thinking about a decision you are making this year that will still matter ten years from now." },
  { id: "KmK1s3d32Gc", text: "Dr. Prasad Pradhaan talks about taking a company from ₹1 crore to ₹1,000 crore. It suits owners who have crossed their first crore and wonder what has to change next. Make a list while you listen: which decisions still come only to you, and which of them could somebody else take from tomorrow?" },
  { id: "WWqDrADNlZE", text: "Vinod Jadhav spent thirteen years in a job and never let go of the idea of running his own business. If you are in a job today and quietly planning your exit, start here. Work out what would need to be true, in your savings and in your test business, before you hand in the letter." },
];

/* 7. Listening notes: running text that wraps around round portraits, left and right in turn. */
export function PONotes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const { play } = useEpisode();
  return (
    <section aria-label={t("Listening notes")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="The early episodes" title="Notes Before You Listen" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("What each conversation is about, who it will help, and one question to keep in mind.")}</p>} />
      <div className="gutter gap-16 lg:columns-2">
        {notes.map((n, k) => {
          const e = byId(n.id)!;
          return (
            <motion.article key={n.id} {...rise(0, 30)} className="mb-10 break-inside-avoid after:clear-both after:block lg:mb-14">
              <div className={`relative size-32 overflow-hidden rounded-full ring-2 ring-crimson-2/60 [shape-outside:circle(50%)] sm:size-40 ${k % 2 ? "float-right mb-2 ml-5" : "float-left mb-2 mr-5"}`}>
                <Image src={`/images/podcast-guests/round-${n.id}.webp`} alt={photoAlt(`/images/podcast-guests/round-${n.id}.webp`)} fill sizes="200px" quality={90} className="object-cover" />
              </div>
              <h3 className="font-display text-[clamp(1.9rem,2.5vw,2.5rem)] leading-none tracking-wide text-bone">{t(e.name)}</h3>
              <p className="mt-2.5 text-base leading-[1.75] text-mist">{t(n.text)}</p>
              <button type="button" onClick={() => play(n.id)} className="mt-2 inline-flex min-h-11 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
                <Play className="size-4 fill-current" aria-hidden /> {t("Play,")} {e.len}
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

const themes = [
  { head: "Starting with very little", text: "Atul Shirodkar and Vinod Jadhav both began when conditions were far from ideal. So did Ganesh Nibe, who once sold sugarcane juice, and Shubham Rode, who sold watermelons by the road." },
  { head: "Building away from home", text: "Ashish Achlerkar in the USA and Sunil Kulkarni with Japan show how long it takes to earn trust in a place where nobody knows your name." },
  { head: "Growing past the founder", text: "At some point the owner cannot do everything alone. Dr. Prasad Pradhaan’s conversation is about that stage, and anyone past their first crore will recognise it." },
  { head: "Thinking beyond this year", text: "Prathmesh Rane’s forts and Sundeep Waslekar’s wider view both pull you away from today’s orders. It is useful to listen to one of them in a week when you feel buried in work." },
];

/* 8. Why Marathi, and the four subjects: a cross of four texts with Sagar's portrait where the lines meet. */
export function POThemes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why a Marathi business podcast")} className="pt-6 lg:pt-10">
      <SectionHeading kicker="Why it is in Marathi" title="What We Keep Coming Back To" />
      <div className="gutter">
        <div className="max-w-4xl text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">
          <p>{t("Language changes what people say. A founder who is careful in English on a panel will often speak openly in Marathi, about the family’s doubts, the loan that nearly went wrong, and the first customer who came from the same village. A new owner needs to hear those parts.")}</p>
          <p className="mt-4">{t("A kirana owner in Beed should not have to translate every idea before using it. And when the story comes from someone in your own state, it is easier to believe that you could do something similar. There is a lot of business content in Marathi now, but long conversations with people who have built companies are still few. Across the ones we have recorded so far, four subjects return often. You can also listen in this order: how people start, how they build in a new place, how they grow, and how they think about the long run.")}</p>
        </div>
        <div className="relative mt-10 grid gap-9 lg:mt-14 lg:grid-cols-2 lg:gap-0">
          {themes.map((x, k) => (
            <motion.div key={x.head} {...rise((k % 2) * 0.1)} className={`border-veil/15 ${k % 2 ? "lg:border-l lg:pl-40" : "lg:pr-40"} ${k < 2 ? "lg:border-b lg:pb-16" : "lg:pt-16"}`}>
              <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-bone">{t(x.head)}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-mist">{t(x.text)}</p>
            </motion.div>
          ))}
          <div className="absolute left-1/2 top-1/2 hidden size-52 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full ring-8 ring-ink lg:block">
            <Image src="/images/course-sales-marketing.webp" alt="Sagar Babar, host of the podcast" fill sizes="240px" quality={90} className="object-cover object-[50%_10%]" />
          </div>
        </div>
      </div>
    </section>
  );
}

const day = [
  { when: "On the way to work", text: "Play the first twenty minutes and just enjoy the story. You do not need to write anything down." },
  { when: "The slow hour after lunch", text: "Carry on from where you stopped. When something reminds you of your own shop or office, note the time on your phone." },
  { when: "The evening walk", text: "Finish the episode. Go back to the part you marked and hear it once more." },
  { when: "Before you sleep", text: "Write one idea in your own words, then turn it into one job for this week. It can be small: a phone call, a price check, a talk with your team." },
  { when: "A week later", text: "Look at what you wrote. Did you do it, and did anything change? If it helped, choose the next episode." },
];

/* 9. Listening in a busy day: five moments strung on one line, the text hanging from it at different heights. */
export function PODay() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Listening on a busy day")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="No free hour?" title="Split It Over Your Day" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Few owners can sit for an hour and listen. One episode over a day or two works just as well, and you can speed up the slow parts.")}</p>} />
      <ol className="gutter relative grid gap-7 lg:grid-cols-5 lg:gap-6">
        <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-crimson-2 lg:block" />
        {day.map((d, k) => (
          <motion.li key={d.when} {...rise(k * 0.07)} className="border-l-2 border-crimson-2 pl-5 lg:border-l-0 lg:pl-0">
            <span aria-hidden className="hidden w-px bg-crimson-2 lg:block" style={{ height: `${[1.5, 5.5, 3, 7, 2][k]}rem` }} />
            <h3 className="text-lg font-semibold leading-snug text-bone lg:mt-3">{t(d.when)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(d.text)}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
