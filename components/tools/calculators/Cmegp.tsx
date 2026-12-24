"use client";

import { calculateCmegp, checkCmegp, type CmegpValues } from "@/lib/tools/cmegp";
import { count, percent, rupees, type ToolLang } from "@/lib/tools/core";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: CmegpValues = { unit: "manufacturing", area: "rural", category: "special", cost: "1000000", working: "250000", rate: "11", years: "7", age: "yes", classEight: "yes", isNew: "yes" };

const words = {
  en: {
    tool: "CMEGP subsidy calculator",
    unit: "What will the unit do?",
    make: "Make a product",
    service: "Service or agri-allied",
    area: "Where will it be?",
    areaHint: "Your DIC office can confirm if the place counts as rural.",
    rural: "Rural",
    urban: "Urban",
    category: "Your category",
    categoryHint: "Special: SC, ST, OBC, VJNT, women, minority, ex-servicemen and differently abled.",
    general: "General",
    special: "Special",
    cost: "Total project cost",
    costHint: "Machines, equipment, shed and working capital. Leave out the price of land.",
    working: "Working capital in that cost",
    workingHint: "Money for raw material, wages and bills for one cycle.",
    rate: "Bank interest rate",
    rateHint: "A sample rate. Ask your bank for its own.",
    perYear: "% a year",
    years: "Loan period",
    yearsHint: "The guidelines mention 3 to 7 years.",
    yearsUnit: "years",
    age: "Are you 18 or older?",
    classEight: "Have you passed class 8?",
    isNew: "Is it a new business?",
    project: "Project cost",
    loan: "Loan from the bank",
    later: "Subsidy, after 3 years",
    repay: "Loan you repay yourself, before interest",
    emi: "EMI on the full loan",
    left: "Loan left after 3 years, with the subsidy taken off",
    lowEmi: "EMI if the bank counts only your part",
    yes: "Yes",
    no: "No",
    ifSolved: "Subsidy, if you solve the points below",
    expected: "Subsidy you can expect",
    note: (rate: string, counted: string) => `${rate} of ${counted}. It stays in the bank for 3 years and is then taken off your loan.`,
    own: (share: number) => `Your own share (${share}%)`,
    share: (cost: string, own: string, loan: string, subsidy: string, emi: string, months: string) => `CMEGP estimate\nProject cost: ${cost}\nMy share: ${own}\nBank loan: ${loan}\nSubsidy: ${subsidy}\nEMI on the full loan: ${emi} for ${months} months\nThe DIC and the bank decide the final amounts.`,
    assume: "We assume that all EMIs start at once and are paid on time, and that the bank charges no interest on the subsidy part, as the guidelines say. Your bank may also give a few months before the first EMI.",
  },
  mr: {
    tool: "CMEGP अनुदान कॅल्क्युलेटर",
    unit: "उद्योगात काय करणार?",
    make: "वस्तू बनवणार",
    service: "सेवा किंवा शेतीपूरक",
    area: "उद्योग कुठे असेल?",
    areaHint: "जागा ग्रामीण धरतात का ते तुमचे DIC कार्यालय सांगू शकते.",
    rural: "ग्रामीण",
    urban: "शहरी",
    category: "तुमचा प्रवर्ग",
    categoryHint: "विशेष: SC, ST, OBC, VJNT, महिला, अल्पसंख्याक, माजी सैनिक आणि दिव्यांग.",
    general: "सर्वसाधारण",
    special: "विशेष",
    cost: "प्रकल्पाचा एकूण खर्च",
    costHint: "मशीन, साधने, शेड आणि खेळते भांडवल. जमिनीची किंमत धरू नका.",
    working: "त्या खर्चातील खेळते भांडवल",
    workingHint: "एका चक्रासाठी कच्चा माल, मजुरी आणि बिलांचे पैसे.",
    rate: "बँकेचा व्याजदर",
    rateHint: "हा नमुन्याचा दर आहे. तुमच्या बँकेचा दर विचारा.",
    perYear: "% दरवर्षी",
    years: "कर्जाची मुदत",
    yearsHint: "मार्गदर्शक सूचनांत 3 ते 7 वर्षे सांगितली आहेत.",
    yearsUnit: "वर्षे",
    age: "तुमचे वय 18 किंवा जास्त आहे का?",
    classEight: "तुम्ही 8 वी पास आहात का?",
    isNew: "हा नवीन व्यवसाय आहे का?",
    project: "प्रकल्पाचा खर्च",
    loan: "बँकेचे कर्ज",
    later: "अनुदान, 3 वर्षांनी",
    repay: "तुम्ही स्वतः फेडायचे कर्ज, व्याजाशिवाय",
    emi: "पूर्ण कर्जावरील EMI",
    left: "3 वर्षांनी उरलेले कर्ज, अनुदान वजा करून",
    lowEmi: "बँकेने फक्त तुमचा भाग धरला तर EMI",
    yes: "हो",
    no: "नाही",
    ifSolved: "खालील मुद्दे सोडवले तर अनुदान",
    expected: "अपेक्षित अनुदान",
    note: (rate: string, counted: string) => `${counted} चे ${rate}. ते 3 वर्षे बँकेत राहते आणि मग तुमच्या कर्जातून वजा होते.`,
    own: (share: number) => `तुमचा स्वतःचा हिस्सा (${share}%)`,
    share: (cost: string, own: string, loan: string, subsidy: string, emi: string, months: string) => `CMEGP अंदाज\nप्रकल्पाचा खर्च: ${cost}\nमाझा हिस्सा: ${own}\nबँकेचे कर्ज: ${loan}\nअनुदान: ${subsidy}\nपूर्ण कर्जावरील EMI: ${emi}, ${months} महिने\nअंतिम रक्कम DIC आणि बँक ठरवतात.`,
    assume: "सर्व EMI लगेच सुरू होतात आणि वेळेवर भरले जातात, आणि मार्गदर्शक सूचनांनुसार बँक अनुदानाच्या भागावर व्याज घेत नाही, असे आम्ही धरले आहे. पहिल्या EMI आधी तुमची बँक काही महिन्यांची सवलतही देऊ शकते.",
  },
};

export default function Cmegp({ lang = "en" }: { lang?: ToolLang }) {
  const w = words[lang];
  const form = useToolForm(sample, (v) => checkCmegp(v, lang));
  const v = form.values;
  const yesNo: { value: "yes" | "no"; label: string }[] = [{ value: "yes", label: w.yes }, { value: "no", label: w.no }];
  const r = form.valid ? calculateCmegp(v, lang) : null;

  return (
    <Calculator
      label={w.tool}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <ChoiceField label={w.unit} value={v.unit} onChange={(x) => form.set("unit", x)} options={[{ value: "manufacturing", label: w.make }, { value: "service", label: w.service }]} />
          <ChoiceField label={w.area} hint={w.areaHint} value={v.area} onChange={(x) => form.set("area", x)} options={[{ value: "rural", label: w.rural }, { value: "urban", label: w.urban }]} />
          <ChoiceField label={w.category} hint={w.categoryHint} value={v.category} onChange={(x) => form.set("category", x)} options={[{ value: "general", label: w.general }, { value: "special", label: w.special }]} />
          <NumberField {...form.bind("cost")} label={w.cost} hint={w.costHint} prefix="₹" />
          <NumberField {...form.bind("working")} label={w.working} hint={w.workingHint} prefix="₹" />
          <NumberField {...form.bind("rate")} label={w.rate} hint={w.rateHint} suffix={w.perYear} />
          <NumberField {...form.bind("years")} label={w.years} hint={w.yearsHint} suffix={w.yearsUnit} />
          <ChoiceField label={w.age} value={v.age} onChange={(x) => form.set("age", x)} options={yesNo} />
          <ChoiceField label={w.classEight} value={v.classEight} onChange={(x) => form.set("classEight", x)} options={yesNo} />
          <ChoiceField label={w.isNew} value={v.isNew} onChange={(x) => form.set("isNew", x)} options={yesNo} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={r?.problems.length ? w.ifSolved : w.expected}
          value={r ? rupees(r.subsidy) : ""}
          note={r && w.note(percent(r.subsidyPercent), rupees(r.counted))}
          share={r ? `${w.share(rupees(r.cost), rupees(r.own), rupees(r.loan), rupees(r.subsidy), rupees(r.fullEmi), count(r.months))}\n${SITE_URL}/tools/cmegp-subsidy-calculator` : ""}
        >
          {r && (
            <>
              {[...r.problems, ...r.warnings].length > 0 && (
                <ul className="mt-5 space-y-2 border-l-2 border-crimson pl-4 text-base leading-relaxed text-bone">
                  {[...r.problems, ...r.warnings].map((m) => <li key={m}>{m}</li>)}
                </ul>
              )}
              <Rows
                rows={[
                  { label: w.project, value: rupees(r.cost) },
                  { label: w.own(r.ownPercent), value: rupees(r.own) },
                  { label: w.loan, value: rupees(r.loan) },
                  { label: w.later, value: `−${rupees(r.subsidy)}` },
                  { label: w.repay, value: rupees(r.repay), strong: true },
                ]}
              />
              <Rows
                rows={[
                  { label: w.emi, value: rupees(r.fullEmi), strong: true },
                  { label: w.left, value: rupees(r.leftAfterThreeYears) },
                  { label: w.lowEmi, value: rupees(r.lowEmi) },
                ]}
              />
              <p className="mt-4 text-sm leading-relaxed text-mist">{w.assume}</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
