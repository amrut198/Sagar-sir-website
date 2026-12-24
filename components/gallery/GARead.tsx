"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";

const rooms = [
  { img: "satara-04", pos: "50% 50%", title: "At a workshop", tilt: "lg:-rotate-2", text: "Shop owners, people about to start, and students when a college hosts the day. Everyone works on a real problem of their own, with pen and paper. You learn a method, and there is somebody to correct you when you get stuck." },
  { img: "mea-02", pos: "50% 40%", title: "At a meetup", tilt: "lg:rotate-1 lg:mt-14", text: "A smaller group and a looser plan. There is usually a short talk, and then people start talking to each other. A tiffin owner may sit next to an HR consultant who solved the same problem last year." },
  { img: "conclave-05", pos: "50% 25%", title: "At a forum", tilt: "lg:-rotate-1 lg:mt-4", text: "Founders from different cities and countries, with panels on funding, trade and partnerships. Sagar is a co-convenor of the Global Entrepreneurs Forum, so many of the stage photos here come from its events." },
  { img: "reci-07", pos: "50% 75%", title: "At a college", tilt: "lg:rotate-2 lg:mt-10", text: "Students, teachers and the incubation team. Some of these visits have grown into longer programmes where students learn how to test a business idea before they finish their degree." },
];

/* 8. Who comes: four white-bordered prints laid out at small angles, with the note written on the border of each one. */
export function GARooms() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Who you will meet at each kind of event")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Four kinds of rooms" title="Who Will Be Sitting Next to You?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("People often ask if a workshop is meant for someone like them. Look at the faces. Most of them run small businesses or are planning one.")}</p>} />
      <ul className="gutter grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {rooms.map((r, k) => (
          <motion.li key={r.title} {...rise(k * 0.07, 40)}>
            <article className={`rounded-sm bg-paper p-3 pb-6 text-[#0b0a0d] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-black/10 transition duration-500 hover:rotate-0 ${r.tilt}`}>
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-square">
                <Image src={`/images/gallery/${r.img}.webp`} alt={photoAlt(`/images/gallery/${r.img}.webp`)} fill sizes="(max-width: 640px) 96vw, 45vw" quality={90} style={{ objectPosition: r.pos }} className="object-cover" />
              </div>
              <h3 className="mt-4 px-2 font-serif text-3xl italic leading-none">{t(r.title)}</h3>
              <p className="mt-3 px-2 text-base leading-[1.65] text-black/80">{t(r.text)}</p>
            </article>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const carry = [
  { pos: "0% 50%", head: "Bring your rough numbers", text: ["Take the sales of the last three months, your main monthly expenses, and the amount customers owe you. Nobody will ask you to show them. You will need them when the exercise starts, because an exercise done with imaginary numbers teaches you very little.", "Also think about your regular customer. Who buys from you most often, and why do they come to you? If you cannot say it in one line, you have already found your first job."] },
  { pos: "50% 50%", head: "Sit away from your friends", text: ["It is comfortable to sit with the person you came with. You will learn more next to a stranger from another trade. A garment shop and a software freelancer have the same trouble collecting money, and each has tried things the other has never thought of.", "Ask one question before you leave, even a small one. The rest of the hall is probably wondering about the same thing."] },
  { pos: "100% 50%", head: "Do one thing on Monday", text: ["Most of us come home from an event full of energy, and by Wednesday the shop has taken over again. Choose one small action on the way home. If you learned to track daily sales, start the one-page sheet on Monday morning.", "If the same problem comes back after a few months, another event will not solve it. A course or the mentorship will give you more time on it."] },
];

/* 9. Getting more from the day: one photo of the hall cut into three frames, each frame opening its own note. */
export function GACarry() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to get more from a workshop")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="If you plan to come" title="Make the Day Worth the Travel" />
      <div className="gutter grid gap-9 lg:grid-cols-3 lg:gap-3">
        {carry.map((c, k) => (
          <motion.article key={c.head} {...rise(k * 0.08, 40)}>
            <div className={`relative h-52 overflow-hidden ring-1 ring-white/10 sm:h-72 lg:h-[24rem] ${k === 0 ? "lg:rounded-l-2xl" : k === 2 ? "lg:rounded-r-2xl" : ""} max-lg:rounded-2xl`}>
              <Image src="/images/gallery/satara-02.webp" alt={k === 1 ? "A full hall of students in Satara, seen from the stage" : photoAlt("/images/gallery/satara-02.webp")} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: c.pos }} className="object-cover" />
            </div>
            <div className="lg:pr-8">
              <h3 className="mt-5 text-xl font-semibold leading-snug text-bone lg:text-2xl">{t(c.head)}</h3>
              {c.text.map((para) => (
                <p key={para} className="mt-3 text-base leading-[1.75] text-mist">{t(para)}</p>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const frames = ["conclave-06", "satara-12", "reci-06", "conclave-10", "mea-07", "reci-04", "visit-01", "conclave-09"];
const care = [
  ["We prefer the whole room", "Photos of a group at work tell you more than a face. We use a close photo of one participant only if that person agrees."],
  ["Your figures stay private", "If a worksheet with somebody’s sales or cash can be read in a photo, we do not publish it, or we blur the numbers."],
  ["Children need a guardian’s consent", "At college events we keep the camera on the adults who took part."],
  ["Captions say only what we know", "Each photo carries the event and the place when we can confirm them. If you notice a wrong city, name or year, tell us and we will correct it."],
];

/* 10. How photos are chosen: a black contact sheet with two frames ringed in crimson, and the four rules beside it. */
export function GACare() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How we take and use photos")} className="pt-16 lg:pt-24">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <motion.div {...rise(0, 40)} className="grid grid-cols-2 gap-x-2 gap-y-5 rounded-lg bg-[#07070a] p-3 py-5 ring-1 ring-white/10 sm:grid-cols-4 sm:p-5 lg:grid-cols-2 lg:gap-x-4 lg:p-6">
          {frames.map((f, k) => (
            <div key={f} className="relative aspect-[3/2]">
              <Image src={`/images/gallery/${f}.webp`} alt={photoAlt(`/images/gallery/${f}.webp`)} fill sizes="(max-width: 1024px) 55vw, 30vw" quality={90} className="object-cover" />
              {(k === 2 || k === 5) && <span aria-hidden className={`absolute -inset-2 rounded-[50%] border-[3px] border-[#ff3d5a] ${k === 2 ? "-rotate-3" : "rotate-2"}`} />}
            </div>
          ))}
        </motion.div>
        <motion.div {...rise(0.1)}>
          <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide text-bone">{t("How We Choose Which Photos to Show")}</h2>
          <p className="mt-4 text-base leading-[1.75] text-mist">{t("The people in these photos run businesses in their own towns, and their customers may see this page. So we follow a few rules.")}</p>
          <dl className="mt-6 space-y-5">
            {care.map(([k, v]) => (
              <div key={k}>
                <dt className="text-lg font-semibold leading-snug text-bone">{t(k)}</dt>
                <dd className="mt-1 text-base leading-[1.7] text-mist">{t(v)}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* 11. For colleges: a walk through a lab fills the frame, and the text sits in a notch cut from its lower corner. */
export function GAHost() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Bring a session to your college")} className="pt-16 lg:pt-24">
      <motion.div {...rise(0, 40)} className="gutter relative">
        <div className="relative h-72 overflow-hidden rounded-2xl sm:h-[28rem] lg:h-[46rem]">
          <Image src="/images/gallery/reci-06.webp" alt="Visitors walking through a college lab with students at work" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover object-[50%_35%]" />
        </div>
        <div className="mt-6 bg-ink lg:absolute lg:-bottom-0.5 lg:right-[calc(var(--gutter)-2px)] lg:mt-0 lg:w-[56%] lg:rounded-tl-3xl lg:pl-12 lg:pt-10">
          <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.8rem)] leading-[0.9] tracking-wide text-bone">{t("Bring a Session to Your College")}</h2>
          <p className="mt-4 text-base leading-[1.75] text-mist">{t("Many good business ideas in Maharashtra come from places far from Pune and Mumbai. If you teach, run an incubation centre or lead a trade association, you can invite Sagar to speak to your people in Marathi.")}</p>
          <p className="mt-3 text-base leading-[1.75] text-mist">{t("Tell us your city, the month you have in mind, how many people will come and what they already know about business. A talk of one hour works well for a large hall. If you want students to plan something on paper, keep half a day and a smaller group.")}</p>
          <Link href="/speaking" className="mt-5 inline-flex min-h-12 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-8 hover:text-crimson-2">
            {t("See how to invite him")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
