"use client";

import { count, percent, rupees, showDate, type ToolLang } from "@/lib/tools/core";
import { calculateInterest, checkInterest, type InterestValues } from "@/lib/tools/interest";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, DateField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: InterestValues = { principal: "50000", unit: "per100", rate: "2", from: "2026-01-10", to: "2026-12-23", type: "simple", rest: "monthly", count: "months", date1: "", paid1: "", date2: "", paid2: "", date3: "", paid3: "" };

const words = {
  en: {
    tool: "Interest calculator", principal: "Amount given", principalHint: "The money that was lent or borrowed.",
    unit: "How is the interest rate told to you?", per100: "₹ per ₹100 a month", yearly: "% a year",
    ratePer100: "Rupees on ₹100 for one month", ratePer100Hint: "Write 2 if the person says “two rupees interest”.", rateYearly: "Interest for one year", rateYearlyHint: "The rate that a bank or society gives you.", perMonth: "₹ a month", perYear: "% a year",
    from: "Date the money was given", to: "Calculate up to", today: "Today",
    type: "Type of interest", simple: "Simple", compound: "Compound", typeHint: "Simple interest stays on the first amount. Compound interest is added to the balance.",
    rest: "Add the interest to the balance", monthly: "Every month", everyYear: "Every year",
    count: "Count the days as", months: "Full months, and 30 days for a part month", actual: "Real days in a year of 365",
    payments: "Money paid back in between (optional)", paymentsHint: "Each payment covers the interest due on that day first. The rest reduces the amount given.", payDate: (n: number) => `Date of payment ${n}`, payAmount: (n: number) => `Amount of payment ${n}`,
    interest: "Total interest", note: (days: string, months: string) => `For ${days} days, counted as ${months} months.`, given: "Amount given", rate: "Rate", rateValue: (a: string, b: string) => `₹${a} per ₹100 a month (${b} a year)`, total: "Amount and interest", paid: "Paid back", left: "Still to pay",
    steps: "See the working step by step", caption: "How the balance changes", head: ["Period", "Balance", "Interest", "Paid", "New balance"], span: (a: string, b: string) => `${a} to ${b}`,
    share: "Interest calculation", path: "/tools/interest-calculator",
  },
  mr: {
    tool: "व्याज कॅल्क्युलेटर", principal: "मूळ रक्कम (मुद्दल)", principalHint: "जेवढे पैसे दिले किंवा घेतले ती रक्कम.",
    unit: "व्याजदर कसा सांगितला आहे?", per100: "शेकडा, दरमहा", yearly: "टक्के, दरवर्षी",
    ratePer100: "₹100 वर एका महिन्याचे व्याज", ratePer100Hint: "“दोन रुपये शेकडा” असेल तर 2 लिहा.", rateYearly: "एका वर्षाचा व्याजदर", rateYearlyHint: "बँक किंवा पतसंस्था सांगते तो दर.", perMonth: "₹ दरमहा", perYear: "% दरवर्षी",
    from: "पैसे दिल्याची तारीख", to: "कोणत्या तारखेपर्यंत व्याज काढायचे?", today: "आज",
    type: "व्याजाचा प्रकार", simple: "सरळ व्याज", compound: "चक्रवाढ व्याज", typeHint: "सरळ व्याज फक्त मुद्दलावर लागते. चक्रवाढ व्याजात व्याजावरही व्याज लागते.",
    rest: "व्याज मुद्दलात कधी मिळवायचे?", monthly: "दर महिन्याला", everyYear: "दर वर्षाला",
    count: "दिवस कसे मोजायचे?", months: "पूर्ण महिने, उरलेले दिवस 30 च्या हिशोबाने", actual: "प्रत्यक्ष दिवस, 365 च्या हिशोबाने",
    payments: "मध्ये परत दिलेले पैसे (असतील तर)", paymentsHint: "परत दिलेल्या पैशातून आधी त्या दिवसापर्यंतचे व्याज वळते होते. उरलेली रक्कम मुद्दलातून कमी होते.", payDate: (n: number) => `${n}. परत दिल्याची तारीख`, payAmount: (n: number) => `${n}. परत दिलेली रक्कम`,
    interest: "एकूण व्याज", note: (days: string, months: string) => `${days} दिवस, म्हणजे हिशोबासाठी ${months} महिने.`, given: "मूळ रक्कम", rate: "व्याजदर", rateValue: (a: string, b: string) => `₹${a} शेकडा दरमहा (वर्षाला ${b})`, total: "मुद्दल आणि व्याज", paid: "परत दिले", left: "अजून द्यायचे",
    steps: "पूर्ण हिशोब पहा", caption: "रक्कम कशी बदलत गेली", head: ["कालावधी", "आधीची रक्कम", "व्याज", "परत दिले", "नवी रक्कम"], span: (a: string, b: string) => `${a} ते ${b}`,
    share: "व्याजाचा हिशोब", path: "/mr/tools/interest-calculator",
  },
};

const payments = [["date1", "paid1"], ["date2", "paid2"], ["date3", "paid3"]] as const;

export default function Interest({ lang = "en" }: { lang?: ToolLang }) {
  const w = words[lang];
  const form = useToolForm(sample, (v) => checkInterest(v, lang));
  const v = form.values;
  const r = form.valid ? calculateInterest(v) : null;
  const day = (d: number) => showDate(d, lang);
  const per100 = v.unit === "per100";
  // A date without an amount (or the other way round) blocks the answer, so its message shows at once.
  const pair = (key: (typeof payments)[number][number], partner: (typeof payments)[number][number]) => ({ ...form.bind(key), error: v[partner] ? form.errors[key] : form.bind(key).error });

  return (
    <Calculator
      label={w.tool}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <NumberField {...form.bind("principal")} label={w.principal} hint={w.principalHint} prefix="₹" />
          <ChoiceField label={w.unit} value={v.unit} onChange={(x) => form.set("unit", x)} options={[{ value: "per100", label: w.per100 }, { value: "yearly", label: w.yearly }]} />
          <NumberField {...form.bind("rate")} label={per100 ? w.ratePer100 : w.rateYearly} hint={per100 ? w.ratePer100Hint : w.rateYearlyHint} suffix={per100 ? w.perMonth : w.perYear} />
          <DateField {...form.bind("from")} label={w.from} />
          <DateField {...form.bind("to")} label={w.to} todayLabel={w.today} />
          <ChoiceField label={w.type} hint={w.typeHint} value={v.type} onChange={(x) => form.set("type", x)} options={[{ value: "simple", label: w.simple }, { value: "compound", label: w.compound }]} />
          {v.type === "compound" && <ChoiceField label={w.rest} value={v.rest} onChange={(x) => form.set("rest", x)} options={[{ value: "monthly", label: w.monthly }, { value: "yearly", label: w.everyYear }]} />}
          <ChoiceField label={w.count} value={v.count} onChange={(x) => form.set("count", x)} options={[{ value: "months", label: w.months }, { value: "actual", label: w.actual }]} />
          <details>
            <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">{w.payments}</summary>
            <p className="text-sm leading-snug text-mist">{w.paymentsHint}</p>
            {payments.map(([date, paid], i) => (
              <div key={date} className="mt-5 grid items-end gap-4 sm:grid-cols-2">
                <DateField {...pair(date, paid)} label={w.payDate(i + 1)} />
                <NumberField {...pair(paid, date)} label={w.payAmount(i + 1)} prefix="₹" />
              </div>
            ))}
          </details>
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={w.interest}
          value={r ? rupees(r.interest) : ""}
          note={r && w.note(count(r.days), count(r.months))}
          share={r ? [w.share, `${w.given}: ${rupees(r.principal)}`, `${w.rate}: ${w.rateValue(count(r.per100), percent(r.yearly, 2))}`, w.span(day(r.from), day(r.to)), `${w.interest}: ${rupees(r.interest)}`, `${w.total}: ${rupees(r.total)}`, ...(r.paid ? [`${w.paid}: ${rupees(r.paid)}`, `${w.left}: ${rupees(r.left)}`] : []), `${SITE_URL}${w.path}`].join("\n") : ""}
        >
          {r && (
            <Rows
              rows={[
                { label: w.given, value: rupees(r.principal) },
                { label: w.rate, value: w.rateValue(count(r.per100), percent(r.yearly, 2)) },
                { label: w.interest, value: rupees(r.interest) },
                { label: w.total, value: rupees(r.total), strong: !r.paid },
                ...(r.paid ? [{ label: w.paid, value: rupees(r.paid) }, { label: w.left, value: rupees(r.left), strong: true }] : []),
              ]}
            />
          )}
        </Answer>
      }
      below={r && r.steps.length > 0 && (
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">{w.steps}</summary>
          <Table caption={w.caption} head={w.head} rows={r.steps.map((s) => [w.span(day(s.from), day(s.to)), rupees(s.opening), rupees(s.interest), rupees(s.paid), rupees(s.closing)])} />
        </details>
      )}
    />
  );
}
