"use client";

import { Plus, X } from "lucide-react";
import { percent, rupees, type ToolLang } from "@/lib/tools/core";
import { COSTS, ROWS, calculateShop, checkShop, shopSample, shopSampleMr, shownRows, type Row } from "@/lib/tools/shop-profit";
import { Table } from "../Prose";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

export default function ShopProfit({ lang = "en" }: { lang?: ToolLang }) {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const form = useToolForm(lang === "mr" ? shopSampleMr : shopSample, (v) => checkShop(v, lang));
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
      label={say("Kirana and shop profit calculator", "किराणा आणि दुकान नफा कॅल्क्युलेटर")}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <ChoiceField
            label={say("How do you count your margin?", "तुम्ही मार्जिन कसे मोजता?")}
            hint={say("Buy at ₹80 and sell at ₹100: that is 20% on the selling price, or 25% on the cost.", "₹80 ला घेऊन ₹100 ला विकले: विक्री किमतीवर 20% किंवा खरेदी किमतीवर 25%.")}
            value={v.basis}
            onChange={(b) => form.set("basis", b)}
            options={[{ value: "selling", label: say("On the selling price", "विक्री किमतीवर") }, { value: "cost", label: say("On the cost", "खरेदी किमतीवर") }]}
          />
          {rows.map((i, n) => {
            const name = form.bind(`name${i}`);
            return (
              <fieldset key={i} className="border-t border-veil/15 pt-5">
                <legend className="sr-only">{say("Product group", "वस्तूंचा गट")} {n + 1}</legend>
                <div className="flex items-end gap-2">
                  <label className="block min-w-0 flex-1 text-base font-semibold text-bone">
                    {say("Product group", "वस्तूंचा गट")} {n + 1}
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
                    <button type="button" onClick={() => remove(i)} aria-label={say(`Remove product group ${n + 1}`, `वस्तूंचा गट ${n + 1} काढा`)} className="grid size-12 shrink-0 place-items-center rounded-lg border border-veil/25 text-bone hover:border-bone">
                      <X className="size-4" aria-hidden />
                    </button>
                  )}
                </div>
                {name.error && <p id={`shop-name-${i}`} role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{name.error}</p>}
                <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">
                  <NumberField {...form.bind(`sales${i}`)} label={say("Sales a month", "महिन्याची विक्री")} prefix="₹" />
                  <NumberField {...form.bind(`margin${i}`)} label={v.basis === "cost" ? say("Markup", "मार्कअप") : say("Margin", "मार्जिन")} suffix="%" />
                </div>
              </fieldset>
            );
          })}
          {unused && (
            <button type="button" onClick={() => form.set(`on${unused}`, "yes")} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone">
              <Plus className="size-4" aria-hidden /> {say("Add a product group", "वस्तूंचा गट जोडा")}
            </button>
          )}
          <fieldset className="border-t border-veil/15 pt-5">
            <legend className="sr-only">{say("Costs in a month", "महिन्याचे खर्च")}</legend>
            <p className="text-lg font-semibold text-bone">{say("Costs in a month", "महिन्याचे खर्च")}</p>
            <p className="mt-0.5 text-sm text-mist">{say("Leave a box empty if you do not have that cost.", "तो खर्च नसेल, तर रकाना रिकामा ठेवा.")}</p>
            <div className="mt-4 grid items-end gap-4 sm:grid-cols-2">
              {COSTS.map((c) => <NumberField key={c.key} {...form.bind(c.key)} label={say(c.label, c.mr)} prefix="₹" />)}
            </div>
          </fieldset>
          <NumberField {...form.bind("owner")} label={say("Your own pay", "तुमचा स्वतःचा पगार")} hint={say("What you would pay somebody else to run the shop.", "दुकान चालवायला दुसऱ्या कोणाला जितके दिले असते तितके.")} prefix="₹" />
          <NumberField {...form.bind("days")} label={say("Days open in a month", "महिन्यात दुकान उघडे असलेले दिवस")} suffix={say("days", "दिवस")} />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={r && r.net < 0 ? say("Loss in a month", "महिन्याचा तोटा") : say("Profit in a month", "महिन्याचा नफा")}
          value={r ? rupees(r.net) : ""}
          note={r && (r.afterPay >= 0 ? say(`After your own pay of ${rupees(r.owner)}, the shop still has ${rupees(r.afterPay)}.`, `तुमचा ${rupees(r.owner)} पगार जाऊनही दुकानाकडे ${rupees(r.afterPay)} उरतात.`) : say(`After your own pay of ${rupees(r.owner)}, the shop is short by ${rupees(-r.afterPay)}.`, `तुमचा ${rupees(r.owner)} पगार धरला, तर दुकानाला ${rupees(-r.afterPay)} कमी पडतात.`))}
          share={
            r
              ? say(`Shop profit in a month\nSales: ${rupees(r.sales)}\nGross profit: ${rupees(r.gross)} (${percent(r.average)})\nCosts: ${rupees(r.costs)}\nProfit: ${rupees(r.net)}\nAfter own pay: ${rupees(r.afterPay)}${r.breakEvenDay === null ? "" : `\nSale needed a day to cover costs: ${rupees(r.breakEvenDay)}`}\n${SITE_URL}/tools/shop-profit-calculator`, `दुकानाचा महिन्याचा नफा\nविक्री: ${rupees(r.sales)}\nग्रॉस नफा: ${rupees(r.gross)} (${percent(r.average)})\nखर्च: ${rupees(r.costs)}\nनफा: ${rupees(r.net)}\nस्वतःचा पगार जाऊन: ${rupees(r.afterPay)}${r.breakEvenDay === null ? "" : `\nखर्च भागवण्यासाठी रोजची विक्री: ${rupees(r.breakEvenDay)}`}\n${SITE_URL}/tools/shop-profit-calculator`)
              : ""
          }
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: say("Sales", "विक्री"), value: rupees(r.sales) },
                  { label: say("Gross profit", "ग्रॉस नफा"), value: rupees(r.gross) },
                  { label: say("Average margin on the selling price", "विक्री किमतीवर सरासरी मार्जिन"), value: percent(r.average) },
                  { label: say("Costs", "खर्च"), value: rupees(r.costs) },
                  { label: say(`Profit${r.net < 0 ? " (loss)" : ""}, ${percent(r.netMargin)} of sales`, `नफा${r.net < 0 ? " (तोटा)" : ""}, विक्रीच्या ${percent(r.netMargin)}`), value: rupees(r.net), strong: true },
                ]}
              />
              <p className="mt-6 text-lg font-semibold text-bone">{say("The sale you need", "लागणारी विक्री")}</p>
              {r.breakEven === null || r.withPay === null ? (
                <p className="mt-2 text-base leading-relaxed text-mist">{say("With no margin, more sales cannot cover the costs. Check the margins first.", "मार्जिनच नसेल, तर जास्त विक्रीनेही खर्च भागणार नाही. आधी मार्जिन तपासा.")}</p>
              ) : (
                <Rows
                  rows={[
                    { label: say("To cover the costs", "खर्च भागवण्यासाठी"), value: <>{say(`${rupees(r.breakEven)} a month`, `महिन्याला ${rupees(r.breakEven)}`)}<br />{say(`${rupees(r.breakEvenDay!)} a day`, `रोज ${rupees(r.breakEvenDay!)}`)}</> },
                    { label: say("To cover costs and your pay", "खर्च आणि तुमचा पगार भागवण्यासाठी"), value: <>{say(`${rupees(r.withPay)} a month`, `महिन्याला ${rupees(r.withPay)}`)}<br />{say(`${rupees(r.withPayDay!)} a day`, `रोज ${rupees(r.withPayDay!)}`)}</> },
                    { label: say("You sell now", "सध्याची विक्री"), value: say(`${rupees(r.salesDay)} a day`, `रोज ${rupees(r.salesDay)}`), strong: true },
                  ]}
                />
              )}
              <p className="mt-6 text-lg font-semibold text-bone">{say("What if?", "असे झाले तर?")}</p>
              <Rows rows={[{ label: say("Margin goes up from " + percent(r.average) + " to " + percent(r.average + 1), `मार्जिन ${percent(r.average)} वरून ${percent(r.average + 1)} झाले`), value: say(`${rupees(r.netMoreMargin)} profit`, `${rupees(r.netMoreMargin)} नफा`) }, { label: say("Sales fall by 10%, costs stay the same", "विक्री 10% कमी झाली, खर्च तेवढेच राहिले"), value: say(`${rupees(r.netLessSales)} ${r.netLessSales < 0 ? "loss" : "profit"}`, `${rupees(r.netLessSales)} ${r.netLessSales < 0 ? "तोटा" : "नफा"}`) }]} />
            </>
          )}
        </Answer>
      }
      below={
        r && (
          <>
            {r.best && (
              <p className="text-base leading-relaxed text-bone">
                <strong>{r.best.name}</strong>{say(` earns the most: ${rupees(r.best.profit)} a month, or ${percent(r.best.profitShare)} of your gross profit, from ${percent(r.best.salesShare)} of your sales.`, `: सर्वात जास्त कमाई इथून. महिन्याला ${rupees(r.best.profit)}, म्हणजे ग्रॉस नफ्याच्या ${percent(r.best.profitShare)}, विक्रीच्या ${percent(r.best.salesShare)} मधून.`)}
                {r.biggest.name !== r.best.name && say(` ${r.biggest.name} sells the most, but earns ${rupees(r.biggest.profit)}.`, ` सर्वात जास्त विक्री “${r.biggest.name}” ची, पण त्यातून ${rupees(r.biggest.profit)} मिळतात.`)}
              </p>
            )}
            <Table caption={say("Your product groups, with the best earner first", "तुमचे वस्तूंचे गट, सर्वात जास्त कमाई देणारा आधी")} head={[say("Group", "गट"), say("Sales", "विक्री"), say("Share of sales", "विक्रीतील वाटा"), say("Margin", "मार्जिन"), say("Gross profit", "ग्रॉस नफा"), say("Share of profit", "नफ्यातील वाटा")]} rows={r.groups.map((g) => [g.name, rupees(g.sales), percent(g.salesShare), percent(g.margin), rupees(g.profit), percent(g.profitShare)])} />
          </>
        )
      }
    />
  );
}
