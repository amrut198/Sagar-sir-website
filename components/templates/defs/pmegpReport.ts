import { PMEGP_LIMITS, calculatePmegp } from "@/lib/tools/pmegp";
import { dataOf, type Template } from "@/lib/templates/model";
import { buildReport, checkReport, reportFields, reportRows, reportSheets, type Scheme } from "./projectReport";

export const pmegpScheme: Scheme = {
  name: "PMEGP",
  full: "Prime Minister’s Employment Generation Programme",
  finance: (x) => {
    const r = calculatePmegp({ unit: "new", sector: x.sector, area: x.area, category: x.category, region: "plain", cost: String(x.cost), rate: x.rate, years: x.years });
    return { own: r.own, ownPercent: r.ownRate, loan: r.bank, counted: r.eligibleCost, countedLimit: PMEGP_LIMITS.new[x.sector], subsidy: r.subsidy, subsidyPercent: r.subsidyRate };
  },
  warning: "The bank decides on the loan. The subsidy depends on the approval of the scheme and on the funds available in the year.",
  documents: ["Aadhaar and PAN", "Proof of education and training", "Category certificate, if it applies", "Rural area certificate, if the unit is in a village", "Quotations for every machine in section 4", "Proof of the place: ownership paper or rent agreement", "Bank statement for the last six months", "Letters, orders or notes that support the sales figure"],
};

export const pmegpReport: Template = {
  slug: "pmegp-project-report",
  langs: ["en"],
  fields: reportFields({
    name: "Rekha Jadhav", age: "34", phone: "98765 43210", address: "Near the school, Village Ghulewadi, Sangamner, Ahilyanagar", education: "Class 12", category: "special",
    experience: "Worked for four years as a machine operator at a paper bag unit in Sangamner MIDC. Completed a two-week packaging course in 2025.",
    shop: "Rekha Paper Bags", sector: "manufacturing", area: "rural", place: "A 600 sq ft shed in Ghulewadi, on a five-year registered lease from her uncle",
    product: "Brown paper bags in three sizes for medical shops, bakeries and cloth shops. Printing of the shop name in one colour.",
    permits: "Udyam registration and GST registration after the loan is sanctioned. No objection letter from the gram panchayat is attached.",
    customers: "41 medical shops, 18 bakeries and 12 cloth shops in Sangamner and Akole. Each buys between 20 and 60 kg of bags in a month.",
    basis: "Visited all 71 shops in October. 29 gave a written note of what they buy each month, 1,450 kg in total. The notes are attached. The first-year plan needs 2,400 kg, so more shops are needed by the third month.",
    rivals: "Two traders bring bags from Nashik and deliver once in 15 days. They ask for a minimum order of 50 kg. This unit will deliver twice a week, from 10 kg.",
    unit: "kg", units: "4000", price: "95", load1: "60", load2: "70", load3: "80",
    rent: "8000", power: "7000", expenses: "8000", living: "10000", support: "Her husband’s salary of ₹18,000 pays the house costs in the first year.",
    building: "90000", other: "60000", working: "260000", rate: "11", years: "7",
    risk: "Paper prices can rise in the middle of an order, so each price is valid for 15 days only. If the machine stops, a mechanic from Sangamner can come the same day, and one week of finished bags is kept in stock.",
  }),
  rows: reportRows({
    machines: [{ name: "Paper bag making machine, semi-automatic", supplier: "Shree Machines, Pune, quotation 112", qty: "1", price: "520000" }, { name: "Paper cutting machine", supplier: "Shree Machines, Pune, quotation 112", qty: "1", price: "140000" }, { name: "Weighing scale and work tables", supplier: "Om Traders, Sangamner, quotation 47", qty: "1", price: "30000" }],
    materials: [{ name: "Brown paper rolls, 4,000 kg", amount: "232000" }, { name: "Glue, ink and packing string", amount: "14000" }],
    staff: [{ name: "Machine operator", people: "1", pay: "14000" }, { name: "Helper", people: "2", pay: "9500" }],
  }),
  check: (v) => checkReport(dataOf(pmegpReport, v, "en"), pmegpScheme),
  build: (d) => buildReport(d, pmegpScheme),
  excel: (d) => reportSheets(d, pmegpScheme),
};
