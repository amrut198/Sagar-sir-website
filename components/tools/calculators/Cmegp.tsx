"use client";

import { calculateCmegp, checkCmegp, type CmegpValues } from "@/lib/tools/cmegp";
import { count, percent, rupees } from "@/lib/tools/core";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: CmegpValues = { unit: "manufacturing", area: "rural", category: "special", cost: "1000000", working: "250000", rate: "11", years: "7", age: "yes", classEight: "yes", isNew: "yes" };
const yesNo: { value: "yes" | "no"; label: string }[] = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }];

export default function Cmegp() {
  const form = useToolForm(sample, checkCmegp);
  const v = form.values;
  const r = form.valid ? calculateCmegp(v) : null;

  return (
    <Calculator
      label="CMEGP subsidy calculator"
      form={
        <>
          <FormTools form={form} />
          <ChoiceField label="What will the unit do?" value={v.unit} onChange={(x) => form.set("unit", x)} options={[{ value: "manufacturing", label: "Make a product" }, { value: "service", label: "Service or agri-allied" }]} />
          <ChoiceField label="Where will it be?" hint="Your DIC office can confirm if the place counts as rural." value={v.area} onChange={(x) => form.set("area", x)} options={[{ value: "rural", label: "Rural" }, { value: "urban", label: "Urban" }]} />
          <ChoiceField label="Your category" hint="Special: SC, ST, OBC, VJNT, women, minority, ex-servicemen and differently abled." value={v.category} onChange={(x) => form.set("category", x)} options={[{ value: "general", label: "General" }, { value: "special", label: "Special" }]} />
          <NumberField {...form.bind("cost")} label="Total project cost" hint="Machines, equipment, shed and working capital. Leave out the price of land." prefix="₹" />
          <NumberField {...form.bind("working")} label="Working capital in that cost" hint="Money for raw material, wages and bills for one cycle." prefix="₹" />
          <NumberField {...form.bind("rate")} label="Bank interest rate" hint="A sample rate. Ask your bank for its own." suffix="% a year" />
          <NumberField {...form.bind("years")} label="Loan period" hint="The guidelines mention 3 to 7 years." suffix="years" />
          <ChoiceField label="Are you 18 or older?" value={v.age} onChange={(x) => form.set("age", x)} options={yesNo} />
          <ChoiceField label="Have you passed class 8?" value={v.classEight} onChange={(x) => form.set("classEight", x)} options={yesNo} />
          <ChoiceField label="Is it a new business?" value={v.isNew} onChange={(x) => form.set("isNew", x)} options={yesNo} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={r?.problems.length ? "Subsidy, if you solve the points below" : "Subsidy you can expect"}
          value={r ? rupees(r.subsidy) : ""}
          note={r && `${percent(r.subsidyPercent)} of ${rupees(r.counted)}. It stays in the bank for 3 years and is then taken off your loan.`}
          share={r ? `CMEGP estimate\nProject cost: ${rupees(r.cost)}\nMy share: ${rupees(r.own)}\nBank loan: ${rupees(r.loan)}\nSubsidy: ${rupees(r.subsidy)}\nEMI on the full loan: ${rupees(r.fullEmi)} for ${count(r.months)} months\nThe DIC and the bank decide the final amounts.\n${SITE_URL}/tools/cmegp-subsidy-calculator` : ""}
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
                  { label: "Project cost", value: rupees(r.cost) },
                  { label: `Your own share (${r.ownPercent}%)`, value: rupees(r.own) },
                  { label: "Loan from the bank", value: rupees(r.loan) },
                  { label: "Subsidy, after 3 years", value: `−${rupees(r.subsidy)}` },
                  { label: "Loan you repay yourself, before interest", value: rupees(r.repay), strong: true },
                ]}
              />
              <Rows
                rows={[
                  { label: "EMI on the full loan", value: rupees(r.fullEmi), strong: true },
                  { label: "Loan left after 3 years, with the subsidy taken off", value: rupees(r.leftAfterThreeYears) },
                  { label: "EMI if the bank counts only your part", value: rupees(r.lowEmi) },
                ]}
              />
              <p className="mt-4 text-sm leading-relaxed text-mist">We assume that all EMIs start at once and are paid on time, and that the bank charges no interest on the subsidy part, as the guidelines say. Your bank may also give a few months before the first EMI.</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
