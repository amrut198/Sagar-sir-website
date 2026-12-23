export const CHECKED = "23 December 2026";
export type Stage = "before" | "first" | "weeks" | "grow";
export type Paper = {
  name: string;
  what: string;
  who: string;
  fee: string;
  valid: string;
  portal?: { label: string; href: string };
  /** A page of ours that helps with this paper. */
  help?: { label: string; href: string };
  stage: Stage;
  /** Days after opening, when the law gives a last date. */
  within?: number;
};

export const stages: { id: Stage; title: string; line: string }[] = [
  { id: "before", title: "Before you pay the deposit", line: "These depend on the place. Ask about them while you can still choose another one." },
  { id: "first", title: "Before the first sale", line: "Without these you cannot open properly, take money in the shop’s name or sell your product." },
  { id: "weeks", title: "In the first weeks", line: "The law gives you some days after you open. Put the last dates in your phone today." },
  { id: "grow", title: "When you grow", line: "Not now, but you should know the number at which they begin." },
];

const aaple = { label: "aaplesarkar.mahaonline.gov.in", href: "https://aaplesarkar.mahaonline.gov.in" };
const shram = { label: "shramsuvidha.gov.in", href: "https://shramsuvidha.gov.in" };

/* Checked on 23 December 2026 against the sources listed in components/licences/data.ts. A fee is given only when a source gave one. */
export const papers = {
  place: { name: "Permission to use the place", what: "The room, shop or gala must be allowed for your kind of work.", who: "Everybody who rents or buys a place. In a housing society, ask the society too.", fee: "No fee to ask", valid: "Ask again if you change the work", stage: "before" },
  gramPanchayat: { name: "Gram panchayat NOC", what: "A no-objection certificate for a business in a village.", who: "Most village businesses. Some panchayats accept a self-declaration, so ask yours first.", fee: "Set by the panchayat", valid: "As written on the certificate", help: { label: "Fill in the application", href: "/templates/gram-panchayat-noc-format" }, stage: "before" },
  trade: { name: "Municipal trade licence", what: "Permission from the municipal corporation for certain trades at one address.", who: "Only the trades on the corporation’s list, such as spice making, dyeing or storing timber in Pune. An ordinary shop or office usually needs only the Shop Act.", fee: "Set by each corporation", valid: "Set by each corporation", stage: "before" },
  fire: { name: "Fire safety approval", what: "Approval for the building from the fire department, and a maintenance certificate every January and July.", who: "The law names buildings used for shops, offices, classes, hotels, factories and storage. Ask the fire office what your size of place needs.", fee: "Ask the fire office", valid: "The maintenance certificate is needed twice a year", portal: { label: "mahafireservice.gov.in", href: "https://mahafireservice.gov.in" }, stage: "before" },
  pollution: { name: "Pollution board consent (MPCB)", what: "Consent for work that makes smoke, dust, noise or waste water.", who: "Units that make or process something. Activities are sorted by colour, and White is the simplest.", fee: "Depends on the category", valid: "Up to 5 years for red, 10 for orange and 15 for green", portal: { label: "mpcb.gov.in", href: "https://mpcb.gov.in" }, stage: "before" },
  deed: { name: "Partnership deed", what: "The written agreement between partners: money, profit, work and exit.", who: "Two or more people who start together without forming an LLP or a company.", fee: "Stamp duty. Ask before you buy the paper", valid: "Until the partners change it", help: { label: "Fill in a sample deed", href: "/templates/partnership-deed" }, stage: "first" },
  company: { name: "LLP or company registration", what: "Creates a separate legal person, so that your own house is better protected from business debts.", who: "Two or more owners who want limited liability, or who expect investors.", fee: "LLP from ₹500. For a company, no ministry fee up to ₹15 lakh of capital. Stamp duty, name and signatures are extra", valid: "Until it is closed. Yearly filings are compulsory", portal: { label: "mca.gov.in", href: "https://www.mca.gov.in" }, stage: "first" },
  pan: { name: "PAN for the business", what: "The tax number of a firm, an LLP or a company.", who: "Not needed for a single owner, who uses their own PAN.", fee: "About ₹107", valid: "Does not expire", portal: { label: "incometax.gov.in", href: "https://www.incometax.gov.in" }, stage: "first" },
  fssai: { name: "FSSAI registration or licence", what: "The food safety number that you print on packs and bills.", who: "Everybody who makes, packs, stores or sells food, at home too.", fee: "₹100 a year up to ₹1.5 crore of sales, usually ₹5,000 above that", valid: "No renewal, but the fee is yearly", portal: { label: "foscos.fssai.gov.in", href: "https://foscos.fssai.gov.in" }, help: { label: "Find your level and fee", href: "/tools/fssai-fee-calculator" }, stage: "first" },
  drug: { name: "Drug licence", what: "Permission from the FDA to sell medicines, in Forms 20 and 21.", who: "Medical shops. You need a registered pharmacist, a refrigerator and at least 10 square metres.", fee: "Reported as ₹1,500 to ₹3,000. Confirm it when you apply", valid: "No expiry, but a retention fee every 5 years", portal: aaple, stage: "first" },
  udyam: { name: "Udyam registration", what: "The government’s free registration for small businesses. It is not compulsory, but banks and schemes ask for it.", who: "Any business with up to ₹500 crore of turnover, shops included.", fee: "Free", valid: "No renewal", portal: { label: "udyamregistration.gov.in", href: "https://udyamregistration.gov.in" }, stage: "first" },
  account: { name: "Current account", what: "A bank account in the name of the business.", who: "Everybody. Banks usually ask a single owner for two papers in the shop’s name, such as Udyam and the Shop Act receipt.", fee: "Each bank has its own minimum balance", valid: "While you use it", stage: "first" },
  shopAct: { name: "Shop Act (Gumasta)", what: "Tells the labour department that your shop or office exists.", who: "With fewer than 20 workers you send an online intimation and get a receipt. With 20 or more you need a registration certificate.", fee: "Reported as free or very small for an intimation", valid: "The receipt does not need renewal. A certificate lasts up to 10 years", portal: aaple, stage: "weeks", within: 60 },
  profTax: { name: "Professional tax", what: "A state tax. PTEC is for the business itself, and PTRC is for the tax you cut from salaries.", who: "Most businesses need PTEC. You need PTRC when you pay a man more than ₹7,500 or a woman more than ₹25,000 a month.", fee: "The tax is ₹2,500 a year for most businesses", valid: "Until you cancel it. The tax is yearly", portal: { label: "mahagst.gov.in", href: "https://www.mahagst.gov.in" }, help: { label: "Due dates and late payment", href: "/tools/professional-tax-calculator-maharashtra" }, stage: "weeks", within: 30 },
  metrology: { name: "Packed goods registration", what: "Registration of a maker, packer or importer of packed goods, under the weights and measures law.", who: "You, if you put your own name on a sealed pack. A shop scale has to be checked separately, and an electronic one every 12 months.", fee: "₹500 once", valid: "No renewal, but a yearly update", portal: { label: "legalmetrology.maharashtra.gov.in", href: "https://legalmetrology.maharashtra.gov.in" }, stage: "weeks", within: 90 },
  gst: { name: "GST registration", what: "Lets you collect GST and claim it back on what you buy. Returns begin at once.", who: "Above ₹40 lakh of yearly sales if you sell only goods, and above ₹20 lakh with services. Earlier if you sell goods to other states or online.", fee: "Free", valid: "Until you cancel it", portal: { label: "gst.gov.in", href: "https://www.gst.gov.in" }, stage: "weeks" },
  iec: { name: "Import Export Code (IEC)", what: "The number that customs and banks ask for when goods cross the border.", who: "Anybody who exports or imports goods.", fee: "₹500", valid: "No expiry, but confirm it every year between April and June", portal: { label: "dgft.gov.in", href: "https://www.dgft.gov.in" }, stage: "weeks" },
  esic: { name: "ESIC for staff", what: "Health insurance for your workers.", who: "From 10 workers. For some dangerous work, from the first one.", fee: "Shared by you and the worker every month", valid: "While you employ people", portal: shram, stage: "grow" },
  epf: { name: "Provident fund (EPF)", what: "Retirement savings for your workers.", who: "From 20 workers, in any trade.", fee: "Shared by you and the worker every month", valid: "While you employ people", portal: shram, stage: "grow" },
  trademark: { name: "Trademark", what: "Protects your name and logo in the kind of goods or services you choose.", who: "Anybody who is sure of the name and will spend money on it.", fee: "₹4,500 for each class for a person, a startup or an Udyam business, ₹9,000 for others", valid: "10 years, and you can renew it", portal: { label: "ipindia.gov.in", href: "https://ipindia.gov.in" }, help: { label: "Find a name first", href: "/tools/business-name-generator" }, stage: "grow" },
  dpiit: { name: "Startup recognition (DPIIT)", what: "Opens tax benefits and schemes that are kept for startups.", who: "A company, LLP, registered partnership or cooperative that is up to 10 years old, below ₹200 crore of sales, and builds something new. A single owner cannot apply.", fee: "Check the portal", valid: "Until the age or sales limit is crossed", portal: { label: "startupindia.gov.in", href: "https://www.startupindia.gov.in" }, stage: "grow" },
} satisfies Record<string, Paper>;

export type PaperId = keyof typeof papers;
export const paperOf = (id: PaperId): Paper => papers[id];
