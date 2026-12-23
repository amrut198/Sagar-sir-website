import { numberError, onlyErrors, parseNumber, type Errors } from "./core";

const FEE_GST = 0.18;
const TCS = 0.005;
const TDS = 0.001;

export type MeeshoValues = {
  registered: "yes" | "no"; gstRate: "r0" | "r3" | "r5" | "r18" | "r40";
  price: string; cost: string; packing: string;
  shipping: string; returnFee: string; rtoFee: string; commission: string; ads: string;
  returns: string; rto: string; resale: string; orders: string; target: string;
};

export function checkMeesho(v: MeeshoValues): Errors<MeeshoValues> {
  const money = { max: 1_000_000, money: true };
  const share = { max: 100 };
  const errors: Errors<MeeshoValues> = onlyErrors({
    price: numberError(v.price, "your price", { ...money, min: 1 }),
    cost: numberError(v.cost, "the product cost", money),
    packing: numberError(v.packing, "the packing cost, or 0", money),
    shipping: numberError(v.shipping, "the shipping charge, or 0", money),
    returnFee: numberError(v.returnFee, "the return charge, or 0", money),
    rtoFee: numberError(v.rtoFee, "the RTO charge, or 0", money),
    commission: numberError(v.commission, "the commission, or 0", { max: 50 }),
    ads: numberError(v.ads, "the ad cost, or 0", money),
    returns: numberError(v.returns, "the customer returns, or 0", share),
    rto: numberError(v.rto, "the RTO orders, or 0", share),
    resale: numberError(v.resale, "how many pieces you can sell again", share),
    orders: numberError(v.orders, "the orders you send in a month", { min: 1, max: 1_000_000, integer: true }),
    target: numberError(v.target, "the profit you want, or 0", money),
  });
  if (!errors.returns && !errors.rto && parseNumber(v.returns) + parseNumber(v.rto) >= 100) errors.rto = "Returns and RTO together must be below 100%.";
  return errors;
}

export function calculateMeesho(v: MeeshoValues) {
  const n = (key: Exclude<keyof MeeshoValues, "registered" | "gstRate">) => parseNumber(v[key]);
  const registered = v.registered === "yes";
  const gst = registered ? Number(v.gstRate.slice(1)) / 100 : 0;
  // Charges are typed without GST. The 18% on them is a cost only when no input credit is possible.
  const fee = registered ? 1 : 1 + FEE_GST;
  const commission = n("commission") / 100;
  const returned = n("returns") / 100;
  const rto = n("rto") / 100;
  const kept = 1 - returned - rto;
  const price = n("price");
  const ads = n("ads") * fee;
  const stockLoss = n("cost") * (1 - n("resale") / 100);

  const fixed = n("cost") + n("packing") + n("shipping") * fee;
  const keepsPerRupee = 1 / (1 + gst) - commission * fee;
  // Results for one order of each kind, before ads.
  const delivered = price * keepsPerRupee - fixed;
  const customerReturn = -((n("shipping") + n("returnFee")) * fee + n("packing") + stockLoss);
  const undelivered = -(n("rtoFee") * fee + n("packing") + stockLoss);
  const profitAt = (deliveredProfit: number, r: number) => (1 - r - rto) * deliveredProfit + r * customerReturn + rto * undelivered - ads;
  const perOrder = profitAt(delivered, returned);

  const base = price / (1 + gst);
  // Marketplaces do not collect GST TCS from sellers who use an enrolment ID.
  const heldBack = base * ((registered ? TCS : 0) + TDS);
  const charges = (price * commission + n("shipping")) * (1 + FEE_GST);

  const atZero = profitAt(delivered, 0);
  const highestReturns = atZero <= 0 ? null : Math.min(1 - rto, atZero / (delivered - customerReturn));
  const needed = n("target") + ads - returned * customerReturn - rto * undelivered;
  const safePrice = keepsPerRupee > 0 ? (needed / kept + fixed) / keepsPerRupee : null;

  return {
    registered, price, base, outputGst: price - base, charges, heldBack,
    payout: price - charges - heldBack,
    delivered: delivered - ads, returnLoss: -(customerReturn - ads), rtoLoss: -(undelivered - ads),
    perOrder, monthly: perOrder * n("orders"), orders: n("orders"), kept,
    highestReturns, safePrice, target: n("target"),
  };
}
