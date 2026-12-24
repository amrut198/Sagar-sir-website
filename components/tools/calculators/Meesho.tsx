"use client";

import { count, percent, rupees } from "@/lib/tools/core";
import { calculateMeesho, checkMeesho, type MeeshoValues } from "@/lib/tools/meesho";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: MeeshoValues = { registered: "yes", gstRate: "r5", price: "399", cost: "160", packing: "12", shipping: "65", returnFee: "150", rtoFee: "0", commission: "0", ads: "8", returns: "12", rto: "10", resale: "80", orders: "300", target: "50" };

export default function Meesho() {
  const form = useToolForm(sample, checkMeesho);
  const r = form.valid ? calculateMeesho(form.values) : null;
  const loss = !!r && r.perOrder < 0;
  const safe = r?.safePrice == null ? "Not possible with this commission" : rupees(Math.ceil(r.safePrice - 1e-9));
  const limit = !r ? "" : r.highestReturns === null ? "None at this price" : percent(r.highestReturns * 100);
  const noCredit = form.values.registered === "no";

  return (
    <Calculator
      label="Meesho profit calculator"
      form={
        <>
          <FormTools form={form} />
          <ChoiceField label="Do you sell with a GST number?" hint="Choose Yes if you also claim input credit. Choose No if you sell with an enrolment ID." value={form.values.registered} onChange={(x) => form.set("registered", x)} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
          <NumberField {...form.bind("price")} label="Your price for one piece" hint={noCredit ? "The price on which Meesho works out your payment." : "The price on which Meesho works out your payment, with GST."} prefix="₹" />
          {!noCredit && <SelectField label="GST rate on the product" value={form.values.gstRate} onChange={(x) => form.set("gstRate", x)} options={[{ value: "r0", label: "0%" }, { value: "r3", label: "3%" }, { value: "r5", label: "5%" }, { value: "r18", label: "18%" }, { value: "r40", label: "40%" }]} />}
          <NumberField {...form.bind("cost")} label="Product cost" hint={noCredit ? "What you paid for one piece, with GST." : "What you paid for one piece, without GST."} prefix="₹" />
          <NumberField {...form.bind("packing")} label="Packing for one order" hint="Bag, label, tape and thank-you card." prefix="₹" />
          <NumberField {...form.bind("shipping")} label="Shipping charge for a sent order" hint="From your panel or payment report, without GST. Write 0 if it is not taken from your price." prefix="₹" />
          <NumberField {...form.bind("returnFee")} label="Charge for one customer return" hint="Return shipping without GST. It depends on the weight." prefix="₹" />
          <NumberField {...form.bind("rtoFee")} label="Charge for one RTO" hint="A parcel that was never delivered. Meesho’s pricing page says ₹0." prefix="₹" />
          <NumberField {...form.bind("commission")} label="Commission" hint="Meesho’s pricing page says 0%." suffix="%" />
          <NumberField {...form.bind("ads")} label="Ad cost for each order sent" hint="Last month’s ad bill without GST, divided by the orders you sent." prefix="₹" />
          <NumberField {...form.bind("returns")} label="Customer returns" hint="Out of 100 orders sent, how many come back after delivery?" suffix="%" />
          <NumberField {...form.bind("rto")} label="RTO orders" hint="Out of 100 orders sent, how many are never delivered?" suffix="%" />
          <NumberField {...form.bind("resale")} label="Returned pieces you can sell again" hint="Out of 100 pieces that come back." suffix="%" />
          <NumberField {...form.bind("orders")} label="Orders sent in a month" suffix="orders" />
          <NumberField {...form.bind("target")} label="Profit you want on each order sent" prefix="₹" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          label={loss ? "Loss on each order you send" : "Real profit on each order you send"}
          value={r ? rupees(Math.abs(r.perOrder), 2) : ""}
          note={r && (loss ? `At this price you lose about ${rupees(-r.monthly)} a month on ${count(r.orders)} orders.` : `That is about ${rupees(r.monthly)} a month on ${count(r.orders)} orders, before rent, salaries and income tax.`)}
          share={r ? `Meesho profit\nPrice: ${rupees(r.price)}\n${loss ? "Loss" : "Profit"} per order sent: ${rupees(Math.abs(r.perOrder), 2)}\n${loss ? "Loss" : "Profit"} in a month: ${rupees(Math.abs(r.monthly))}\nLowest price for ${rupees(r.target)} profit: ${safe}\nHighest customer returns before a loss: ${limit}\n${SITE_URL}/tools/meesho-profit-calculator` : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: "One order that the customer keeps", value: rupees(r.delivered, 2) },
                  { label: "One customer return", value: rupees(-r.returnLoss, 2) },
                  { label: "One RTO", value: rupees(-r.rtoLoss, 2) },
                  { label: "Orders that customers keep", value: percent(r.kept * 100) },
                  { label: `Lowest price for ${rupees(r.target)} profit`, value: safe, strong: true },
                  { label: "Customer returns you can bear", value: limit, strong: true },
                ]}
              />
              <h2 className="mt-7 text-base font-semibold text-bone">What reaches your bank for one delivered order</h2>
              <Rows
                rows={[
                  { label: "Your price", value: rupees(r.price, 2) },
                  { label: "Shipping and commission, with 18% GST", value: rupees(-r.charges, 2) },
                  { label: r.registered ? "TCS and TDS held back" : "TDS held back", value: rupees(-r.heldBack, 2) },
                  { label: "Payout before ads", value: rupees(r.payout, 2), strong: true },
                ]}
              />
              <p className="mt-4 text-sm leading-relaxed text-mist">
                {r.registered && r.outputGst > 0 && <>From this payout you still pay {rupees(r.outputGst, 2)} of GST on the sale, less your input credit. </>}
                The tax held back is not a cost. You claim it in your returns, so it is not in the profit above.
              </p>
            </>
          )}
        </Answer>
      }
    />
  );
}
