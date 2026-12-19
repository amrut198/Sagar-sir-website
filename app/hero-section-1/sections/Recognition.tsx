"use client";

import Image from "next/image";
import { stage } from "../../hero-section-2/sections/data";
import { Reveal, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const credentials = [
  { title: "Top 100 Impact Leader", sub: "2021" },
  { title: "President & Chief AI Officer", sub: "Comsense Technologies" },
  { title: "5,000+ Learners Enrolled", sub: "Across every course" },
  { title: "200M+ Professional", sub: "Across platforms" },
  { title: "Only Marathi SME Business Coach", sub: "Taught in simple Marathi" },
];

export default function Recognition() {
  const { t } = useLanguage();
  const [first, second] = stage.moments;

  return (
    <section id="recognition" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle index="04" label={t("Recognition")} script={t("A legacy of")} title={t("Global Recognition")} aside={<p className="max-w-sm text-ash">{t(stage.sub)}</p>} />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <Photo moment={first} large />
        </Reveal>
        <Reveal className="lg:col-span-5 lg:mt-24" delay={0.12}>
          <Photo moment={second} />
        </Reveal>
      </div>

      <Reveal className="mt-20" delay={0.1}>
        <ul className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {credentials.map((c, i) => (
            <li
              key={c.title}
              className={`border-b border-white/10 py-7 sm:px-5 lg:border-b-0 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l lg:border-l" : ""}`}
            >
              <span aria-hidden className="mb-4 block size-2.5 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
              <p className="font-display text-[1.55rem] uppercase leading-[1.02] text-bone">{t(c.title)}</p>
              <p className="mt-2 text-sm text-ash">{t(c.sub)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Photo({ moment, large = false }: { moment: (typeof stage.moments)[number]; large?: boolean }) {
  const { t } = useLanguage();
  return (
    <figure className="group relative">
      <div className="relative aspect-[1896/830] overflow-hidden rounded-[4px] ring-1 ring-white/10">
        <Image
          src={moment.src}
          alt={moment.alt}
          fill
          sizes={large ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
      <figcaption className="relative -mt-6 ml-5 inline-flex items-center gap-3 rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] px-5 py-3">
        <span aria-hidden className="size-2 bg-white" />
        <span className={`font-display uppercase leading-none text-bone ${large ? "text-[clamp(1.3rem,2vw,1.8rem)]" : "text-[clamp(1.1rem,1.6vw,1.45rem)]"}`}>
          {t(moment.caption)}
        </span>
      </figcaption>
    </figure>
  );
}
