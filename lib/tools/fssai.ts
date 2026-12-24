import { numberError, onlyErrors, parseNumber, type Errors, type ToolLang } from "./core";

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
const labelsMr: Record<Business, string> = {
  home: "घरगुती किचन, टिफिन किंवा डबा सेवा",
  baker: "घरगुती बेकर, मिठाई, फराळ, लोणचे किंवा मसाला बनवणारे",
  restaurant: "रेस्टॉरंट किंवा कॅफे",
  cloud: "क्लाउड किचन किंवा Swiggy आणि Zomato विक्रेता",
  dhaba: "ढाबा किंवा खाद्यपदार्थांचा स्टॉल",
  petty: "चहा किंवा नाश्त्याचे दुकान",
  hawker: "गाडीवर किंवा फिरून विकणारे",
  caterer: "लग्न आणि कार्यक्रमांसाठी केटरर",
  canteen: "कॅन्टीन, क्लब किंवा बँक्वेट हॉल",
  hotel: "हॉटेल, 4 स्टारपर्यंत",
  hotel5: "हॉटेल, 5 स्टार किंवा जास्त",
  kirana: "किराणा, बेकरी शॉप किंवा इतर खाद्य दुकान",
  wholesale: "घाऊक विक्रेता किंवा वितरक",
  storage: "गोदाम किंवा कोल्ड स्टोरेज",
  transport: "खाद्यपदार्थांची वाहतूक",
  factory: "खाद्य कारखाना किंवा रिपॅकिंग युनिट",
  dairy: "डेअरी, दूध किंवा दुधाचे पदार्थ",
  mill: "पीठ, तांदूळ किंवा डाळ गिरणी",
  supplement: "हेल्थ सप्लिमेंट किंवा न्यूट्रास्युटिकल्स",
  importer: "खाद्यपदार्थांचे आयातदार",
  exporter: "खाद्यपदार्थांचे मर्चंट एक्सपोर्टर",
  online: "ई-कॉमर्स प्लॅटफॉर्म किंवा ऑनलाइन फूड स्टोअर",
  railway: "रेल्वे स्टेशनवरील खाद्य व्यवसाय",
  airport: "विमानतळ किंवा बंदरावरील खाद्य व्यवसाय",
};
export const businessLabel = (business: Business, lang: ToolLang = "en") => (lang === "mr" ? labelsMr[business] : businesses[business].label);

export type FssaiValues = { business: Business; turnover: string; premises: string; states: "one" | "more"; years: string };

const fields = {
  en: { turnover: "your yearly food sales", premises: "the number of premises", years: "the number of years" },
  mr: { turnover: "खाद्यपदार्थांची वार्षिक विक्री", premises: "जागांची संख्या", years: "वर्षांची संख्या" },
};

export function checkFssai(v: FssaiValues, lang: ToolLang = "en"): Errors<FssaiValues> {
  const mr = lang === "mr";
  const w = fields[lang];
  const errors: Errors<FssaiValues> = onlyErrors({
    turnover: numberError(v.turnover, w.turnover, { min: 0, max: 100_000_000_000, money: true }, lang),
    premises: numberError(v.premises, w.premises, { min: 1, max: 500, integer: true }, lang),
    years: numberError(v.years, w.years, { min: 1, max: 10, integer: true }, lang),
  });
  const { rule } = businesses[v.business];
  const label = businessLabel(v.business, lang);
  if (!errors.turnover && (rule === "petty" || rule === "hawker") && parseNumber(v.turnover) > REGISTRATION_LIMIT)
    errors.turnover = mr ? `“${label}” हा प्रकार ₹1.5 कोटींपर्यंतच्या विक्रीसाठी आहे. जास्त विक्रीसाठी “${labelsMr.restaurant}” निवडा.` : `“${label}” is for sales up to ₹1.5 crore. Choose “Restaurant or café” for higher sales.`;
  if (!errors.premises && v.states === "more" && parseNumber(v.premises) < 2) errors.premises = mr ? "दोन किंवा जास्त राज्यांसाठी किमान 2 जागा लिहा." : "For two or more states, enter at least 2 premises.";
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

const marathi: Record<string, string> = {
  "FSSAI Registration": "FSSAI नोंदणी (Registration)",
  "State Licence": "राज्य परवाना (State Licence)",
  "Central Licence": "केंद्रीय परवाना (Central Licence)",
  "Central Registration (Railways)": "केंद्रीय नोंदणी, रेल्वे (Central Registration)",
  "Layout plan of the unit": "युनिटचा आराखडा (लेआउट प्लॅन)",
  "List of machines and equipment": "मशीन आणि साधनांची यादी",
  "Water test report": "पाणी तपासणीचा रिपोर्ट",
  "Import Export Code (IEC)": "आयात निर्यात कोड (IEC)",
  "A hotel with 5 stars or more needs a Central Licence, whatever its sales are.": "5 स्टार किंवा जास्त असलेल्या हॉटेलला विक्री कितीही असली तरी केंद्रीय परवाना लागतो.",
  "This kind of business needs a Central Licence, whatever its sales are.": "या प्रकारच्या व्यवसायाला विक्री कितीही असली तरी केंद्रीय परवाना लागतो.",
  "A caterer cannot use the basic registration. Sales up to ₹50 crore need a State Licence.": "केटररला साधी नोंदणी चालत नाही. ₹50 कोटींपर्यंतच्या विक्रीला राज्य परवाना लागतो.",
  "A caterer with sales above ₹50 crore needs a Central Licence.": "₹50 कोटींपेक्षा जास्त विक्री असलेल्या केटररला केंद्रीय परवाना लागतो.",
  "Your yearly sales are not more than ₹1.5 crore, so the basic registration is enough.": "तुमची वार्षिक विक्री ₹1.5 कोटींपेक्षा जास्त नाही, म्हणून साधी नोंदणी पुरेशी आहे.",
  "At a railway station, sales above ₹1.5 crore need a Central Licence at the railway fee.": "रेल्वे स्टेशनवर ₹1.5 कोटींपेक्षा जास्त विक्रीला रेल्वेच्या फीसह केंद्रीय परवाना लागतो.",
  "Your yearly sales are more than ₹1.5 crore and not more than ₹50 crore.": "तुमची वार्षिक विक्री ₹1.5 कोटींपेक्षा जास्त आणि ₹50 कोटींपर्यंत आहे.",
  "Above ₹1.5 crore, this kind of business needs a State Licence. The table has no higher level for it.": "₹1.5 कोटींच्या पुढे या प्रकारच्या व्यवसायाला राज्य परवाना लागतो. तक्त्यात त्यासाठी यापेक्षा वरची पातळी नाही.",
  "Your yearly sales are more than ₹50 crore.": "तुमची वार्षिक विक्री ₹50 कोटींपेक्षा जास्त आहे.",
  "Photo of the owner": "मालकाचा फोटो",
  "Identity proof": "ओळखीचा पुरावा",
  "Proof of the address where you make or sell food": "जिथे पदार्थ बनवता किंवा विकता त्या पत्त्याचा पुरावा",
  "Photo and identity proof of the owner, partners or directors": "मालक, भागीदार किंवा संचालकांचा फोटो आणि ओळखीचा पुरावा",
  "Proof of the premises, such as a rent agreement or light bill": "जागेचा पुरावा, जसे भाडेकरार किंवा वीजबिल",
  "Papers of the firm, such as a partnership deed or company certificate": "फर्मची कागदपत्रे, जसे भागीदारी करार किंवा कंपनी प्रमाणपत्र",
  "List of the food categories you will handle": "तुम्ही हाताळणार त्या खाद्य प्रकारांची यादी",
  "Food safety plan or declaration": "अन्न सुरक्षा योजना किंवा घोषणापत्र",
  "About 7 working days": "साधारण 7 कामाचे दिवस",
  "Up to 60 days": "60 दिवसांपर्यंत",
};

export function calculateFssai(v: FssaiValues, lang: ToolLang = "en") {
  const say = (text: string) => (lang === "mr" ? marathi[text] : text);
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
    name: say(railway && kind === "registration" ? "Central Registration (Railways)" : names[kind]),
    fee,
    premises,
    years,
    headOffice,
    yearly,
    total: yearly * years,
    reason: say(reason),
    documents: documents.map(say),
    time: say(kind === "registration" ? "About 7 working days" : "Up to 60 days"),
  };
}
