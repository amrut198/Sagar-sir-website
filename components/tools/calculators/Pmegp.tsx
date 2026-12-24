"use client";

import { percent, rupees, type ToolLang } from "@/lib/tools/core";
import { calculatePmegp, checkPmegp, type PmegpValues } from "@/lib/tools/pmegp";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: PmegpValues = { unit: "new", sector: "manufacturing", area: "rural", category: "general", region: "plain", cost: "1800000", rate: "11", years: "7" };

const words = {
  en: {
    tool: "PMEGP subsidy and loan calculator",
    unit: "What is the loan for?",
    newUnit: "A new unit",
    second: "Second loan to expand",
    sector: "Type of work",
    manufacturing: "Manufacturing",
    service: "Service or business",
    region: "Where is the unit?",
    regionHint: "Hill states and the north-east get a higher rate on the second loan.",
    plain: "Other states",
    hill: "Hill state or north-east",
    area: "Where will the unit be?",
    village: "Village",
    city: "City or town",
    category: "Your category",
    categoryHint: "Special covers women, SC, ST, OBC, minorities, ex-servicemen, transgender persons, persons with disability, and units in aspirational districts, the north-east, and hill and border areas.",
    general: "General",
    special: "Special",
    cost: "Project cost",
    costHint: "Machines, shed or rent, and working capital. Leave out the price of land.",
    rate: "Bank interest rate",
    rateHint: "11% is only a sample. Ask your branch for its rate.",
    perYear: "% a year",
    years: "Loan period",
    yearsUnit: "years",
    answer: "Subsidy, if your file is approved",
    bank: "Bank finance",
    emi: "EMI on the full bank finance",
    left: "Loan left after three years",
    adjusted: "Left after the subsidy is adjusted",
    note: (rate: string, cost: string) => `That is ${rate} of ${cost}. The bank keeps it in a deposit for three years. It does not come into your hand.`,
    share: (cost: string, own: string, bank: string, subsidy: string, emi: string) => `PMEGP estimate\nProject cost: ${cost}\nMy share: ${own}\nBank finance: ${bank}\nSubsidy, if approved: ${subsidy}\nEMI: ${emi} a month`,
    own: (share: string) => `Your own share (${share})`,
    month: (emi: string) => `${emi} a month`,
    over: (limit: string) => `Your project is above ${limit}. The subsidy is counted only up to that amount. The bank may finance the rest without a subsidy.`,
    short: "With this loan period, less than the subsidy is left to repay after three years. Ask the bank how it would adjust the subsidy, or try a longer period.",
    marks: (score: number) => `Your application needs at least ${score} marks out of 100.`,
    class8: "You must also have passed Class 8 for a project of this size.",
    careful: "We charge interest on the full loan, so this is the careful estimate. ComplyKart, a private website that quotes the guidelines, says the bank charges no interest on the subsidy part while it is in the deposit. Your real EMI can then be lower. Any months without an EMI at the start are not counted here.",
  },
  mr: {
    tool: "PMEGP अनुदान आणि कर्ज कॅल्क्युलेटर",
    unit: "कर्ज कशासाठी हवे आहे?",
    newUnit: "नवीन उद्योग",
    second: "व्यवसाय वाढवण्यासाठी दुसरे कर्ज",
    sector: "कामाचा प्रकार",
    manufacturing: "उत्पादन",
    service: "सेवा किंवा व्यवसाय",
    region: "उद्योग कुठे आहे?",
    regionHint: "डोंगराळ राज्ये आणि ईशान्य भारताला दुसऱ्या कर्जावर जास्त दर मिळतो.",
    plain: "इतर राज्ये",
    hill: "डोंगराळ राज्य किंवा ईशान्य भारत",
    area: "उद्योग कुठे असेल?",
    village: "गाव",
    city: "शहर",
    category: "तुमचा प्रवर्ग",
    categoryHint: "विशेष प्रवर्गात महिला, SC, ST, OBC, अल्पसंख्याक, माजी सैनिक, तृतीयपंथी आणि दिव्यांग व्यक्ती येतात. तसेच आकांक्षित जिल्हे, ईशान्य भारत, डोंगराळ आणि सीमावर्ती भागांतील उद्योगही.",
    general: "सर्वसाधारण",
    special: "विशेष",
    cost: "प्रकल्पाचा खर्च",
    costHint: "मशीन, शेड किंवा भाडे, आणि खेळते भांडवल. जमिनीची किंमत धरू नका.",
    rate: "बँकेचा व्याजदर",
    rateHint: "11% हा फक्त नमुना आहे. तुमच्या शाखेचा दर विचारा.",
    perYear: "% दरवर्षी",
    years: "कर्जाची मुदत",
    yearsUnit: "वर्षे",
    answer: "फाइल मंजूर झाली तर अनुदान",
    bank: "बँकेचे कर्ज",
    emi: "पूर्ण बँक कर्जावरील EMI",
    left: "तीन वर्षांनी उरलेले कर्ज",
    adjusted: "अनुदान वळते झाल्यावर उरलेले",
    note: (rate: string, cost: string) => `हे ${cost} चे ${rate} आहे. बँक ते तीन वर्षे ठेवीत ठेवते. ते तुमच्या हातात येत नाही.`,
    share: (cost: string, own: string, bank: string, subsidy: string, emi: string) => `PMEGP अंदाज\nप्रकल्पाचा खर्च: ${cost}\nमाझा हिस्सा: ${own}\nबँकेचे कर्ज: ${bank}\nमंजूर झाले तर अनुदान: ${subsidy}\nEMI: दरमहा ${emi}`,
    own: (share: string) => `तुमचा स्वतःचा हिस्सा (${share})`,
    month: (emi: string) => `दरमहा ${emi}`,
    over: (limit: string) => `तुमचा प्रकल्प ${limit} पेक्षा मोठा आहे. अनुदान त्या रकमेपर्यंतच मोजतात. बाकीच्या रकमेसाठी बँक अनुदानाशिवाय कर्ज देऊ शकते.`,
    short: "या मुदतीत तीन वर्षांनी अनुदानापेक्षाही कमी कर्ज उरते. अनुदान कसे वळते करणार ते बँकेला विचारा किंवा जास्त मुदत टाकून पहा.",
    marks: (score: number) => `तुमच्या अर्जाला 100 पैकी किमान ${score} गुण लागतात.`,
    class8: "एवढ्या मोठ्या प्रकल्पासाठी 8 वी पास असणेही गरजेचे आहे.",
    careful: "आम्ही पूर्ण कर्जावर व्याज धरले आहे, म्हणून हा सावध अंदाज आहे. मार्गदर्शक सूचनांचा हवाला देणारी ComplyKart ही खासगी वेबसाइट सांगते की, अनुदान ठेवीत असताना त्या भागावर बँक व्याज घेत नाही. मग तुमचा खरा EMI कमी असू शकतो. सुरुवातीचे EMI नसलेले महिने इथे धरलेले नाहीत.",
  },
};

export default function Pmegp({ lang = "en" }: { lang?: ToolLang }) {
  const w = words[lang];
  const form = useToolForm(sample, (v) => checkPmegp(v, lang));
  const v = form.values;
  const second = v.unit === "second";
  const r = form.valid ? calculatePmegp(v) : null;

  return (
    <Calculator
      label={w.tool}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <ChoiceField label={w.unit} value={v.unit} onChange={(x) => form.set("unit", x)} options={[{ value: "new", label: w.newUnit }, { value: "second", label: w.second }]} />
          <ChoiceField label={w.sector} value={v.sector} onChange={(x) => form.set("sector", x)} options={[{ value: "manufacturing", label: w.manufacturing }, { value: "service", label: w.service }]} />
          {second ? (
            <ChoiceField label={w.region} hint={w.regionHint} value={v.region} onChange={(x) => form.set("region", x)} options={[{ value: "plain", label: w.plain }, { value: "hill", label: w.hill }]} />
          ) : (
            <>
              <ChoiceField label={w.area} value={v.area} onChange={(x) => form.set("area", x)} options={[{ value: "rural", label: w.village }, { value: "urban", label: w.city }]} />
              <ChoiceField label={w.category} hint={w.categoryHint} value={v.category} onChange={(x) => form.set("category", x)} options={[{ value: "general", label: w.general }, { value: "special", label: w.special }]} />
            </>
          )}
          <NumberField {...form.bind("cost")} label={w.cost} hint={w.costHint} prefix="₹" />
          <NumberField {...form.bind("rate")} label={w.rate} hint={w.rateHint} suffix={w.perYear} />
          <NumberField {...form.bind("years")} label={w.years} suffix={w.yearsUnit} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={w.answer}
          value={r ? rupees(r.subsidy) : ""}
          note={r && w.note(percent(r.subsidyRate), rupees(r.eligibleCost))}
          share={r ? `${w.share(rupees(r.cost), rupees(r.own), rupees(r.bank), rupees(r.subsidy), rupees(r.emi))}\n${SITE_URL}/tools/pmegp-subsidy-calculator` : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: w.cost, value: rupees(r.cost) },
                  { label: w.own(percent(r.ownRate)), value: rupees(r.own) },
                  { label: w.bank, value: rupees(r.bank) },
                  { label: w.emi, value: w.month(rupees(r.emi)), strong: true },
                  { label: w.left, value: rupees(r.balanceAtLockIn) },
                  { label: w.adjusted, value: rupees(r.balanceAfterSubsidy), strong: true },
                ]}
              />
              {r.overLimit && <p className="mt-4 text-base leading-relaxed text-bone">{w.over(rupees(r.limit))}</p>}
              {r.balanceAtLockIn < r.subsidy && <p className="mt-4 text-base leading-relaxed text-bone">{w.short}</p>}
              {r.score && <p className="mt-4 text-base leading-relaxed text-mist">{w.marks(r.score)}{r.needsClass8 && ` ${w.class8}`}</p>}
              <p className="mt-4 text-sm leading-relaxed text-mist">{w.careful}</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
