"use client";

import { useState, type ReactNode } from "react";
import { count, percent, rupees } from "@/lib/tools/core";
import { SCHEME, calculateDairy, calculateGoats, checkDairy, checkGoats, sampleDairy, sampleGoats } from "@/lib/tools/livestock";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

type Kind = "dairy" | "goats";
const kinds: { value: Kind; label: string }[] = [{ value: "dairy", label: "Cows or buffaloes" }, { value: "goats", label: "Goats" }];
const rates: { value: "0" | "50" | "75"; label: string }[] = [{ value: "0", label: "No subsidy" }, { value: "50", label: "50%, general" }, { value: "75", label: "75%, SC or ST" }];
const link = `${SITE_URL}/tools/goat-dairy-profit-calculator`;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-5 border-t border-veil/15 pt-5">
      <legend className="float-left mb-5 w-full text-lg font-semibold text-bone">{title}</legend>
      <div className="clear-both space-y-5">{children}</div>
    </fieldset>
  );
}

type MoneyResult = { setup: number; loan: number; ownFirst: number; ownFinal: number; subsidy: number; subsidyMissed: boolean; recover: number | null };

function OwnMoney({ r, unit }: { r: MoneyResult; unit: string }) {
  const recover = r.recover === null ? "Not at this profit" : r.recover === 0 ? "No own money left in it" : r.recover < 1 ? "Less than a month" : `About ${count(Math.ceil(r.recover))} ${Math.ceil(r.recover) === 1 ? "month" : "months"}`;
  return (
    <>
      <p className="mt-7 text-base font-semibold text-bone">Your own money</p>
      <Rows rows={[
        { label: "Needed before you start", value: rupees(r.ownFirst) },
        ...(r.subsidy ? [{ label: "Subsidy that comes later, in two halves", value: rupees(r.subsidy) }, { label: "Your share in the end", value: rupees(r.ownFinal) }] : []),
        { label: "Time to earn it back", value: recover, strong: true },
      ]} />
      {r.subsidyMissed && <p className="mt-4 text-sm leading-relaxed text-crimson-2">No subsidy is counted. The scheme unit is {unit}, and your numbers are different.</p>}
    </>
  );
}

function Dairy({ choose }: { choose: ReactNode }) {
  const form = useToolForm(sampleDairy, checkDairy);
  const r = form.valid ? calculateDairy(form.values) : null;
  return (
    <Calculator
      label="Dairy farm profit calculator"
      form={
        <>
          {choose}
          <FormTools form={form} />
          <NumberField {...form.bind("animals")} label="Cows or buffaloes" hint="All adult animals, dry ones too." suffix="animals" />
          <NumberField {...form.bind("inMilk")} label="Animals in milk on a normal day" suffix="animals" />
          <NumberField {...form.bind("litres")} label="Milk from each, per day" hint="The average over some months, not the best day." suffix="litres" />
          <NumberField {...form.bind("price")} label="Price you receive per litre" hint="Look at the last dairy slip." prefix="₹" />
          <Group title="Costs">
            <NumberField {...form.bind("feedMilk")} label="Feed for one animal in milk, per day" hint="Green and dry fodder, feed and minerals. Count your own fodder at the market price." prefix="₹" />
            <NumberField {...form.bind("feedDry")} label="Feed for one dry animal, per day" prefix="₹" />
            <NumberField {...form.bind("labour")} label="Labour per month" hint="Add a wage for your family’s work, or enter 0." prefix="₹" />
            <NumberField {...form.bind("other")} label="Vet, insurance, electricity, water and transport per month" prefix="₹" />
          </Group>
          <Group title="Setup and loan">
            <NumberField {...form.bind("setup")} label="Total setup cost" hint="Shed, equipment and animals." prefix="₹" />
            <NumberField {...form.bind("loan")} label="Bank loan" hint="Enter 0 if you take no loan." prefix="₹" />
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField {...form.bind("rate")} label="Interest rate" suffix="% a year" />
              <NumberField {...form.bind("years")} label="Loan period" suffix="years" />
            </div>
            <ChoiceField label="Livestock scheme subsidy" hint="Maharashtra’s scheme covers a unit of exactly 5 animals." value={form.values.subsidy} onChange={(v) => form.set("subsidy", v)} options={rates} />
          </Group>
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={r && r.left < 0 ? "Monthly loss after the EMI" : "Left every month after the EMI"}
          value={r ? rupees(r.left) : ""}
          note={r && (r.left < 0 ? `At these numbers the farm loses money. The milk must bring ${rupees(r.breakEven, 2)} a litre to cover everything.` : `You break even at ${rupees(r.breakEven, 2)} a litre, EMI included.`)}
          share={r ? `Dairy farm, one month\nMilk: ${count(r.litres)} litres\nIncome: ${rupees(r.income)}\nCosts: ${rupees(r.costs)}\nEMI: ${rupees(r.emi)}\nLeft: ${rupees(r.left)}\nIn a bad month: ${rupees(r.bad)}\n${link}` : ""}
        >
          {r && (
            <>
              <Rows rows={[
                { label: `Milk sold, ${count(r.litres)} litres`, value: rupees(r.income) },
                { label: `Feed${r.income ? `, ${percent((r.feed / r.income) * 100, 0)} of milk money` : ""}`, value: rupees(-r.feed) },
                { label: "Labour and other costs", value: rupees(r.feed - r.costs) },
                { label: "Profit before the EMI", value: rupees(r.profit), strong: true },
                { label: "EMI", value: rupees(-r.emi) },
                { label: "Cost to produce one litre", value: rupees(r.costPerLitre, 2) },
                { label: "In a bad month", value: rupees(r.bad), strong: true },
              ]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">A bad month means 10% less for each litre and 20% less milk, with the same costs. We count 30 days in a month. Calves, dung and the value of the animals are not included.</p>
              <OwnMoney r={r} unit="5 cows or buffaloes" />
            </>
          )}
        </Answer>
      }
    />
  );
}

function Goats({ choose }: { choose: ReactNode }) {
  const form = useToolForm(sampleGoats, checkGoats);
  const r = form.valid ? calculateGoats(form.values) : null;
  return (
    <Calculator
      label="Goat farm profit calculator"
      form={
        <>
          {choose}
          <FormTools form={form} />
          <div className="grid gap-5 sm:grid-cols-2">
            <NumberField {...form.bind("females")} label="Female goats" />
            <NumberField {...form.bind("males")} label="Breeding males" />
          </div>
          <NumberField {...form.bind("kids")} label="Kids born per female in a year" hint="An average over the whole herd, such as 2." suffix="kids" />
          <NumberField {...form.bind("survival")} label="Kids that live until sale" hint="Ask farmers near you how many they lose." suffix="% of kids" />
          <NumberField {...form.bind("keep")} label="Kids you keep for the herd" hint="Young females that replace old ones." suffix="kids" />
          <div className="grid gap-5 sm:grid-cols-2">
            <NumberField {...form.bind("weight")} label="Weight at sale" suffix="kg" />
            <NumberField {...form.bind("price")} label="Price per kg, live" prefix="₹" />
          </div>
          <Group title="Costs">
            <NumberField {...form.bind("months")} label="Months you feed a kid before sale" suffix="months" />
            <NumberField {...form.bind("feedKid")} label="Feed for one kid, per month" prefix="₹" />
            <NumberField {...form.bind("feedAdult")} label="Feed for one adult, per month" hint="Grazing brings this down. A closed shed raises it." prefix="₹" />
            <NumberField {...form.bind("other")} label="Labour, vet, insurance and other costs per year" prefix="₹" />
          </Group>
          <Group title="Setup and loan">
            <NumberField {...form.bind("setup")} label="Total setup cost" hint="Shed, equipment and animals." prefix="₹" />
            <NumberField {...form.bind("loan")} label="Bank loan" hint="Enter 0 if you take no loan." prefix="₹" />
            <div className="grid gap-5 sm:grid-cols-2">
              <NumberField {...form.bind("rate")} label="Interest rate" suffix="% a year" />
              <NumberField {...form.bind("years")} label="Loan period" suffix="years" />
            </div>
            <ChoiceField label="Livestock scheme subsidy" hint={`Maharashtra’s scheme covers a unit of ${SCHEME.goats.females} females and ${SCHEME.goats.males} males.`} value={form.values.subsidy} onChange={(v) => form.set("subsidy", v)} options={rates} />
          </Group>
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={r && r.left < 0 ? "Yearly loss after the EMI" : "Left in a year after the EMI"}
          value={r ? rupees(r.left) : ""}
          note={r && (r.left < 0 ? `At these numbers the farm loses money. You need ${rupees(r.breakEven)} a kg to cover everything.` : `That is ${rupees(r.perFemale)} for each female goat, or ${rupees(r.left / 12)} a month on average. You break even at ${rupees(r.breakEven)} a kg.`)}
          share={r ? `Goat farm, one year\nKids sold: ${count(r.sold)}\nIncome: ${rupees(r.income)}\nCosts: ${rupees(r.costs)}\nEMI for the year: ${rupees(r.yearlyEmi)}\nLeft: ${rupees(r.left)}\nIn a bad year: ${rupees(r.bad)}\n${link}` : ""}
        >
          {r && (
            <>
              <Rows rows={[
                { label: `${count(r.sold)} kids sold, ${count(r.kilos)} kg`, value: rupees(r.income) },
                { label: "Feed for adults and kids", value: rupees(-r.feed) },
                { label: "Labour, vet and other costs", value: rupees(r.feed - r.costs) },
                { label: "Profit before the EMI", value: rupees(r.profit), strong: true },
                { label: "EMI for 12 months", value: rupees(-r.yearlyEmi) },
                { label: "In a bad year", value: rupees(r.bad), strong: true },
              ]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">A bad year means 10% less for each kilo and 20% fewer kids to sell, with the same costs. This is a normal year with a running herd. In the first year you wait for the first kids to grow, so expect much less.</p>
              <OwnMoney r={r} unit="50 females and 5 males" />
            </>
          )}
        </Answer>
      }
    />
  );
}

export default function Livestock() {
  const [kind, setKind] = useState<Kind>("goats");
  const choose = <ChoiceField label="What do you want to calculate?" value={kind} onChange={setKind} options={kinds} />;
  return kind === "dairy" ? <Dairy choose={choose} /> : <Goats choose={choose} />;
}
