"use client";

import { useEffect, useId, useState } from "react";
import Link from "@/components/shared/SiteLink";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { ChoiceField } from "@/components/tools/ui";
import { dataOf, sampleValues, type Lang, type Template } from "@/lib/templates/model";
import { quotation } from "../defs/quotation";
import Paper from "../Paper";
import { templateBySlug, templateGroups, templates } from "../registry";
import { setShopName, useShopName } from "../shopName";
import { loaders } from "./loaders";

const paperLang = (t: Template, lang: Lang): Lang => (t.langs.includes(lang) ? lang : "en");
function blocksOf(t: Template, shop: string, reading: Lang, blank = false) {
  const lang = paperLang(t, reading);
  const values = sampleValues(t, lang);
  if (shop) t.fields.filter((f) => f.shop).forEach((f) => (values.fields[f.key] = shop));
  return t.build(dataOf(t, values, lang, blank), lang);
}

/* 1. Hero: the visitor types a shop name on the left, and it appears on a real quotation that runs off the lower edge of the screen. */
export function TPHero() {
  const { lang, t } = useLanguage();
  const shop = useShopName();
  const id = useId();
  return (
    <section aria-labelledby="templates-title" className="relative overflow-hidden border-b border-veil/15">
      <div className="gutter grid gap-10 pt-28 lg:min-h-[min(50rem,100svh)] lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:items-center lg:gap-16 lg:pt-24">
        <div className="lg:pb-16">
          <h1 id="templates-title" className="flex items-center gap-3 text-sm font-semibold text-crimson-2"><span aria-hidden className="h-px w-8 bg-crimson-2" /> {t("Free business templates in Marathi and English")}</h1>
          <p className="hero-line mt-4 font-display text-[clamp(3.4rem,8vw,7.4rem)] uppercase leading-[0.84] tracking-wide text-bone">{t("Your name on")} <span className="font-serif text-[0.86em] normal-case italic tracking-normal text-crimson-2">{t("every")}</span> {t("paper")}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist">{t("Free business templates in Marathi and English. Write your shop’s name once, choose a quotation, a bill, a project report or a letter, and download it ready to use in Word, Excel or PDF.")}</p>
          <div className="mt-8 max-w-md">
            <label htmlFor={id} className="block text-base font-semibold text-bone">{t("What is your business called?")}</label>
            <input id={id} type="text" value={shop} maxLength={60} autoComplete="organization" placeholder={t("Patil Kirana Stores")} onChange={(e) => setShopName(e.target.value)} className="mt-2 min-h-14 w-full rounded-lg border border-veil/30 bg-ink-2 px-4 text-lg text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
            <p className="mt-2 text-sm text-mist">{t("It stays in this browser. We do not receive it.")}</p>
          </div>
          <a href="#all-templates" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("See all {n} templates").replace("{n}", String(templates.length))} <ArrowDown className="size-4" aria-hidden /></a>
        </div>
        <div aria-hidden className="relative h-[22rem] overflow-hidden sm:h-[28rem] lg:h-[min(46rem,calc(100svh-6rem))] lg:self-end">
          <div className="absolute inset-x-0 top-0 rounded-t-lg bg-white ring-1 ring-veil/15 [container-type:inline-size]"><Paper blocks={blocksOf(quotation, shop.trim(), lang)} lang={lang} className="p-6 sm:p-10" /></div>
        </div>
      </div>
    </section>
  );
}

/* 2. All templates: a plain list by need. The paper you point at is shown full size beside it, filled or blank. */
export function TPFinder() {
  const { lang, t: tr } = useLanguage();
  const shop = useShopName().trim();
  const [slug, setSlug] = useState("quotation-format");
  const [blank, setBlank] = useState(false);
  const [loaded, setLoaded] = useState<Record<string, Template>>({ "quotation-format": quotation });
  const info = templateBySlug(slug);
  const t = loaded[slug];

  useEffect(() => {
    if (loaded[slug]) return;
    let on = true;
    loaders[slug]().then((d) => on && setLoaded((x) => ({ ...x, [slug]: d })));
    return () => {
      on = false;
    };
  }, [slug, loaded]);

  return (
    <section id="all-templates" aria-label={tr("All templates")} className="scroll-mt-16 py-14 sm:py-20">
      <SectionHeading kicker={tr("{n} templates").replace("{n}", String(templates.length))} title="What do you need today?" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{tr("Every paper has a filled sample and a blank copy. Open one, change the sample to your details, and download it.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          {templateGroups.map((g) => (
            <section key={g.id} aria-labelledby={`tg-${g.id}`} className="mb-9">
              <h3 id={`tg-${g.id}`} className="border-b-2 border-bone pb-2 text-lg font-semibold text-bone">{tr(g.title)}</h3>
              <ul>
                {templates.filter((x) => x.group === g.id).map((x) => (
                  <li key={x.slug} className="border-b border-veil/15">
                    <Link href={`/templates/${x.slug}`} onMouseEnter={() => setSlug(x.slug)} onFocus={() => setSlug(x.slug)} className="group flex items-center justify-between gap-5 py-4">
                      <span>
                        <span className={`block text-lg font-semibold leading-snug transition-colors ${slug === x.slug ? "text-bone lg:text-crimson-2" : "text-bone group-hover:text-crimson-2"}`}>{tr(x.name)}</span>
                        <span className="mt-0.5 block text-base leading-relaxed text-mist">{tr(x.short)}</span>
                        <span className="mt-1 block text-sm text-mist">{x.formats.join(", ")}. {tr(x.marathi ? "English and Marathi" : "English")}</span>
                      </span>
                      <ArrowRight aria-hidden className="size-5 shrink-0 text-crimson-2 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <div className="flex items-end justify-between gap-6">
              <ChoiceField label={tr(info.name)} value={blank ? "blank" : "filled"} onChange={(v) => setBlank(v === "blank")} options={[{ value: "filled", label: tr("Filled sample") }, { value: "blank", label: tr("Blank") }]} />
              <Link href={`/templates/${slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep">{tr("Fill and download")} <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <div tabIndex={0} role="region" aria-label={`${tr(info.name)}, ${tr("preview")}`} data-lenis-prevent className="mt-5 h-[calc(100vh-13rem)] min-h-[26rem] overflow-auto rounded-lg bg-white ring-1 ring-veil/15">
              {t && <div className={t.landscape ? "min-w-[56rem]" : ""}><Paper blocks={blocksOf(t, shop, lang, blank)} lang={paperLang(t, lang)} className="p-9" /></div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
