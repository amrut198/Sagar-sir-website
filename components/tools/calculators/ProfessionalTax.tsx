"use client";

import { count, percent, rupees, showDate, type ToolLang } from "@/lib/tools/core";
import { MONTHS, MONTHS_MR, PT_YEARS, calculatePt, checkPt, ptDueDate, type PtValues } from "@/lib/tools/professional-tax";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, DateField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: PtValues = { kind: "monthly", tax: "4000", month: "m04", year: "y2026", start: "f2025", enrolled: "yes", dueMode: "rule", ownDue: "2026-05-15", paid: "2026-10-05", filed: "2026-10-05" };
const plural = (n: number, word: string) => `${count(n)} ${word}${n === 1 ? "" : "s"}`;

export default function ProfessionalTax({ lang = "en" }: { lang?: ToolLang }) {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const day = (d: number) => showDate(d, lang);
  const names = { monthly: say("PTRC, monthly return", "PTRC, मासिक रिटर्न"), annual: say("PTRC, yearly return", "PTRC, वार्षिक रिटर्न"), ptec: "PTEC" };
  const form = useToolForm(sample, (v) => checkPt(v, lang));
  const v = form.values;
  const r = form.valid ? calculatePt(v) : null;
  const ptec = v.kind === "ptec";
  const lateEnrolment = ptec && v.enrolled === "no";

  return (
    <Calculator
      label={say("Professional tax late payment calculator", "व्यवसाय कर विलंब कॅल्क्युलेटर")}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <ChoiceField label={say("Which tax is late?", "कोणता कर उशिरा आहे?")} hint={say("PTRC is cut from salaries. PTEC is the business’s or owner’s own tax.", "PTRC पगारातून कापतात. PTEC हा व्यवसायाचा किंवा मालकाचा स्वतःचा कर आहे.")} value={v.kind} onChange={(kind) => form.set("kind", kind)} options={[{ value: "monthly", label: say("PTRC monthly", "PTRC मासिक") }, { value: "annual", label: say("PTRC yearly", "PTRC वार्षिक") }, { value: "ptec", label: "PTEC" }]} />
          {v.kind === "monthly" ? (
            <div className="grid items-end gap-4 sm:grid-cols-2">
              <SelectField label={say("Salary month", "पगाराचा महिना")} value={v.month} onChange={(m) => form.set("month", m)} options={(lang === "mr" ? MONTHS_MR : MONTHS).map((label, i) => ({ value: `m${String(i + 1).padStart(2, "0")}`, label }))} />
              <SelectField label={say("Year", "वर्ष")} value={v.year} onChange={(y) => form.set("year", y)} options={PT_YEARS.map((y) => ({ value: `y${y}`, label: String(y) }))} />
            </div>
          ) : (
            <SelectField label={say("Year", "वर्ष")} hint={ptec ? say("The financial year, April to March.", "आर्थिक वर्ष, एप्रिल ते मार्च.") : say("Salaries from March to February.", "मार्च ते फेब्रुवारीचे पगार.")} value={v.start} onChange={(y) => form.set("start", y)} options={PT_YEARS.slice(1).map((y) => ({ value: `f${y}`, label: `${y}-${String(y + 1).slice(2)}` }))} />
          )}
          {ptec && <ChoiceField label={say("Did you have a PTEC number that year?", "त्या वर्षी तुमच्याकडे PTEC नंबर होता का?")} value={v.enrolled} onChange={(e) => form.set("enrolled", e)} options={[{ value: "yes", label: say("Yes", "हो") }, { value: "no", label: say("No, I enrolled late", "नाही, मी उशिरा नोंदणी केली") }]} />}
          <NumberField {...form.bind("tax")} label={say("Unpaid tax", "थकलेला कर")} hint={ptec ? say("₹2,500 for most businesses.", "बहुतेक व्यवसायांसाठी ₹2,500.") : say("The tax for this return. Enter 0 if only the return is late.", "या रिटर्नचा कर. फक्त रिटर्न उशिरा असेल, तर 0 लिहा.")} prefix="₹" />
          {!lateEnrolment && (
            <>
              <ChoiceField label={say("Due date", "शेवटची तारीख")} value={v.dueMode} onChange={(m) => form.set("dueMode", m)} options={[{ value: "rule", label: day(ptDueDate(v)) }, { value: "own", label: say("Another date", "दुसरी तारीख") }]} />
              {v.dueMode === "own" && <DateField {...form.bind("ownDue")} label={say("Your due date", "तुमची शेवटची तारीख")} hint={say("For example, in your first year of registration, or after an official extension.", "उदाहरणार्थ, नोंदणीच्या पहिल्या वर्षी किंवा अधिकृत मुदतवाढ मिळाल्यावर.")} />}
            </>
          )}
          <DateField {...form.bind("paid")} label={say("Date you pay the tax", "कर भरण्याची तारीख")} todayLabel={say("Today", "आज")} />
          {!ptec && <DateField {...form.bind("filed")} label={say("Date you file the return", "रिटर्न भरण्याची तारीख")} hint={say("The late fee depends on this date.", "विलंब शुल्क या तारखेवर अवलंबून असते.")} todayLabel={say("Today", "आज")} />}
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={r && r.extra > 0 ? say("Extra to pay for the delay", "उशिरामुळे जास्तीची रक्कम") : say("Nothing extra to pay", "जास्तीचे काहीच भरायचे नाही")}
          value={r ? rupees(r.extra) : ""}
          note={r && (r.extra === 0 ? say(`You are on time. The last date is ${day(r.due)}.`, `तुम्ही वेळेत आहात. शेवटची तारीख ${day(r.due)} आहे.`) : r.lateEnrolment ? say(`Interest runs from 1 July, because the enrolment was late. We counted ${plural(r.months.length, "month")}.`, `नोंदणी उशिरा झाल्यामुळे व्याज 1 जुलैपासून लागते. आम्ही ${count(r.months.length)} महिने मोजले.`) : say(`The last date was ${day(r.due)}.${r.months.length ? ` The payment is ${plural(r.lateDays, "day")} late, which counts as ${plural(r.months.length, "month")}.` : ""}`, `शेवटची तारीख ${day(r.due)} होती.${r.months.length ? ` पैसे ${count(r.lateDays)} दिवस उशिरा आहेत, म्हणजे हिशोबासाठी ${count(r.months.length)} महिने.` : ""}`))}
          share={r ? say(`Maharashtra professional tax: ${names[v.kind]}\nTax: ${rupees(r.tax)}\n${r.lateEnrolment ? "Interest from: 1 July" : `Due on: ${day(r.due)}`}\nPaid on: ${day(r.paid)}\nInterest: ${rupees(r.interest, 2)} (${percent(r.rate, 2)})${ptec ? "" : `\nLate return fee: ${rupees(r.fee)}`}\nTotal: ${rupees(r.total, 2)}\n${SITE_URL}/tools/professional-tax-calculator-maharashtra`, `महाराष्ट्र व्यवसाय कर: ${names[v.kind]}\nकर: ${rupees(r.tax)}\n${r.lateEnrolment ? "व्याज सुरू: 1 जुलै" : `शेवटची तारीख: ${day(r.due)}`}\nपैसे भरले: ${day(r.paid)}\nव्याज: ${rupees(r.interest, 2)} (${percent(r.rate, 2)})${ptec ? "" : `\nरिटर्नचे विलंब शुल्क: ${rupees(r.fee)}`}\nएकूण: ${rupees(r.total, 2)}\n${SITE_URL}/tools/professional-tax-calculator-maharashtra`) : ""}
        >
          {r && (
            <>
              <Rows rows={[{ label: say("Tax", "कर"), value: rupees(r.tax) }, { label: say(`Interest${r.rate ? ` (${percent(r.rate, 2)} of the tax)` : ""}`, `व्याज${r.rate ? ` (कराच्या ${percent(r.rate, 2)})` : ""}`), value: rupees(r.interest, 2) }, ...(ptec ? [] : [{ label: say(`Late return fee${r.returnDays ? ` (${plural(r.returnDays, "day")} late)` : ""}`, `रिटर्नचे विलंब शुल्क${r.returnDays ? ` (${count(r.returnDays)} दिवस उशीर)` : ""}`), value: rupees(r.fee) }]), { label: say("Total to pay", "एकूण भरायची रक्कम"), value: rupees(r.total, 2), strong: true }]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">{say("We count months from date to date, starting on the day after the last date. Even one day of a new month counts as a full month. The government portal may round the figure a little differently.", "आम्ही शेवटच्या तारखेच्या दुसऱ्या दिवसापासून, तारीख ते तारीख महिने मोजतो. नवीन महिन्याचा एक दिवसही पूर्ण महिना धरला जातो. सरकारी पोर्टल आकडा थोडा वेगळा पूर्णांकात करू शकते.")}</p>
              {r.months.length > 0 && <p className="mt-2 text-sm leading-relaxed text-mist">{say("A penalty of 10% of the tax is also possible, but only after a notice and a chance to explain. It is not in this total.", "कराच्या 10% दंडही लागू शकतो, पण फक्त नोटीस देऊन आणि बाजू मांडण्याची संधी देऊन. तो या एकूण रकमेत नाही.")}</p>}
            </>
          )}
        </Answer>
      }
      below={r && r.months.length > 0 && (
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">{say("See the interest month by month", "महिन्यानुसार व्याज पहा")}</summary>
          <Table caption={say("Simple interest: every month is charged on the tax, not on earlier interest", "सरळ व्याज: दर महिन्याचे व्याज करावर लागते, आधीच्या व्याजावर नाही")} head={[say("Late month", "उशिराचा महिना"), say("Dates", "तारखा"), say("Rate", "दर"), say("Interest", "व्याज")]} rows={r.months.map((m) => [count(m.number), say(`${day(m.from)} to ${day(m.to)}`, `${day(m.from)} ते ${day(m.to)}`), percent(m.rate, 2), rupees(m.interest, 2)])} />
        </details>
      )}
    />
  );
}
