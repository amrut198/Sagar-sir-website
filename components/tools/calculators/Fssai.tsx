"use client";

import { count, rupees, type ToolLang } from "@/lib/tools/core";
import { businesses, businessLabel, calculateFssai, checkFssai, type Business, type FssaiValues } from "@/lib/tools/fssai";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: FssaiValues = { business: "home", turnover: "600000", premises: "1", states: "one", years: "5" };

const words = {
  en: {
    tool: "FSSAI licence and fee finder",
    business: "What is your food business?",
    businessHint: "Choose the closest one. Two different activities can need two entries.",
    turnover: "Yearly food sales",
    turnoverHint: "Total sales in a year, not profit. For a new business, use a fair guess.",
    states: "Where do you work?",
    one: "One state",
    more: "Two or more states",
    premises: "Number of premises",
    premisesHint: "Kitchens, shops, godowns or factories that need the same licence.",
    places: "places",
    years: "Years to plan for",
    yearsHint: "The fee is counted for every year.",
    yearsUnit: "years",
    need: "You need",
    feeOne: "Government fee for one place",
    head: "Head office licence (Central)",
    totalOne: "Total for one year",
    time: "Expected time",
    share: (business: string, name: string, fee: string, years: string, total: string) => `FSSAI for: ${business}\nYou need: ${name}\nGovernment fee: ${fee} a year\nFor ${years} ${years === "1" ? "year" : "years"}: ${total}`,
    year: (fee: string) => `${fee} a year`,
    totalFor: (years: string) => `Total for ${years} ${years === "1" ? "year" : "years"}`,
    papers: "Papers to keep ready",
    only: "This is the government fee only. The portal may ask for more papers for your kind of food.",
  },
  mr: {
    tool: "FSSAI परवाना आणि फी शोधा",
    business: "तुमचा खाद्य व्यवसाय कोणता?",
    businessHint: "सर्वात जवळचा प्रकार निवडा. दोन वेगळ्या कामांसाठी दोन नोंदी लागू शकतात.",
    turnover: "खाद्यपदार्थांची वार्षिक विक्री",
    turnoverHint: "वर्षाची एकूण विक्री, नफा नाही. नवीन व्यवसायासाठी योग्य अंदाज लिहा.",
    states: "तुम्ही कुठे काम करता?",
    one: "एक राज्य",
    more: "दोन किंवा जास्त राज्ये",
    premises: "जागांची संख्या",
    premisesHint: "ज्यांना हाच परवाना लागतो अशी किचन, दुकाने, गोदामे किंवा कारखाने.",
    places: "जागा",
    years: "किती वर्षांचा हिशोब?",
    yearsHint: "फी प्रत्येक वर्षासाठी मोजली जाते.",
    yearsUnit: "वर्षे",
    need: "तुम्हाला लागेल",
    feeOne: "एका जागेची सरकारी फी",
    head: "मुख्य कार्यालयाचा परवाना (केंद्रीय)",
    totalOne: "एका वर्षाचे एकूण",
    time: "अपेक्षित वेळ",
    share: (business: string, name: string, fee: string, years: string, total: string) => `FSSAI कशासाठी: ${business}\nलागणारी नोंदणी किंवा परवाना: ${name}\nसरकारी फी: वर्षाला ${fee}\n${years} ${years === "1" ? "वर्षासाठी" : "वर्षांसाठी"}: ${total}`,
    year: (fee: string) => `वर्षाला ${fee}`,
    totalFor: (years: string) => `${years} ${years === "1" ? "वर्षाचे" : "वर्षांचे"} एकूण`,
    papers: "तयार ठेवायची कागदपत्रे",
    only: "ही फक्त सरकारी फी आहे. तुमच्या पदार्थांच्या प्रकारानुसार पोर्टल आणखी कागदपत्रे मागू शकते.",
  },
};

export default function Fssai({ lang = "en" }: { lang?: ToolLang }) {
  const w = words[lang];
  const form = useToolForm(sample, (v) => checkFssai(v, lang));
  const r = form.valid ? calculateFssai(form.values, lang) : null;
  const title = businessLabel(form.values.business, lang);
  const options = (Object.keys(businesses) as Business[]).map((value) => ({ value, label: businessLabel(value, lang) }));

  return (
    <Calculator
      label={w.tool}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <SelectField label={w.business} hint={w.businessHint} value={form.values.business} onChange={(v) => form.set("business", v)} options={options} />
          <NumberField {...form.bind("turnover")} label={w.turnover} hint={w.turnoverHint} prefix="₹" />
          <ChoiceField label={w.states} value={form.values.states} onChange={(v) => form.set("states", v)} options={[{ value: "one", label: w.one }, { value: "more", label: w.more }]} />
          <NumberField {...form.bind("premises")} label={w.premises} hint={w.premisesHint} suffix={w.places} />
          <NumberField {...form.bind("years")} label={w.years} hint={w.yearsHint} suffix={w.yearsUnit} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={w.need}
          value={r?.name ?? ""}
          note={r?.reason}
          share={r ? `${w.share(title, r.name, rupees(r.yearly), count(r.years), rupees(r.total))}\n${SITE_URL}/tools/fssai-fee-calculator` : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: w.feeOne, value: w.year(rupees(r.fee)) },
                  ...(r.premises > 1 ? [{ label: w.premises, value: count(r.premises) }] : []),
                  ...(r.headOffice ? [{ label: w.head, value: w.year(rupees(r.headOffice)) }] : []),
                  { label: w.totalOne, value: rupees(r.yearly) },
                  { label: w.totalFor(count(r.years)), value: rupees(r.total), strong: true },
                  { label: w.time, value: r.time },
                ]}
              />
              <p className="mt-5 text-base font-semibold text-bone">{w.papers}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-mist marker:text-crimson-2">{r.documents.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className="mt-4 text-sm leading-relaxed text-mist">{w.only}</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
