import { numberError, onlyErrors, parseNumber, type Errors } from "./core";

/** From the FoSCoS table "Kind of Business Eligibility", updated on 1 April 2026. Limits are inclusive. */
export const REGISTRATION_LIMIT = 15_000_000;
export const STATE_LIMIT = 500_000_000;
export const FEES = { registration: 100, state: 5000, central: 7500, railway: 2000 };
export const FSSAI_CHECKED = "23 December 2026";

/**
 * standard: registration, state, central by turnover. noCentral: registration, then state at any turnover.
 * caterer: no registration. central: central at any turnover. petty and hawker: registration only.
 */
type Rule = "standard" | "noCentral" | "caterer" | "central" | "petty" | "hawker" | "hotel" | "hotel5" | "railway";
type Papers = "making" | "trade" | "service" | "import";

export const businesses = {
  home: { label: "Home kitchen, tiffin or dabba service", rule: "noCentral", papers: "service" },
  baker: { label: "Home baker, sweets, snacks, pickles or masala maker", rule: "standard", papers: "making" },
  restaurant: { label: "Restaurant or café", rule: "standard", papers: "service" },
  cloud: { label: "Cloud kitchen or Swiggy and Zomato seller", rule: "standard", papers: "service" },
  dhaba: { label: "Dhaba or food stall", rule: "noCentral", papers: "service" },
  petty: { label: "Tea or snack shop", rule: "petty", papers: "service" },
  hawker: { label: "Hawker with a cart or on foot", rule: "hawker", papers: "service" },
  caterer: { label: "Caterer for weddings and events", rule: "caterer", papers: "service" },
  canteen: { label: "Canteen, club or banquet hall", rule: "noCentral", papers: "service" },
  hotel: { label: "Hotel, up to 4 stars", rule: "hotel", papers: "service" },
  hotel5: { label: "Hotel, 5 stars or more", rule: "hotel5", papers: "service" },
  kirana: { label: "Kirana, bakery shop or other food shop", rule: "standard", papers: "trade" },
  wholesale: { label: "Wholesaler or distributor", rule: "standard", papers: "trade" },
  storage: { label: "Godown or cold storage", rule: "standard", papers: "trade" },
  transport: { label: "Food transport", rule: "standard", papers: "trade" },
  factory: { label: "Food factory or repacking unit", rule: "standard", papers: "making" },
  dairy: { label: "Dairy, milk or milk products", rule: "standard", papers: "making" },
  mill: { label: "Flour, rice or dal mill", rule: "noCentral", papers: "making" },
  supplement: { label: "Health supplements or nutraceuticals", rule: "central", papers: "making" },
  importer: { label: "Importer of food", rule: "central", papers: "import" },
  exporter: { label: "Merchant exporter of food", rule: "central", papers: "import" },
  online: { label: "E-commerce platform or online food store", rule: "central", papers: "trade" },
  railway: { label: "Food business at a railway station", rule: "railway", papers: "service" },
  airport: { label: "Food business at an airport or seaport", rule: "central", papers: "service" },
} as const satisfies Record<string, { label: string; rule: Rule; papers: Papers }>;

export type Business = keyof typeof businesses;
export type FssaiValues = { business: Business; turnover: string; premises: string; states: "one" | "more"; years: string };

export function checkFssai(v: FssaiValues): Errors<FssaiValues> {
  const errors: Errors<FssaiValues> = onlyErrors({
    turnover: numberError(v.turnover, "your yearly food sales", { min: 0, max: 100_000_000_000, money: true }),
    premises: numberError(v.premises, "the number of premises", { min: 1, max: 500, integer: true }),
    years: numberError(v.years, "the number of years", { min: 1, max: 10, integer: true }),
  });
  const { rule, label } = businesses[v.business];
  if (!errors.turnover && (rule === "petty" || rule === "hawker") && parseNumber(v.turnover) > REGISTRATION_LIMIT)
    errors.turnover = `“${label}” is for sales up to ₹1.5 crore. Choose “Restaurant or café” for higher sales.`;
  if (!errors.premises && v.states === "more" && parseNumber(v.premises) < 2) errors.premises = "For two or more states, enter at least 2 premises.";
  return errors;
}

type Kind = "registration" | "state" | "central";
const names = { registration: "FSSAI Registration", state: "State Licence", central: "Central Licence" };
const papers: Record<Papers, string[]> = {
  making: ["Layout plan of the unit", "List of machines and equipment", "Water test report"],
  trade: [],
  service: [],
  import: ["Import Export Code (IEC)"],
};

export function calculateFssai(v: FssaiValues) {
  const { rule, papers: extra } = businesses[v.business];
  const turnover = parseNumber(v.turnover);
  const premises = parseNumber(v.premises);
  const years = parseNumber(v.years);
  const small = turnover <= REGISTRATION_LIMIT;
  let kind: Kind;
  let reason: string;

  if (rule === "central" || rule === "hotel5") {
    kind = "central";
    reason = rule === "hotel5" ? "A hotel with 5 stars or more needs a Central Licence, whatever its sales are." : "This kind of business needs a Central Licence, whatever its sales are.";
  } else if (rule === "caterer") {
    kind = turnover <= STATE_LIMIT ? "state" : "central";
    reason = kind === "state" ? "A caterer cannot use the basic registration. Sales up to ₹50 crore need a State Licence." : "A caterer with sales above ₹50 crore needs a Central Licence.";
  } else if (small) {
    kind = "registration";
    reason = "Your yearly sales are not more than ₹1.5 crore, so the basic registration is enough.";
  } else if (rule === "railway") {
    kind = "central";
    reason = "At a railway station, sales above ₹1.5 crore need a Central Licence at the railway fee.";
  } else if (rule === "noCentral" || rule === "hotel" || turnover <= STATE_LIMIT) {
    kind = "state";
    reason = rule === "standard" ? "Your yearly sales are more than ₹1.5 crore and not more than ₹50 crore." : "Above ₹1.5 crore, this kind of business needs a State Licence. The table has no higher level for it.";
  } else {
    kind = "central";
    reason = "Your yearly sales are more than ₹50 crore.";
  }

  const railway = rule === "railway";
  const fee = rule === "hawker" ? 0 : railway && kind === "central" ? FEES.railway : FEES[kind];
  const headOffice = v.states === "more" ? FEES.central : 0;
  const yearly = fee * premises + headOffice;
  const documents =
    kind === "registration"
      ? ["Photo of the owner", "Identity proof", "Proof of the address where you make or sell food"]
      : ["Photo and identity proof of the owner, partners or directors", "Proof of the premises, such as a rent agreement or light bill", "Papers of the firm, such as a partnership deed or company certificate", "List of the food categories you will handle", "Food safety plan or declaration", ...papers[extra]];
  return {
    kind,
    name: railway && kind === "registration" ? "Central Registration (Railways)" : names[kind],
    fee,
    premises,
    years,
    headOffice,
    yearly,
    total: yearly * years,
    reason,
    documents,
    time: kind === "registration" ? "About 7 working days" : "Up to 60 days",
  };
}
