"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const habits = [
  { head: "Watch with your own business in mind", note: "Think of your own shop, kitchen or office.", text: "Before you press play, think of your own place and the problem you had there this week. A video on credit makes more sense when you are picturing the three customers who still owe you money. Without that, it is easy to nod along and change nothing." },
  { head: "Stop when something fits", note: "You will not remember it at the end.", text: "Pause the moment you hear something that applies to you. Many people wait for the video to finish and then try to recall what struck them. By then the next video has already started playing." },
  { head: "Write one line", note: "Example: “We give 30 days’ credit to everyone, even new customers.”", text: "Do not write a summary of the video. Write one sentence about your own business. If you cannot think of one, the video was probably not for you today, and that is fine. Choose another." },
  { head: "Change one thing within a week", note: "Even a small change counts.", text: "Use that one line to make one change, and note down what happened. You may ask new customers for an advance, or raise the price of one item. If it works, keep it. If it does not, you have learned that for very little money." },
];

/* 7. After the video: a page of reading with short notes in the margin beside each paragraph. */
export function VIHabits() {
  const { rise } = useRise();
  return (
    <section aria-label="How to get more from a short video" className="pt-16 lg:pt-24">
      <SectionHeading kicker="The next ten minutes" title="What to Do After You Watch" aside={<p className="max-w-md text-base leading-relaxed text-mist">Most videos are forgotten by evening. The ten minutes after one ends decide whether you will use it.</p>} />
      <div className="gutter">
        {habits.map((h, k) => (
          <motion.div key={h.head} {...rise(0, 24)} className="grid gap-3 pb-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)] lg:gap-10 lg:pb-12">
            <p className="font-serif text-xl italic leading-snug text-crimson-2 max-lg:order-3 lg:border-r lg:border-veil/15 lg:pr-8 lg:text-right">{k % 2 ? "" : h.note}</p>
            <div className="lg:col-start-2">
              <h3 className="font-display text-[clamp(2rem,2.8vw,2.8rem)] leading-none tracking-wide text-bone">{h.head}</h3>
              <p className="mt-3 text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">{h.text}</p>
            </div>
            <p className="font-serif text-xl italic leading-snug text-crimson-2 lg:border-l lg:border-veil/15 lg:pl-8">{k % 2 ? h.note : ""}</p>
          </motion.div>
        ))}
        <p className="max-w-3xl text-base leading-[1.75] text-bone lg:mx-auto lg:text-lg">It helps to watch with somebody: your partner, your husband or wife, or the person who handles your sales. Afterwards ask each other, “Is this true for us?” That talk is often more useful than the video. Come back to the same video after six months as well. The cash-flow one sounds different when you have a single counter and when you have three employees, a loan and two large customers on credit.</p>
      </div>
    </section>
  );
}

const staff = [
  "Pick two or three videos that suit the person’s work. Someone at the counter needs the one on selling. Someone who does deliveries needs to hear about dealing with customers.",
  "Watch the first one together. Then ask what they would do differently in your shop, and let them talk before you do.",
  "Let them watch the rest on their own, and discuss one point at the next team meeting.",
  "Write down whatever you agree as a simple rule. Otherwise it stays something they once watched.",
];

/* 8. Training staff: a photo cut on a slant, the steps beside it and one worked example underneath. */
export function VIStaff() {
  const { rise } = useRise();
  return (
    <section aria-label="Train your staff with these videos" className="pt-16 lg:pt-24">
      <SectionHeading kicker="For your team" title="Train New Staff With Them" />
      <div className="grid gap-7 lg:grid-cols-2 lg:gap-0">
        <motion.div {...rise(0, 40)} className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[34rem]">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar at the office with his team" fill sizes="(max-width: 1024px) 96vw, 70vw" quality={90} className="object-cover object-[30%_20%] lg:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]" />
        </motion.div>
        <div className="gutter lg:pl-4">
          <p className="max-w-xl text-base leading-[1.75] text-mist">Training a new person usually means explaining the same things again and again. Short Marathi videos can take some of that load off you. This is a simple way to do it.</p>
          <ol className="mt-5 max-w-xl list-decimal space-y-3 pl-5 text-base leading-relaxed text-bone marker:font-bold marker:text-crimson-2">
            {staff.map((s) => (
              <li key={s} className="pl-2">
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-xl border-t border-veil/15 pt-5 text-base leading-[1.75] text-mist">
            <strong className="text-bone">An example.</strong> A tiffin service in Thane has three delivery staff. On a slow afternoon each of them watches one video on customer service. At the briefing next morning they agree on two rules: call the customer if a delivery will be more than fifteen minutes late, and bring back the empty containers on the same trip. The video took ten minutes, and the two rules are still in use.
          </p>
        </div>
      </div>
    </section>
  );
}

const formats = [
  { name: "YouTube videos", best: "One problem and one thing to try", time: "A few minutes" },
  { name: "Instagram reels", best: "Quick reminders about money, mistakes and mindset", time: "Under a minute" },
  { name: "Podcast", best: "Long stories from people who have built something", time: "Usually about an hour" },
  { name: "Courses", best: "The whole method in order, with worksheets", time: "Business 1.0 is about 3 hours" },
  { name: "Mentorship", best: "Guidance on your own business and numbers", time: "Six months" },
];

/* 9. Which format for what: a plain table, then the signs that a video will not be enough. */
export function VIFormats() {
  const { rise } = useRise();
  return (
    <section aria-label="Videos, podcast, courses and mentorship" className="pt-16 lg:pt-24">
      <SectionHeading kicker="What each one is for" title="Video, Podcast or Course?" />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full border-collapse text-left text-base text-mist max-sm:block">
          <thead className="max-sm:sr-only">
            <tr className="border-b-2 border-crimson-2 text-bone">
              <th scope="col" className="py-3 pr-6 font-semibold">Format</th>
              <th scope="col" className="py-3 pr-6 font-semibold">Good for</th>
              <th scope="col" className="py-3 font-semibold">Time it takes</th>
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {formats.map((f) => (
              <tr key={f.name} className="border-b border-veil/15 max-sm:block max-sm:py-4">
                <th scope="row" className="py-5 pr-6 text-lg font-semibold text-bone max-sm:block max-sm:py-0">{f.name}</th>
                <td className="py-5 pr-6 max-sm:block max-sm:py-1">{f.best}</td>
                <td className="py-5 max-sm:block max-sm:py-0">{f.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-bone">Why the videos are short</h3>
            <p className="mt-3 text-base leading-[1.75] text-mist">A shop owner rarely has a free afternoon for a seminar. There is a short break after lunch, or the time before the shutters go up, and a video on one problem fits there. Problems also arrive one at a time, usually on a day when you are already busy. After an hour on “success” you may not know what to do in the morning. After ten minutes on cash flow, you know which customer to call first.</p>
          </div>
          <div>
            <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-bone">When a video is not enough</h3>
            <p className="mt-3 text-base leading-[1.75] text-mist">A video cannot see your accounts. If you have watched several on the same problem and it keeps coming back, you need more help than a video can give. The same is true when sales are falling, staff are leaving and cash is short all together, or when you are about to take a loan, open a second outlet or bring in a partner.</p>
            <p className="mt-3 text-base leading-[1.75] text-mist">
              Start with{" "}
              <Link href="/courses/which-course" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
                the course that matches your problem
              </Link>
              . If the business is larger and the trouble is with people and systems, look at{" "}
              <Link href="/mentorship" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
                the mentorship
              </Link>
              .
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-veil/15 pt-6 text-base leading-[1.75] text-mist">
          <strong className="text-bone">Is there a problem you want explained in Marathi?</strong> Write to contact@sagarbabar.com in two or three lines. Mention what business you run and which city you are in, so that the example in the video can be close to yours. We keep this page ourselves, and we add a video to it once we have checked what it is about.
        </p>
      </motion.div>
    </section>
  );
}

const month = [
  "A stationery shop owner near a college in Kolhapur follows the four-week plan. In the first week he lists everyone who owes him money. Three schools have still not paid for bulk orders from last term, and he had stopped thinking about them.",
  "In the second week he writes down what customers ask before they buy. He notices that his staff never mention the photocopy and binding service to students who come in for notebooks.",
  "He spends the third week calling old customers, and in the fourth he decides what to work on next: collecting on time, and telling every notebook customer about the binding. He did not need to put any new money into the shop for either of them.",
];

/* 10. The plan in one shop: a short story between two rules, straight after the four weeks. */
export function VIShop() {
  const { rise } = useRise();
  return (
    <section aria-label="The four-week plan in one shop" className="pt-10 lg:pt-14">
      <motion.div {...rise(0, 30)} className="gutter">
        <div className="mx-auto max-w-4xl border-y border-veil/15 py-8 lg:py-12">
          <h3 className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-[0.95] tracking-wide text-bone">How One Month Went in a Stationery Shop</h3>
          <p className="mt-1 text-base text-mist">A made-up example</p>
          {month.map((m) => (
            <p key={m} className="mt-4 text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">
              {m}
            </p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
