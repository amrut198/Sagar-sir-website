"use client";

import { count, percent, rupees, shortDate, showDate } from "@/lib/tools/core";
import { calculateMsme, checkMsme, type MsmeValues } from "@/lib/tools/msme-interest";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, DateField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: MsmeValues = { amount: "200000", accepted: "2026-07-01", agreement: "yes", days: "30", until: "2026-12-23" };

export default function MsmeInterest() {
  const form = useToolForm(sample, checkMsme);
  const r = form.valid ? calculateMsme(form.values) : null;
  const late = !!r && r.lateDays > 0;

  return (
    <Calculator
      label="MSME interest calculator"
      form={
        <>
          <FormTools form={form} />
          <NumberField {...form.bind("amount")} label="Unpaid amount" hint="The bill amount that the buyer still owes you." prefix="₹" />
          <DateField {...form.bind("accepted")} label="Date the buyer accepted the goods" hint="Usually the delivery date. If they objected in writing within 15 days, use the date you solved the problem." />
          <ChoiceField label="Did you agree on a payment date in writing?" value={form.values.agreement} onChange={(v) => form.set("agreement", v)} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
          {form.values.agreement === "yes" && <NumberField {...form.bind("days")} label="Days agreed for payment" hint="The law counts 45 days at most, even if you agreed on more." suffix="days" />}
          <DateField {...form.bind("until")} label="Calculate up to" hint="Today, or the date on which the money came." todayLabel="Today" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={late ? "Interest the buyer owes you" : "No interest yet"}
          value={r ? rupees(r.interest) : ""}
          note={r && (late ? `The bill was due on ${showDate(r.due)}. It is ${count(r.lateDays)} ${r.lateDays === 1 ? "day" : "days"} late.` : `The buyer has time until ${showDate(r.due)}. Interest starts on the next day.`)}
          share={r ? `MSME late payment interest\nBill: ${rupees(r.amount)}\nDue on: ${showDate(r.due)}\nLate by: ${count(r.lateDays)} days on ${showDate(r.until)}\nInterest: ${rupees(r.interest)}\nTotal: ${rupees(r.total)}\n${SITE_URL}/tools/msme-interest-calculator` : ""}
        >
          {r && (
            <>
              <Rows rows={[{ label: "Unpaid bill", value: rupees(r.amount) }, { label: `Days allowed${r.capped ? " (45 is the legal limit)" : ""}`, value: count(r.allowed) }, { label: `Interest rate on ${showDate(r.until)}`, value: `${percent(r.rateNow, 2)} a year` }, { label: "Interest", value: rupees(r.interest) }, { label: "Total to ask for", value: rupees(r.total), strong: true }]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">When the RBI rate changes in the middle of a month, we use the old rate before that date and the new rate after it. The law does not explain part months, so we count them by days.</p>
            </>
          )}
        </Answer>
      }
      below={r && late && (
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-base font-semibold text-bone">See the interest month by month</summary>
          <Table caption="Interest is added to the balance at the end of every month" head={["Month", "Rate a year", "Balance", "Interest"]} rows={r.months.map((m) => [`${shortDate(m.from)} to ${shortDate(m.to)}`, percent(m.rate, 2), rupees(m.opening), rupees(m.interest)])} />
        </details>
      )}
    />
  );
}
