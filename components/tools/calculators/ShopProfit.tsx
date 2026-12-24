"use client";

import { Plus, X } from "lucide-react";
import { percent, rupees } from "@/lib/tools/core";
import { COSTS, ROWS, calculateShop, checkShop, shopSample, shownRows, type Row } from "@/lib/tools/shop-profit";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

export default function ShopProfit() {
  const form = useToolForm(shopSample, checkShop);
  const v = form.values;
  const r = form.valid ? calculateShop(v) : null;
  const rows = shownRows(v);
  const unused = ROWS.find((i) => v[`on${i}`] === "no");

  const remove = (i: Row) => {
    form.set(`on${i}`, "no");
    form.set(`name${i}`, "");
    form.set(`sales${i}`, "");
    form.set(`margin${i}`, "");
  };

  return (
    <Calculator
      label="Kirana and shop profit calculator"
      form={
        <>
          <FormTools form={form} />
          <ChoiceField
            label="How do you count your margin?"
            hint="Buy at ₹80 and sell at ₹100: that is 20% on the selling price, or 25% on the cost."
            value={v.basis}
            onChange={(b) => form.set("basis", b)}
            options={[{ value: "selling", label: "On the selling price" }, { value: "cost", label: "On the cost" }]}
          />
          {rows.map((i, n) => {
            const name = form.bind(`name${i}`);
            return (
              <fieldset key={i} className="border-t border-veil/15 pt-5">
                <legend className="sr-only">Product group {n + 1}</legend>
                <div className="flex items-end gap-2">
                  <label className="block min-w-0 flex-1 text-base font-semibold text-bone">
                    Product group {n + 1}
                    <input
                      type="text"
                      maxLength={40}
                      autoComplete="off"
                      value={name.value}
                      aria-invalid={!!name.error}
                      aria-describedby={name.error ? `shop-name-${i}` : undefined}
                      onChange={(e) => name.onChange(e.target.value)}
                      onBlur={name.onBlur}
                      className={`mt-2 block min-h-12 w-full rounded-lg border bg-ink px-3.5 text-base font-normal text-bone focus:outline-none focus:ring-2 focus:ring-crimson-2/40 ${name.error ? "border-crimson-2" : "border-veil/25 focus:border-crimson-2"}`}
                    />
                  </label>
                  {rows.length > 1 && (
                    <button type="button" onClick={() => remove(i)} aria-label={`Remove product group ${n + 1}`} className="grid size-12 shrink-0 place-items-center rounded-lg border border-veil/25 text-bone hover:border-bone">
                      <X className="size-4" aria-hidden />
                    </button>
                  )}
                </div>
                {name.error && <p id={`shop-name-${i}`} role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{name.error}</p>}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <NumberField {...form.bind(`sales${i}`)} label="Sales a month" prefix="₹" />
                  <NumberField {...form.bind(`margin${i}`)} label={v.basis === "cost" ? "Markup" : "Margin"} suffix="%" />
                </div>
              </fieldset>
            );
          })}
          {unused && (
            <button type="button" onClick={() => form.set(`on${unused}`, "yes")} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone">
              <Plus className="size-4" aria-hidden /> Add a product group
            </button>
          )}
          <fieldset className="border-t border-veil/15 pt-5">
            <legend className="sr-only">Costs in a month</legend>
            <p className="text-lg font-semibold text-bone">Costs in a month</p>
            <p className="mt-0.5 text-sm text-mist">Leave a box empty if you do not have that cost.</p>
            <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">
              {COSTS.map((c) => <NumberField key={c.key} {...form.bind(c.key)} label={c.label} prefix="₹" />)}
            </div>
          </fieldset>
          <NumberField {...form.bind("owner")} label="Your own pay" hint="What you would pay somebody else to run the shop." prefix="₹" />
          <NumberField {...form.bind("days")} label="Days open in a month" suffix="days" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={r && r.net < 0 ? "Loss in a month" : "Profit in a month"}
          value={r ? rupees(r.net) : ""}
          note={r && (r.afterPay >= 0 ? `After your own pay of ${rupees(r.owner)}, the shop still has ${rupees(r.afterPay)}.` : `After your own pay of ${rupees(r.owner)}, the shop is short by ${rupees(-r.afterPay)}.`)}
          share={
            r
              ? `Shop profit in a month\nSales: ${rupees(r.sales)}\nGross profit: ${rupees(r.gross)} (${percent(r.average)})\nCosts: ${rupees(r.costs)}\nProfit: ${rupees(r.net)}\nAfter own pay: ${rupees(r.afterPay)}${r.breakEvenDay === null ? "" : `\nSale needed a day to cover costs: ${rupees(r.breakEvenDay)}`}\n${SITE_URL}/tools/shop-profit-calculator`
              : ""
          }
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: "Sales", value: rupees(r.sales) },
                  { label: "Gross profit", value: rupees(r.gross) },
                  { label: "Average margin on the selling price", value: percent(r.average) },
                  { label: "Costs", value: rupees(r.costs) },
                  { label: `Profit${r.net < 0 ? " (loss)" : ""}, ${percent(r.netMargin)} of sales`, value: rupees(r.net), strong: true },
                ]}
              />
              <p className="mt-6 text-lg font-semibold text-bone">The sale you need</p>
              {r.breakEven === null || r.withPay === null ? (
                <p className="mt-2 text-base leading-relaxed text-mist">With no margin, more sales cannot cover the costs. Check the margins first.</p>
              ) : (
                <Rows
                  rows={[
                    { label: "To cover the costs", value: <>{rupees(r.breakEven)} a month<br />{rupees(r.breakEvenDay!)} a day</> },
                    { label: "To cover costs and your pay", value: <>{rupees(r.withPay)} a month<br />{rupees(r.withPayDay!)} a day</> },
                    { label: "You sell now", value: `${rupees(r.salesDay)} a day`, strong: true },
                  ]}
                />
              )}
              <p className="mt-6 text-lg font-semibold text-bone">What if?</p>
              <Rows rows={[{ label: "Margin goes up from " + percent(r.average) + " to " + percent(r.average + 1), value: `${rupees(r.netMoreMargin)} profit` }, { label: "Sales fall by 10%, costs stay the same", value: `${rupees(r.netLessSales)} ${r.netLessSales < 0 ? "loss" : "profit"}` }]} />
            </>
          )}
        </Answer>
      }
      below={
        r && (
          <>
            {r.best && (
              <p className="text-base leading-relaxed text-bone">
                <strong>{r.best.name}</strong> earns the most: {rupees(r.best.profit)} a month, or {percent(r.best.profitShare)} of your gross profit, from {percent(r.best.salesShare)} of your sales.
                {r.biggest.name !== r.best.name && ` ${r.biggest.name} sells the most, but earns ${rupees(r.biggest.profit)}.`}
              </p>
            )}
            <Table caption="Your product groups, with the best earner first" head={["Group", "Sales", "Share of sales", "Margin", "Gross profit", "Share of profit"]} rows={r.groups.map((g) => [g.name, rupees(g.sales), percent(g.salesShare), percent(g.margin), rupees(g.profit), percent(g.profitShare)])} />
          </>
        )
      }
    />
  );
}
