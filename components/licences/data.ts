/* Copy from content/pages/licences.md. Fees and limits were checked again on 23 December 2026, because the draft marked them for validation.
   Changed from the draft: the FSSAI limit (₹1.5 crore since 1 April 2026) and the Shop Act rule (20 workers since October 2025).
   Left out: links to separate licence and compare pages, which the site does not have. The examples are made up. */
import type { Faq } from "@/components/course-page/types";
import type { LicenceValues } from "@/lib/licences/checklist";

export const liFaqs: Faq[] = [
  { q: "How much does a business license in Maharashtra cost?", a: "There is no single licence and no single price. Udyam and GST registration are free. Basic FSSAI is ₹100 a year, an import export code is ₹500, and a trademark is ₹4,500 for each class if you are a person or an Udyam business. An agent’s fee is separate, so ask for both amounts in writing." },
  { q: "Do I need GST from the first day?", a: "Not always. The limit is ₹40 lakh of yearly sales if you sell only goods, and ₹20 lakh if you give a service. Selling goods to other states, or online, can bring it earlier. Business clients may also ask for a GST bill. Decide with a CA, because returns begin at once." },
  { q: "Udyam or GST, which one first?", a: "Udyam. It is free, has no monthly work and helps you open a current account. GST is a tax registration with regular returns, so take it when your sales or your customers need it." },
  { q: "Shop Act or trade licence, what is the difference?", a: "The Shop Act tells the labour department that your shop or office exists. A trade licence comes from the municipal corporation, and only for trades on its list, such as food preparation or storing chemicals. Many small shops need only the first one." },
  { q: "I work alone from home. Do I need anything?", a: "If you sell food, you need FSSAI registration even at home. For other work, begin with Udyam. If customers visit you, or you put up a board, ask your housing society and the ward office." },
  { q: "My old certificate says 10 workers. What changed?", a: "Since October 2025 the Shop Act asks for a registration certificate from 20 workers, and not from 10. Below that you send an online intimation. The change came through an ordinance, so confirm the current rule on the portal before you apply." },
  { q: "Can an agent get it done faster?", a: "Sometimes, because they know the forms. They cannot change the rules or promise an approval. Keep every login in your own name, with your own phone number." },
  { q: "Is this legal advice?", a: "No. It helps you prepare and ask better questions. For your own case, talk to the office that gives the licence, a CA or a lawyer." },
];

export type Structure = { name: string; note?: string; cells: string[] };
export const structureRows = ["Owners", "If the business cannot pay", "To begin", "Every year", "Good for"];
export const structures: Structure[] = [
  { name: "Proprietorship", note: "Most small shops", cells: ["1", "Your own money is at risk too", "No separate registration", "Income tax return", "A shop, a service or work from home"] },
  { name: "Partnership", cells: ["2 or more", "Every partner’s own money is at risk", "A deed on stamp paper", "Income tax return of the firm", "Two people who trust each other and start small"] },
  { name: "LLP", cells: ["2 or more", "Usually only what you put in", "From ₹500, with name, stamp duty and signatures extra", "Two filings, and an audit above ₹40 lakh of sales", "Professionals and agencies"] },
  { name: "Private limited", cells: ["2 or more", "Usually only what you put in", "No ministry fee up to ₹15 lakh of capital, other costs extra", "Audit, yearly meeting and filings, always", "Businesses that look for investors"] },
];

export const cases: { who: string; place: string; title: string; before: string; after: string; story: string; lesson: string; values: LicenceValues }[] = [
  { who: "Tiffin service", place: "Nashik", title: "A rented kitchen with a small board outside", before: "One owner", after: "Papers in one week", story: "Her first papers are Udyam and a current account. She sells cooked food, so FSSAI is the one the business depends on. Her sales will be far below ₹1.5 crore, and the basic registration costs ₹100 a year. The kitchen is a separate place, so she sends the Shop Act intimation and asks the ward office if her trade needs a licence.", lesson: "GST can wait until her sales grow, or until an office that orders lunch asks for a GST bill.", values: { trade: "tiffin", area: "city", place: "shop", owners: "one", sells: "near", packs: "no", workers: "1", sales: "900000", opens: "" } },
  { who: "Marketing agency", place: "Pune", title: "Two friends, one small office", before: "Only a handshake", after: "A signed deed", story: "They decide how they own the business before anything else. They choose a partnership, sign a deed and take a PAN for the firm. Then come the bank account, Udyam and the Shop Act intimation for the office. Their clients are companies that want a GST bill, so they register for GST in the first months, although their sales are still low.", lesson: "When they hire somebody, they look at professional tax for salaries in the same month.", values: { trade: "agency", area: "city", place: "shop", owners: "partners", sells: "states", packs: "no", workers: "2", sales: "1500000", opens: "" } },
  { who: "Flour mill", place: "A village near Satara", title: "A mill next to the primary school", before: "A shed and a motor", after: "The village agrees", story: "He begins with the gram panchayat, because the place is in the village and the motor makes noise. He asks the pollution board’s office about his size, and checks the electricity connection. Udyam and the bank account come next.", lesson: "If he later sells flour in packs with his own name, he also needs the packed goods registration within 90 days.", values: { trade: "masala", area: "village", place: "shop", owners: "one", sells: "near", packs: "no", workers: "1", sales: "1200000", opens: "" } },
];

export const mistakes: [string, string][] = [
  ["Two spellings of one name", "“Shree Ganesh Foods” on FSSAI and “Shri Ganesh Food Products” at the bank will cost you weeks. Choose one spelling and copy it from the first certificate."],
  ["Food without FSSAI", "A small home kitchen needs the basic registration too. A marketplace or a hotel will ask for the number before it buys from you."],
  ["GST in a hurry", "Returns begin at once, even in a month with no sales. Late ones cost money. Have a plan for who will file them."],
  ["The login stays with the agent", "Three years later the agent’s phone is off, and you cannot change your own address. Use your own number and email."],
  ["No copies", "Keep every certificate, application and receipt as a PDF in one folder. Banks and schemes will ask again and again."],
];

export const sources: { label: string; href: string }[] = [
  { label: "Maharashtra Shops Act and Ordinance VIII of 2025 (20 workers)", href: "https://bombayhighcourt.gov.in/bhc/libweb/legislation/ordins/2025/2025.08.pdf" },
  { label: "FSSAI: kinds of business and fees, 1 April 2026", href: "https://foscos.fssai.gov.in/assets/docs/Revised_2ndApril2026KindofBusinessEligibility.pdf" },
  { label: "Udyam portal: limits and registration", href: "https://udyamregistration.gov.in/" },
  { label: "PIB: EPF and ESIC after the labour codes", href: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=150473" },
  { label: "Maharashtra Profession Tax Act", href: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2026/02/202602161497231504.pdf" },
  { label: "Maharashtra Fire Act, as on July 2025", href: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2025/07/20250714648990773.pdf" },
  { label: "Pollution categories, central board directions 2025", href: "https://jspcb.org.in/wp-content/uploads/2025/11/CPCB-directions-Classification.pdf" },
  { label: "News report: 850 activities in the White category", href: "https://www.oneindia.com/mumbai/850-industries-get-white-category-status-as-mpcb-simplifies-approvals-7959960.html" },
  { label: "GST registration limits (tax website)", href: "https://gstinvoiceind.co.in/guides/gst-registration-threshold-limits/" },
  { label: "TaxGuru: startup recognition limits, February 2026", href: "https://taxguru.in/corporate-law/startup-definition-india-dpiit-expands-eligibility-limits.html" },
  { label: "Trade licence in Pune (tax website)", href: "https://calcguru.in/trade-license-pune/" },
  { label: "Drug licence guidelines (compliance website)", href: "https://teamleaseregtech.com/updates/article/58796/govt-of-maharashtra-issued-the-fda-guidelines-for-online-drug-sale-lic/" },
];
