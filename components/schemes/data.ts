/* Content: content/pages/schemes.md, corrected where our check on 23 December 2026 found something newer. CMEGP, PMEGP and Mudra figures match the calculators and the Mudra template.
   Changed from the file: Stand-Up India was extended to 31 March 2031 (Cabinet, 11 November 2026); PMFME ended on 30 September 2026 with no extension found; the Startup India
   Seed Fund stopped taking applications on 31 May 2026; Mudra Tarun Plus goes up to ₹20 lakh; the PMEGP portal moved to pmegp.msme.gov.in.
   Weaker sources (private guides, not an official page): Annasaheb Patil amounts, PM Vishwakarma amounts, the PMFME and Seed Fund dates. RECHECK all of this before publishing and every month. */
import type { Faq } from "@/components/course-page/types";

export const CHECKED = "23 December 2026";

export type SchemeId = "cmegp" | "pmegp" | "mudra" | "standup" | "vishwakarma" | "svanidhi" | "mahila" | "annasaheb" | "cgtmse";
export type Scheme = { id: SchemeId; name: string; forWhom: string; amount: string; status: string; note: string; portal: string; tool?: { label: string; href: string } };

export const schemes: Scheme[] = [
  { id: "cmegp", name: "CMEGP", forWhom: "A new unit in Maharashtra, owner 18 or older", amount: "Subsidy of 15% to 35%, at most ₹17.5 lakh", status: "Portal working", note: "Project cost up to ₹1 crore for manufacturing and ₹50 lakh for service.", portal: "maha-cmegp.gov.in", tool: { label: "Work out your CMEGP subsidy", href: "/tools/cmegp-subsidy-calculator" } },
  { id: "pmegp", name: "PMEGP", forWhom: "A new unit anywhere in India", amount: "Subsidy of 15% to 35%, at most ₹17.5 lakh", status: "Form open, money not promised", note: "The old approval ended on 31 March 2026. Ask the district office if any target is left this year.", portal: "pmegp.msme.gov.in", tool: { label: "Work out your PMEGP subsidy", href: "/tools/pmegp-subsidy-calculator" } },
  { id: "mudra", name: "Mudra Loan", forWhom: "New or running small units, through a bank", amount: "Up to ₹10 lakh, or ₹20 lakh after you repay a Tarun loan", status: "Running", note: "It is a loan with no collateral, and there is no subsidy in it.", portal: "www.mudra.org.in", tool: { label: "Make a Mudra project report", href: "/templates/mudra-loan-project-report" } },
  { id: "standup", name: "Stand-Up India", forWhom: "Women, SC and ST owners starting a new unit", amount: "Loan above ₹10 lakh, up to ₹1 crore", status: "Extended to March 2031", note: "The Cabinet approved it again on 11 November 2026. Ask your branch if it has begun under the new period.", portal: "www.standupmitra.in" },
  { id: "vishwakarma", name: "PM Vishwakarma", forWhom: "People who work with their hands in 18 listed trades", amount: "₹1 lakh, then ₹2 lakh, at 5% interest", status: "Running", note: "Tailors, carpenters, potters and blacksmiths are among the trades. Training and a toolkit are part of it.", portal: "pmvishwakarma.gov.in" },
  { id: "svanidhi", name: "PM SVANidhi", forWhom: "Street vendors", amount: "₹15,000, then ₹25,000, then ₹50,000", status: "Until March 2030", note: "Each loan opens the next one, if you repay on time.", portal: "pmsvanidhi.mohua.gov.in" },
  { id: "mahila", name: "Mahila Startup Yojana", forWhom: "DPIIT startups in Maharashtra, at least 51% owned by women", amount: "Support of ₹1 lakh to ₹25 lakh", status: "Opens in rounds", note: "The last rules asked for one year of work and yearly sales between ₹10 lakh and ₹1 crore.", portal: "msins.in" },
  { id: "annasaheb", name: "Annasaheb Patil Mahamandal", forWhom: "Eligible families in Maharashtra", amount: "Interest on a bank loan is paid back", status: "Portal working", note: "Private guides mention a ₹15 lakh loan and up to ₹4.5 lakh of interest. Confirm both on the portal.", portal: "udyog.mahaswayam.gov.in" },
  { id: "cgtmse", name: "CGTMSE", forWhom: "Small units that have nothing to mortgage", amount: "A guarantee for your bank, on loans up to ₹10 crore", status: "Through your bank", note: "You do not apply for it yourself. Ask the bank to give the loan under this cover.", portal: "www.cgtmse.in" },
];

export const byId = (id: SchemeId) => schemes.find((s) => s.id === id)!;

export type Stage = "new" | "running";
export type Size = "10" | "50" | "100" | "more";
export type Tag = "woman" | "scst" | "craft" | "vendor" | "startup";

/** Returns the schemes to look at first, in order, each with the reason. */
export function match(stage: Stage, size: Size, tags: Tag[]): { id: SchemeId; why: string }[] {
  const has = (t: Tag) => tags.includes(t);
  const out: { id: SchemeId; why: string }[] = [];
  if (has("vendor") && size === "10") out.push({ id: "svanidhi", why: "It is made for street vendors, and the first loan is small enough to repay in a year." });
  if (has("craft") && size === "10") out.push({ id: "vishwakarma", why: "If your trade is one of the 18, you get training, a toolkit and a cheap first loan." });
  if (has("startup") && has("woman") && stage === "running") out.push({ id: "mahila", why: "You are recognised by DPIIT, a woman leads the company, and it is already running." });
  if (stage === "new" && size !== "more") {
    out.push({ id: "cmegp", why: size === "100" ? "Only for a manufacturing unit at this size. The subsidy counts the first ₹50 lakh of the cost." : "You are starting a new unit, and the project is inside the limit." });
    if ((has("woman") || has("scst")) && size !== "10") out.push({ id: "standup", why: "It lends above ₹10 lakh to women, SC and ST owners who start something new." });
    out.push({ id: "pmegp", why: "Almost the same subsidy as CMEGP, from the centre. You can use only one of the two." });
  }
  if (size === "10") out.push({ id: "mudra", why: stage === "new" ? "A plain loan, if you do not want to wait for a subsidy." : "It works for a running unit, and the bank does not ask for collateral." });
  else out.push({ id: "cgtmse", why: size === "more" ? "At this size it is a normal bank loan. This cover helps when you have little to mortgage." : "Ask your bank for a loan under this cover, if you have nothing to mortgage." });
  return out.slice(0, 4);
}

export const scFaqs: Faq[] = [
  { q: "Do I need to pay anyone to apply?", a: "Registration on official portals such as Udyam is free. An agent may charge you for typing, and that is a private service. Nobody can sell you an approval." },
  { q: "Which is better, CMEGP or PMEGP?", a: "The subsidy rates are the same, from 15% to 35%. CMEGP belongs to Maharashtra and allows a larger project. PMEGP is waiting for its next approval, so ask your district office about both on the same visit.", link: { label: "Compare the two on your numbers", href: "/tools/cmegp-subsidy-calculator" } },
  { q: "Can I get a loan without collateral?", a: "Mudra loans, and loans that a bank gives under the CGTMSE cover, are designed for this. The bank will still look at your project and your credit history." },
  { q: "Is the subsidy paid into my account?", a: "No, not under CMEGP and PMEGP. The bank keeps it in a deposit for three years. If the unit is running and you have paid on time, it is taken off your loan." },
  { q: "Can I apply to two schemes at once?", a: "Some schemes exclude each other. You cannot take PMEGP if you have already used PMEGP or CMEGP, and the other way round. Read the conditions before you fill the second form." },
  { q: "My business is three years old. Which scheme is for me?", a: "CMEGP and the first PMEGP loan are only for new units. Look at a Mudra loan, or ask your bank for a loan under CGTMSE." },
  { q: "Are there schemes from the SC, OBC and VJNT corporations?", a: "Yes. The Mahatma Phule corporation is at mpbcdc.maharashtra.gov.in, and the OBC corporation is at msobcfdc.in. For the Vasantrao Naik corporation, ask at your district office. Amounts and dates change every year, so we do not print them here." },
  { q: "Who decides if my application is approved?", a: "The office that runs the scheme, and the bank. We explain the process. We do not process applications, and we take no fee for them." },
];

export const sources: { label: string; href: string }[] = [
  { label: "CMEGP: government order of 21 May 2025 (PDF, Marathi)", href: "https://maha-cmegp.gov.in/resources/application-doc/GR2025.pdf" },
  { label: "PMEGP: portal of the Ministry of MSME", href: "https://pmegp.msme.gov.in" },
  { label: "Mudra: release on the ₹20 lakh limit", href: "https://taxguru.in/corporate-law/pmmy-loan-limit-doubles-rs-20-lakh-entrepreneurs.html" },
  { label: "Stand-Up India: Cabinet approval to 2031, IBEF", href: "https://www.ibef.org/news/cabinet-approves-continuation-of-stand-up-india-scheme" },
  { label: "PM SVANidhi: Press Information Bureau", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2206995&reg=3&lang=1" },
  { label: "Mahila Startup Yojana: Jalgaon district", href: "https://jalgaon.gov.in/en/scheme/punyashlok-ahilya-devi-holkar-mahila-startup-yojana/" },
  { label: "PMFME: status in November 2026, Krishi Center", href: "https://krishicenter.com/2026/11/08/pmfme-micro-food-processing-subsidy-guide/" },
  { label: "Startup India Seed Fund: closing date", href: "https://sarkariyojana.com/startup-india-seed-fund-scheme/" },
];
