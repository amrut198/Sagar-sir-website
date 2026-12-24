"use client";

import { count, rupees } from "@/lib/tools/core";
import { businesses, calculateFssai, checkFssai, type Business, type FssaiValues } from "@/lib/tools/fssai";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: FssaiValues = { business: "home", turnover: "600000", premises: "1", states: "one", years: "5" };
const options = (Object.keys(businesses) as Business[]).map((value) => ({ value, label: businesses[value].label }));

export default function Fssai() {
  const form = useToolForm(sample, checkFssai);
  const r = form.valid ? calculateFssai(form.values) : null;
  const title = businesses[form.values.business].label;

  return (
    <Calculator
      label="FSSAI licence and fee finder"
      form={
        <>
          <FormTools form={form} />
          <SelectField label="What is your food business?" hint="Choose the closest one. Two different activities can need two entries." value={form.values.business} onChange={(v) => form.set("business", v)} options={options} />
          <NumberField {...form.bind("turnover")} label="Yearly food sales" hint="Total sales in a year, not profit. For a new business, use a fair guess." prefix="₹" />
          <ChoiceField label="Where do you work?" value={form.values.states} onChange={(v) => form.set("states", v)} options={[{ value: "one", label: "One state" }, { value: "more", label: "Two or more states" }]} />
          <NumberField {...form.bind("premises")} label="Number of premises" hint="Kitchens, shops, godowns or factories that need the same licence." suffix="places" />
          <NumberField {...form.bind("years")} label="Years to plan for" hint="The fee is counted for every year." suffix="years" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label="You need"
          value={r?.name ?? ""}
          note={r?.reason}
          share={r ? `FSSAI for: ${title}\nYou need: ${r.name}\nGovernment fee: ${rupees(r.yearly)} a year\nFor ${count(r.years)} ${r.years === 1 ? "year" : "years"}: ${rupees(r.total)}\n${SITE_URL}/tools/fssai-fee-calculator` : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: "Government fee for one place", value: `${rupees(r.fee)} a year` },
                  ...(r.premises > 1 ? [{ label: "Number of premises", value: count(r.premises) }] : []),
                  ...(r.headOffice ? [{ label: "Head office licence (Central)", value: `${rupees(r.headOffice)} a year` }] : []),
                  { label: "Total for one year", value: rupees(r.yearly) },
                  { label: `Total for ${count(r.years)} ${r.years === 1 ? "year" : "years"}`, value: rupees(r.total), strong: true },
                  { label: "Expected time", value: r.time },
                ]}
              />
              <p className="mt-5 text-base font-semibold text-bone">Papers to keep ready</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-mist marker:text-crimson-2">{r.documents.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className="mt-4 text-sm leading-relaxed text-mist">This is the government fee only. The portal may ask for more papers for your kind of food.</p>
            </>
          )}
        </Answer>
      }
    />
  );
}
