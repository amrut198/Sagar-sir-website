"use client";

import { count, percent, rupees, shortDate, showDate, type ToolLang } from "@/lib/tools/core";
import { calculateMsme, checkMsme, type MsmeValues } from "@/lib/tools/msme-interest";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, DateField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const shortMarathi = (day: number) => new Intl.DateTimeFormat("mr-IN-u-nu-latn", { day: "numeric", month: "short", year: "2-digit", timeZone: "UTC" }).format(day * 86_400_000);
const sample: MsmeValues = { amount: "200000", accepted: "2026-07-01", agreement: "yes", days: "30", until: "2026-12-23" };

const words = {
  en: {
    tool: "MSME interest calculator",
    amount: "Unpaid amount",
    amountHint: "The bill amount that the buyer still owes you.",
    accepted: "Date the buyer accepted the goods",
    acceptedHint: "Usually the delivery date. If they objected in writing within 15 days, use the date you solved the problem.",
    agreement: "Did you agree on a payment date in writing?",
    yes: "Yes",
    no: "No",
    days: "Days agreed for payment",
    daysHint: "The law counts 45 days at most, even if you agreed on more.",
    daysUnit: "days",
    until: "Calculate up to",
    untilHint: "Today, or the date on which the money came.",
    today: "Today",
    bill: "Unpaid bill",
    interest: "Interest",
    total: "Total to ask for",
    caption: "Interest is added to the balance at the end of every month",
    owed: "Interest the buyer owes you",
    none: "No interest yet",
    noteLate: (due: string, days: string) => `The bill was due on ${due}. It is ${days} ${days === "1" ? "day" : "days"} late.`,
    noteTime: (due: string) => `The buyer has time until ${due}. Interest starts on the next day.`,
    share: (bill: string, due: string, days: string, until: string, interest: string, total: string) => `MSME late payment interest\nBill: ${bill}\nDue on: ${due}\nLate by: ${days} days on ${until}\nInterest: ${interest}\nTotal: ${total}`,
    allowed: "Days allowed",
    allowedCapped: "Days allowed (45 is the legal limit)",
    rateOn: (day: string) => `Interest rate on ${day}`,
    year: (rate: string) => `${rate} a year`,
    method: "When the RBI rate changes in the middle of a month, we use the old rate before that date and the new rate after it. The law does not explain part months, so we count them by days.",
    steps: "See the interest month by month",
    head: ["Month", "Rate a year", "Balance", "Interest"],
    span: (from: string, to: string) => `${from} to ${to}`,
  },
  mr: {
    tool: "MSME व्याज कॅल्क्युलेटर",
    amount: "थकलेली रक्कम",
    amountHint: "ग्राहकाकडून अजून येणे असलेली बिलाची रक्कम.",
    accepted: "ग्राहकाने माल स्वीकारल्याची तारीख",
    acceptedHint: "सहसा डिलिव्हरीची तारीख. त्यांनी 15 दिवसांत लेखी हरकत घेतली असेल, तर अडचण सोडवल्याची तारीख लिहा.",
    agreement: "पैसे कधी द्यायचे ते लेखी ठरले होते का?",
    yes: "हो",
    no: "नाही",
    days: "पैसे देण्यासाठी ठरलेले दिवस",
    daysHint: "जास्त दिवस ठरले असले, तरी कायदा जास्तीत जास्त 45 दिवसच धरतो.",
    daysUnit: "दिवस",
    until: "कोणत्या तारखेपर्यंत?",
    untilHint: "आजची तारीख किंवा पैसे आले ती तारीख.",
    today: "आज",
    bill: "थकलेले बिल",
    interest: "व्याज",
    total: "मागायची एकूण रक्कम",
    caption: "दर महिन्याच्या शेवटी व्याज बाकीत मिळवले जाते",
    owed: "ग्राहकाकडून येणे असलेले व्याज",
    none: "अजून व्याज नाही",
    noteLate: (due: string, days: string) => `बिलाची शेवटची तारीख ${due} होती. ${days} दिवस उशीर झाला आहे.`,
    noteTime: (due: string) => `ग्राहकाला ${due} पर्यंत वेळ आहे. दुसऱ्या दिवसापासून व्याज सुरू होते.`,
    share: (bill: string, due: string, days: string, until: string, interest: string, total: string) => `MSME उशिरा पेमेंटचे व्याज\nबिल: ${bill}\nशेवटची तारीख: ${due}\nउशीर: ${until} रोजी ${days} दिवस\nव्याज: ${interest}\nएकूण: ${total}`,
    allowed: "मिळणारे दिवस",
    allowedCapped: "मिळणारे दिवस (45 ही कायदेशीर मर्यादा आहे)",
    rateOn: (day: string) => `${day} रोजीचा व्याजदर`,
    year: (rate: string) => `वर्षाला ${rate}`,
    method: "महिन्याच्या मध्ये RBI चा दर बदलला, तर त्या तारखेआधी जुना आणि नंतर नवीन दर वापरतो. अपूर्ण महिना कसा मोजायचा ते कायद्यात सांगितलेले नाही, म्हणून आम्ही तो दिवसांनी मोजतो.",
    steps: "महिन्यानुसार व्याज पहा",
    head: ["महिना", "वार्षिक दर", "बाकी", "व्याज"],
    span: (from: string, to: string) => `${from} ते ${to}`,
  },
};

export default function MsmeInterest({ lang = "en" }: { lang?: ToolLang }) {
  const w = words[lang];
  const form = useToolForm(sample, (v) => checkMsme(v, lang));
  const r = form.valid ? calculateMsme(form.values) : null;
  const date = (day: number) => showDate(day, lang);
  const short = lang === "mr" ? shortMarathi : shortDate;
  const late = !!r && r.lateDays > 0;

  return (
    <Calculator
      label={w.tool}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <NumberField {...form.bind("amount")} label={w.amount} hint={w.amountHint} prefix="₹" />
          <DateField {...form.bind("accepted")} label={w.accepted} hint={w.acceptedHint} />
          <ChoiceField label={w.agreement} value={form.values.agreement} onChange={(v) => form.set("agreement", v)} options={[{ value: "yes", label: w.yes }, { value: "no", label: w.no }]} />
          {form.values.agreement === "yes" && <NumberField {...form.bind("days")} label={w.days} hint={w.daysHint} suffix={w.daysUnit} />}
          <DateField {...form.bind("until")} label={w.until} hint={w.untilHint} todayLabel={w.today} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={late ? w.owed : w.none}
          value={r ? rupees(r.interest) : ""}
          note={r && (late ? w.noteLate(date(r.due), count(r.lateDays)) : w.noteTime(date(r.due)))}
          share={r ? `${w.share(rupees(r.amount), date(r.due), count(r.lateDays), date(r.until), rupees(r.interest), rupees(r.total))}\n${SITE_URL}/tools/msme-interest-calculator` : ""}
        >
          {r && (
            <>
              <Rows rows={[{ label: w.bill, value: rupees(r.amount) }, { label: r.capped ? w.allowedCapped : w.allowed, value: count(r.allowed) }, { label: w.rateOn(date(r.until)), value: w.year(percent(r.rateNow, 2)) }, { label: w.interest, value: rupees(r.interest) }, { label: w.total, value: rupees(r.total), strong: true }]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">{w.method}</p>
            </>
          )}
        </Answer>
      }
      below={r && late && (
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">{w.steps}</summary>
          <Table caption={w.caption} head={w.head} rows={r.months.map((m) => [w.span(short(m.from), short(m.to)), percent(m.rate, 2), rupees(m.opening), rupees(m.interest)])} />
        </details>
      )}
    />
  );
}
