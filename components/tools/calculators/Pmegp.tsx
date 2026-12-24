"use client";

import { percent, rupees } from "@/lib/tools/core";
import { calculatePmegp, checkPmegp, type PmegpValues } from "@/lib/tools/pmegp";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: PmegpValues = { unit: "new", sector: "manufacturing", area: "rural", category: "general", region: "plain", cost: "1800000", rate: "11", years: "7" };

export default function Pmegp() {
  const form = useToolForm(sample, checkPmegp);
  const v = form.values;
  const second = v.unit === "second";
  const r = form.valid ? calculatePmegp(v) : null;

  return (
    <Calculator
      label="PMEGP subsidy and loan calculator"
      form={
        <>
          <FormTools form={form} />
          <ChoiceField label="What is the loan for?" value={v.unit} onChange={(x) => form.set("unit", x)} options={[{ value: "new", label: "A new unit" }, { value: "second", label: "Second loan to expand" }]} />
          <ChoiceField label="Type of work" value={v.sector} onChange={(x) => form.set("sector", x)} options={[{ value: "manufacturing", label: "Manufacturing" }, { value: "service", label: "Service or business" }]} />
          {second ? (
            <ChoiceField label="Where is the unit?" hint="Hill states and the north-east get a higher rate on the second loan." value={v.region} onChange={(x) => form.set("region", x)} options={[{ value: "plain", label: "Other states" }, { value: "hill", label: "Hill state or north-east" }]} />
          ) : (
            <>
              <ChoiceField label="Where will the unit be?" value={v.area} onChange={(x) => form.set("area", x)} options={[{ value: "rural", label: "Village" }, { value: "urban", label: "City or town" }]} />
              <ChoiceField label="Your category" hint="Special covers women, SC, ST, OBC, minorities, ex-servicemen, transgender persons, persons with disability, and units in aspirational districts, the north-east, and hill and border areas." value={v.category} onChange={(x) => form.set("category", x)} options={[{ value: "general", label: "General" }, { value: "special", label: "Special" }]} />
            </>
          )}
          <NumberField {...form.bind("cost")} label="Project cost" hint="Machines, shed or rent, and working capital. Leave out the price of land." prefix="₹" />
          <NumberField {...form.bind("rate")} label="Bank interest rate" hint="11% is only a sample. Ask your branch for its rate." suffix="% a year" />
          <NumberField {...form.bind("years")} label="Loan period" suffix="years" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label="Subsidy, if your file is approved"
          value={r ? rupees(r.subsidy) : ""}
          note={r && `That is ${percent(r.subsidyRate)} of ${rupees(r.eligibleCost)}. The bank keeps it in a deposit for three years. It does not come into your hand.`}
          share={r ? `PMEGP estimate\nProject cost: ${rupees(r.cost)}\nMy share: ${rupees(r.own)}\nBank finance: ${rupees(r.bank)}\nSubsidy, if approved: ${rupees(r.subsidy)}\nEMI: ${rupees(r.emi)} a month\n${SITE_URL}/tools/pmegp-subsidy-calculator` : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: "Project cost", value: rupees(r.cost) },
                  { label: `Your own share (${percent(r.ownRate)})`, value: rupees(r.own) },
                  { label: "Bank finance", value: rupees(r.bank) },
                  { label: "EMI on the full bank finance", value: `${rupees(r.emi)} a month`, strong: true },
                  { label: "Loan left after three years", value: rupees(r.balanceAtLockIn) },
                  { label: "Left after the subsidy is adjusted", value: rupees(r.balanceAfterSubsidy), strong: true },
                ]}
              />
              {r.overLimit && <p className="mt-4 text-base leading-relaxed text-bone">Your project is above {rupees(r.limit)}. The subsidy is counted only up to that amount. The bank may finance the rest without a subsidy.</p>}
              {r.balanceAtLockIn < r.subsidy && <p className="mt-4 text-base leading-relaxed text-bone">With this loan period, less than the subsidy is left to repay after three years. Ask the bank how it would adjust the subsidy, or try a longer period.</p>}
              {r.score && <p className="mt-4 text-base leading-relaxed text-mist">Your application needs at least {r.score} marks out of 100.{r.needsClass8 && " You must also have passed Class 8 for a project of this size."}</p>}
              <p className="mt-4 text-sm leading-relaxed text-mist">We charge interest on the full loan, so this is the careful estimate. ComplyKart, a private website that quotes the guidelines, says the bank charges no interest on the subsidy part while it is in the deposit. Your real EMI can then be lower. Any months without an EMI at the start are not counted here.</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
