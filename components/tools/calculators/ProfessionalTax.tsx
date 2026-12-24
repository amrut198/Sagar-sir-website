"use client";

import { count, percent, rupees, showDate } from "@/lib/tools/core";
import { MONTHS, PT_YEARS, calculatePt, checkPt, ptDueDate, type PtValues } from "@/lib/tools/professional-tax";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, DateField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: PtValues = { kind: "monthly", tax: "4000", month: "m04", year: "y2026", start: "f2025", enrolled: "yes", dueMode: "rule", ownDue: "2026-05-15", paid: "2026-10-05", filed: "2026-10-05" };
const names = { monthly: "PTRC, monthly return", annual: "PTRC, yearly return", ptec: "PTEC" };
const plural = (n: number, word: string) => `${count(n)} ${word}${n === 1 ? "" : "s"}`;

export default function ProfessionalTax() {
  const form = useToolForm(sample, checkPt);
  const v = form.values;
  const r = form.valid ? calculatePt(v) : null;
  const ptec = v.kind === "ptec";
  const lateEnrolment = ptec && v.enrolled === "no";

  return (
    <Calculator
      label="Professional tax late payment calculator"
      form={
        <>
          <FormTools form={form} />
          <ChoiceField label="Which tax is late?" hint="PTRC is cut from salaries. PTEC is the business’s or owner’s own tax." value={v.kind} onChange={(kind) => form.set("kind", kind)} options={[{ value: "monthly", label: "PTRC monthly" }, { value: "annual", label: "PTRC yearly" }, { value: "ptec", label: "PTEC" }]} />
          {v.kind === "monthly" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField label="Salary month" value={v.month} onChange={(m) => form.set("month", m)} options={MONTHS.map((label, i) => ({ value: `m${String(i + 1).padStart(2, "0")}`, label }))} />
              <SelectField label="Year" value={v.year} onChange={(y) => form.set("year", y)} options={PT_YEARS.map((y) => ({ value: `y${y}`, label: String(y) }))} />
            </div>
          ) : (
            <SelectField label="Year" hint={ptec ? "The financial year, April to March." : "Salaries from March to February."} value={v.start} onChange={(y) => form.set("start", y)} options={PT_YEARS.slice(1).map((y) => ({ value: `f${y}`, label: `${y}-${String(y + 1).slice(2)}` }))} />
          )}
          {ptec && <ChoiceField label="Did you have a PTEC number that year?" value={v.enrolled} onChange={(e) => form.set("enrolled", e)} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No, I enrolled late" }]} />}
          <NumberField {...form.bind("tax")} label="Unpaid tax" hint={ptec ? "₹2,500 for most businesses." : "The tax for this return. Enter 0 if only the return is late."} prefix="₹" />
          {!lateEnrolment && (
            <>
              <ChoiceField label="Due date" value={v.dueMode} onChange={(m) => form.set("dueMode", m)} options={[{ value: "rule", label: showDate(ptDueDate(v)) }, { value: "own", label: "Another date" }]} />
              {v.dueMode === "own" && <DateField {...form.bind("ownDue")} label="Your due date" hint="For example, in your first year of registration, or after an official extension." />}
            </>
          )}
          <DateField {...form.bind("paid")} label="Date you pay the tax" todayLabel="Today" />
          {!ptec && <DateField {...form.bind("filed")} label="Date you file the return" hint="The late fee depends on this date." todayLabel="Today" />}
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={r && r.extra > 0 ? "Extra to pay for the delay" : "Nothing extra to pay"}
          value={r ? rupees(r.extra) : ""}
          note={r && (r.extra === 0 ? `You are on time. The last date is ${showDate(r.due)}.` : r.lateEnrolment ? `Interest runs from 1 July, because the enrolment was late. We counted ${plural(r.months.length, "month")}.` : `The last date was ${showDate(r.due)}.${r.months.length ? ` The payment is ${plural(r.lateDays, "day")} late, which counts as ${plural(r.months.length, "month")}.` : ""}`)}
          share={r ? `Maharashtra professional tax: ${names[v.kind]}\nTax: ${rupees(r.tax)}\n${r.lateEnrolment ? "Interest from: 1 July" : `Due on: ${showDate(r.due)}`}\nPaid on: ${showDate(r.paid)}\nInterest: ${rupees(r.interest, 2)} (${percent(r.rate, 2)})${ptec ? "" : `\nLate return fee: ${rupees(r.fee)}`}\nTotal: ${rupees(r.total, 2)}\n${SITE_URL}/tools/professional-tax-calculator-maharashtra` : ""}
        >
          {r && (
            <>
              <Rows rows={[{ label: "Tax", value: rupees(r.tax) }, { label: `Interest${r.rate ? ` (${percent(r.rate, 2)} of the tax)` : ""}`, value: rupees(r.interest, 2) }, ...(ptec ? [] : [{ label: `Late return fee${r.returnDays ? ` (${plural(r.returnDays, "day")} late)` : ""}`, value: rupees(r.fee) }]), { label: "Total to pay", value: rupees(r.total, 2), strong: true }]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">We count months from date to date, starting on the day after the last date. Even one day of a new month counts as a full month. The government portal may round the figure a little differently.</p>
              {r.months.length > 0 && <p className="mt-2 text-sm leading-relaxed text-mist">A penalty of 10% of the tax is also possible, but only after a notice and a chance to explain. It is not in this total.</p>}
            </>
          )}
        </Answer>
      }
      below={r && r.months.length > 0 && (
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">See the interest month by month</summary>
          <Table caption="Simple interest: every month is charged on the tax, not on earlier interest" head={["Late month", "Dates", "Rate", "Interest"]} rows={r.months.map((m) => [count(m.number), `${showDate(m.from)} to ${showDate(m.to)}`, percent(m.rate, 2), rupees(m.interest, 2)])} />
        </details>
      )}
    />
  );
}
