import { addDays, dateError, numberError, onlyErrors, parseDate, parseNumber, showDate, type Errors, type ToolLang } from "@/lib/tools/core";
import { paperOf, stages, type PaperId } from "./papers";

/** goods: sells only goods. food: needs FSSAI. unit: makes or processes. scale: sells by weight. */
type Trade = { label: string; goods?: boolean; food?: boolean; unit?: boolean; scale?: boolean };
export const trades = {
  tiffin: { label: "Tiffin, baking or food from a kitchen", food: true, unit: true },
  restaurant: { label: "Hotel, café or food stall", food: true, unit: true },
  kirana: { label: "Kirana, dairy or sweet shop", goods: true, food: true, scale: true },
  masala: { label: "Masala, papad, flour or snack unit", goods: true, food: true, unit: true, scale: true },
  shop: { label: "Clothes, hardware or other shop", goods: true },
  medical: { label: "Medical shop", goods: true },
  salon: { label: "Salon, parlour or gym" },
  coaching: { label: "Coaching or training class" },
  agency: { label: "Agency, IT or other office work" },
  repair: { label: "Garage, repair or other service" },
  factory: { label: "Workshop or small factory", goods: true, unit: true },
  online: { label: "Online shop, no food", goods: true },
} satisfies Record<string, Trade>;
export type TradeId = keyof typeof trades;

export type LicenceValues = {
  trade: TradeId;
  area: "city" | "village";
  place: "home" | "shop";
  owners: "one" | "partners" | "company";
  sells: "near" | "marketplace" | "states" | "abroad";
  packs: "yes" | "no";
  workers: string;
  sales: string;
  opens: string;
};

export const checkLicence = (v: LicenceValues, lang: ToolLang = "en"): Errors<LicenceValues> =>
  onlyErrors({
    workers: numberError(v.workers, lang === "mr" ? "कामगारांची संख्या" : "the number of workers", { min: 0, max: 100_000, integer: true }, lang),
    sales: numberError(v.sales, lang === "mr" ? "वर्षाची विक्री" : "the yearly sales", { min: 0, max: 5_000_000_000, money: true }, lang),
    opens: v.opens ? dateError(v.opens, lang === "mr" ? "सुरू करण्याची तारीख" : "the opening date", { min: "2020-01-01" }, lang) : undefined,
  });

export type Item = { id: PaperId; /** need: get it. ask: find out if it applies to you. */ status: "need" | "ask"; why: string; by?: string };
const GOODS_LIMIT = 4_000_000;
const SERVICE_LIMIT = 2_000_000;

/** `say` turns each sentence into the visitor’s language. */
export function checklist(v: LicenceValues, say: (key: string) => string = (x) => x, lang: ToolLang = "en"): Item[] {
  const t: Trade = trades[v.trade];
  const workers = parseNumber(v.workers);
  const sales = parseNumber(v.sales);
  const opens = v.opens ? parseDate(v.opens) : NaN;
  const items: Item[] = [];
  const add = (id: PaperId, status: Item["status"], why: string) => {
    const { within } = paperOf(id);
    items.push({ id, status, why: say(why), by: within ? (Number.isNaN(opens) ? say("Within {n} days of opening").replace("{n}", String(within)) : say("By {date}").replace("{date}", showDate(addDays(opens, within), lang))) : undefined });
  };

  add("place", v.place === "home" ? "ask" : "need", v.place === "home" ? "If customers come to your home or you put up a board, ask the society and the local office." : "Ask for the permitted use of the place in writing, before you pay the deposit.");
  if (v.area === "village") add("gramPanchayat", "ask", "Your business is in a village, so begin with the gram panchayat.");
  if (v.area === "city" && v.place === "shop") add("trade", "ask", v.trade === "restaurant" ? "Eating places often need a health licence from the corporation. Ask the ward office." : t.unit ? "Making or processing is on the list in many cities. Ask the ward office." : "Ordinary shops and offices usually do not need it. Ask once at the ward office.");
  if (v.place === "shop" && v.trade !== "agency" && v.trade !== "online") add("fire", "ask", v.trade === "coaching" ? "Many students in one room is exactly what the fire office looks at." : "Ask the fire office what the size and use of your place need.");
  if (t.unit) add("pollution", "ask", v.trade === "masala" ? "News reports say that flour, papad and spice work moved to the simplest category in January 2026, with a one-page online form and no fee. Confirm it on the portal." : v.trade === "tiffin" || v.trade === "restaurant" ? "Smoke, oil and waste water matter here. Ask the board’s local office about your size." : "It depends on what you make and how. Dry cutting and fabrication is in the simplest category.");

  if (v.owners === "partners") add("deed", "need", "Two owners need the money, the work and the exit in writing.");
  if (v.owners === "company") add("company", "need", "You chose an LLP or a company, so this comes before everything that is made in its name.");
  if (v.owners !== "one") add("pan", "need", "The firm is separate from you, so it needs its own number.");
  if (t.food) add("fssai", "need", sales > 500_000_000 ? "Above ₹50 crore of sales most food businesses need a Central licence, ₹7,500 a year." : sales > 15_000_000 ? "Above ₹1.5 crore of sales you usually need a State licence, ₹5,000 a year." : v.trade === "tiffin" || v.trade === "kirana" || v.trade === "masala" || v.trade === "restaurant" ? "Up to ₹1.5 crore of sales the basic registration is usually enough, ₹100 a year. Caterers need a State licence." : "");
  if (v.trade === "medical") add("drug", "need", "You cannot sell medicines without it. Find the pharmacist first.");
  add("udyam", "need", "It is free and takes a few minutes. Do it yourself.");
  add("account", "need", "Keep shop money and house money apart from the first day.");

  add("shopAct", v.place === "home" || v.area === "village" || v.trade === "factory" ? "ask" : "need", v.trade === "factory" ? "A factory has its own labour rules. Ask the labour office which ones apply to you." : workers >= 20 ? "You have 20 or more workers, so you need the registration certificate." : v.area === "village" ? "Ask if the law applies in your village. With fewer than 20 workers it is only an online intimation." : v.place === "home" ? "Work at home without staff may not need it, but banks like the receipt." : "You have fewer than 20 workers, so an online intimation is enough.");
  add("profTax", workers > 0 ? "need" : "ask", workers > 0 ? "You have staff. Check the salaries for PTRC, and take PTEC for the business." : "Most owners have to pay PTEC, even without staff. Confirm your case with a CA.");

  const limit = t.goods ? GOODS_LIMIT : SERVICE_LIMIT;
  if (sales > limit) add("gst", "need", t.goods ? "Your sales are above the limit of ₹40 lakh for goods." : "Your sales are above the limit of ₹20 lakh with services.");
  else if (t.goods && v.sells === "marketplace") add("gst", "need", "Marketplaces ask for it. A small seller of goods who sells only inside Maharashtra can use an enrolment number in its place.");
  else if (t.goods && (v.sells === "states" || v.sells === "abroad")) add("gst", "need", "Goods sent outside the state need GST, whatever your sales are.");
  else add("gst", "ask", v.trade === "agency" ? "You are below ₹20 lakh with services. But business clients often want a GST bill, so ask yours." : t.goods ? "You are below ₹40 lakh for goods, so you can wait. Look at your sales every three months." : "You are below ₹20 lakh with services, so you can wait. Look at your sales every three months.");

  if (v.packs === "yes") add("metrology", "need", "Your name is on a sealed pack.");
  else if (t.scale) add("metrology", "ask", "You need this only for your own packs. But if you weigh in the shop, get the scale checked.");
  if (v.sells === "abroad") add("iec", t.goods || t.food ? "need" : "ask", t.goods || t.food ? "Customs and your bank will ask for it." : "For services it may not be needed. Ask your bank.");
  if (workers >= 10) add("esic", "need", "You have 10 or more workers.");
  if (workers >= 20) add("epf", "need", "You have 20 or more workers.");
  add("trademark", "ask", v.packs === "yes" ? "Your name is on the pack, so somebody can copy it. Search the name first." : "Do it when you are sure of the name and spend money on it.");

  const order = (i: Item) => stages.findIndex((s) => s.id === paperOf(i.id).stage);
  return items.sort((a, b) => order(a) - order(b));
}
