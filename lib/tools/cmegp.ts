import { emi, numberError, onlyErrors, parseNumber, rupees, type Errors, type ToolLang } from "./core";

/** Limits and rates from the Maharashtra government resolution of 21 May 2025 and the portal FAQ. */
export const CMEGP_CHECKED = "23 December 2026";
export const CMEGP = {
  manufacturing: { ceiling: 10_000_000, counted: 5_000_000, classEightAbove: 1_000_000, workingCapital: 40 },
  service: { ceiling: 5_000_000, counted: 2_000_000, classEightAbove: 500_000, workingCapital: 60 },
  subsidy: { general: { urban: 15, rural: 25 }, special: { urban: 25, rural: 35 } },
  own: { general: 10, special: 5 },
  lockMonths: 36,
} as const;

export type CmegpValues = {
  unit: "manufacturing" | "service";
  area: "urban" | "rural";
  category: "general" | "special";
  cost: string;
  working: string;
  rate: string;
  years: string;
  age: "yes" | "no";
  classEight: "yes" | "no";
  isNew: "yes" | "no";
};

const names = {
  en: { cost: "the project cost", working: "the working capital, or 0", rate: "the interest rate", years: "the loan period" },
  mr: { cost: "प्रकल्पाचा खर्च", working: "खेळते भांडवल (नसेल तर 0)", rate: "व्याजदर", years: "कर्जाची मुदत" },
};
const unitMr = { manufacturing: "उत्पादन", service: "सेवा" };

export function checkCmegp(v: CmegpValues, lang: ToolLang = "en"): Errors<CmegpValues> {
  const mr = lang === "mr";
  const w = names[lang];
  const { ceiling } = CMEGP[v.unit];
  const errors: Errors<CmegpValues> = onlyErrors({
    cost: numberError(v.cost, w.cost, { min: 10_000, money: true }, lang),
    working: numberError(v.working, w.working, { money: true }, lang),
    rate: numberError(v.rate, w.rate, { max: 30 }, lang),
    years: numberError(v.years, w.years, { min: 3, max: 10 }, lang),
  });
  const cost = parseNumber(v.cost);
  if (!errors.cost && cost > ceiling) errors.cost = mr ? `CMEGP मध्ये ${unitMr[v.unit]} उद्योगासाठी जास्तीत जास्त ${rupees(ceiling)} चालतात.` : `CMEGP allows ${rupees(ceiling)} at most for a ${v.unit} unit.`;
  if (!errors.cost && !errors.working && parseNumber(v.working) >= cost) errors.working = mr ? "हे प्रकल्पाच्या खर्चापेक्षा कमी हवे. प्रकल्पाला काही मशीन किंवा साधनेही लागतात." : "This must be less than the project cost. A project needs some machines or equipment too.";
  return errors;
}

export function calculateCmegp(v: CmegpValues, lang: ToolLang = "en") {
  const mr = lang === "mr";
  const rule = CMEGP[v.unit];
  const cost = parseNumber(v.cost);
  const working = parseNumber(v.working);
  const rate = parseNumber(v.rate);
  const months = Math.round(parseNumber(v.years) * 12);
  const ownPercent = CMEGP.own[v.category];
  const subsidyPercent = CMEGP.subsidy[v.category][v.area];
  const own = (cost * ownPercent) / 100;
  const loan = cost - own;
  const counted = Math.min(cost, rule.counted);
  const subsidy = (counted * subsidyPercent) / 100;
  const repay = loan - subsidy;
  const fullEmi = emi(loan, rate, months);

  // The guidelines say that the bank charges no interest on the part of the loan that equals the deposited subsidy.
  let balance = loan;
  for (let i = 0; i < CMEGP.lockMonths; i++) balance = Math.max(0, balance + (Math.max(0, balance - subsidy) * rate) / 1200 - fullEmi);

  const problems: string[] = [];
  if (v.age === "no") problems.push(mr ? "अर्ज करण्यासाठी वय 18 किंवा जास्त हवे." : "You must be 18 or older to apply.");
  if (v.isNew === "no") problems.push(mr ? "CMEGP फक्त नवीन उद्योगासाठी आहे. चालू व्यवसाय वाढवण्यासाठी ती वापरता येत नाही." : "CMEGP is only for a new unit. An existing business cannot use it to expand.");
  if (v.classEight === "no" && cost > rule.classEightAbove) problems.push(mr ? `${rupees(rule.classEightAbove)} पेक्षा मोठ्या ${unitMr[v.unit]} प्रकल्पासाठी 8 वी पास असणे गरजेचे आहे.` : `For a ${v.unit} project above ${rupees(rule.classEightAbove)} you need to have passed class 8.`);
  const warnings: string[] = [];
  if (cost > rule.counted) warnings.push(mr ? `अनुदान तुमच्या खर्चातील पहिल्या ${rupees(rule.counted)} वरच मोजतात. बाकीच्या रकमेसाठी बँक कर्ज कसे देईल ते विचारा, कारण अधिकृत FAQ नुसार योजनेचे फायदे त्या रकमेपुरतेच आहेत.` : `The subsidy counts only the first ${rupees(rule.counted)} of your cost. Ask the bank how it will finance the rest, because the official FAQ limits scheme benefits to that amount.`);
  if ((working / cost) * 100 > rule.workingCapital) warnings.push(mr ? `खेळते भांडवल तुमच्या खर्चाच्या ${Math.round((working / cost) * 100)}% आहे. ${unitMr[v.unit]} उद्योगासाठी मर्यादा ${rule.workingCapital}% आहे.` : `Working capital is ${Math.round((working / cost) * 100)}% of your cost. The limit for a ${v.unit} unit is ${rule.workingCapital}%.`);

  return { cost, own, ownPercent, loan, counted, subsidy, subsidyPercent, repay, fullEmi, lowEmi: emi(repay, rate, months), leftAfterThreeYears: Math.max(0, balance - subsidy), months, problems, warnings };
}
