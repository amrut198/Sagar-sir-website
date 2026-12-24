import { numberError, onlyErrors, parseNumber, type Errors, type ToolLang } from "./core";

const FEE_GST = 0.18;
const TCS = 0.005;
const TDS = 0.001;

export type MeeshoValues = {
  registered: "yes" | "no"; gstRate: "r0" | "r3" | "r5" | "r18" | "r40";
  price: string; cost: string; packing: string;
  shipping: string; returnFee: string; rtoFee: string; commission: string; ads: string;
  returns: string; rto: string; resale: string; orders: string; target: string;
};

export function checkMeesho(v: MeeshoValues, lang: ToolLang = "en"): Errors<MeeshoValues> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const money = { max: 1_000_000, money: true };
  const share = { max: 100 };
  const errors: Errors<MeeshoValues> = onlyErrors({
    price: numberError(v.price, say("your price", "तुमची किंमत"), { ...money, min: 1 }, lang),
    cost: numberError(v.cost, say("the product cost", "वस्तूचा खर्च"), money, lang),
    packing: numberError(v.packing, say("the packing cost, or 0", "पॅकिंगचा खर्च किंवा 0"), money, lang),
    shipping: numberError(v.shipping, say("the shipping charge, or 0", "शिपिंग शुल्क किंवा 0"), money, lang),
    returnFee: numberError(v.returnFee, say("the return charge, or 0", "रिटर्नचे शुल्क किंवा 0"), money, lang),
    rtoFee: numberError(v.rtoFee, say("the RTO charge, or 0", "RTO शुल्क किंवा 0"), money, lang),
    commission: numberError(v.commission, say("the commission, or 0", "कमिशन किंवा 0"), { max: 50 }, lang),
    ads: numberError(v.ads, say("the ad cost, or 0", "जाहिरात खर्च किंवा 0"), money, lang),
    returns: numberError(v.returns, say("the customer returns, or 0", "ग्राहकांचे रिटर्न किंवा 0"), share, lang),
    rto: numberError(v.rto, say("the RTO orders, or 0", "RTO ऑर्डर किंवा 0"), share, lang),
    resale: numberError(v.resale, say("how many pieces you can sell again", "किती नग पुन्हा विकता येतील ते"), share, lang),
    orders: numberError(v.orders, say("the orders you send in a month", "महिन्यात पाठवलेल्या ऑर्डर"), { min: 1, max: 1_000_000, integer: true }, lang),
    target: numberError(v.target, say("the profit you want, or 0", "हवा असलेला नफा किंवा 0"), money, lang),
  });
  if (!errors.returns && !errors.rto && parseNumber(v.returns) + parseNumber(v.rto) >= 100) errors.rto = say("Returns and RTO together must be below 100%.", "रिटर्न आणि RTO मिळून 100% पेक्षा कमी असायला हवेत.");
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
