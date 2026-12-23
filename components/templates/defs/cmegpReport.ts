import { CMEGP, calculateCmegp } from "@/lib/tools/cmegp";
import { dataOf, type Template } from "@/lib/templates/model";
import { buildReport, checkReport, reportFields, reportRows, reportSheets, type Scheme } from "./projectReport";

export const cmegpScheme: Scheme = {
  name: "CMEGP",
  full: "Chief Minister Employment Generation Programme, Maharashtra",
  finance: (x) => {
    const r = calculateCmegp({ unit: x.sector, area: x.area, category: x.category, cost: String(x.cost), working: String(x.working), rate: x.rate, years: x.years, age: "yes", classEight: "yes", isNew: "yes" });
    return { own: r.own, ownPercent: r.ownPercent, loan: r.loan, counted: r.counted, countedLimit: CMEGP[x.sector].counted, subsidy: r.subsidy, subsidyPercent: r.subsidyPercent };
  },
  warning: "The District Industries Centre or the Khadi Board checks the application, and the bank decides on the loan. This report uses the limits in the government resolution of 21 May 2025.",
  documents: ["Photograph, Aadhaar and PAN", "Mark sheet or other proof of education", "Birth certificate or domicile certificate", "Caste or special category certificate, if it applies", "Undertaking in the form given on the portal", "Population certificate, if the unit is in a rural area", "Quotations for every machine in section 4", "Rent agreement or ownership paper of the place"],
};

export const cmegpReport: Template = {
  slug: "cmegp-project-report",
  langs: ["en"],
  fields: reportFields({
    name: "Kiran Shinde", age: "29", phone: "98765 01234", address: "Row house 6, Pathardi Phata, Nashik", education: "ITI or diploma", category: "general",
    experience: "ITI in motor mechanics, 2017. Eight years at a two-wheeler service centre in Nashik, the last three as senior mechanic.",
    shop: "Kiran Auto Care", sector: "service", area: "urban", place: "A 350 sq ft shop on the service road at Pathardi Phata, on a three-year rent agreement",
    product: "Service, repair and washing of two-wheelers. Pick-up and drop within four kilometres.",
    permits: "Shop registration is done. Udyam registration will be done before the loan is released.",
    customers: "People who live in the housing societies within three kilometres, and 14 delivery riders who need a quick service every month.",
    basis: "Counted two-wheelers in the parking of nine societies on two Sundays: 1,120. Two garages nearby service about 11 vehicles a day each. The first-year plan needs 156 vehicles a month, which is 6 on each of 26 days.",
    rivals: "Two small garages without a written bill, and one company service centre that is six kilometres away and gives a date after four days. This garage will return the vehicle the same day, with a bill and the old parts.",
    unit: "vehicles", units: "260", price: "650", load1: "60", load2: "72", load3: "82",
    rent: "14000", power: "3500", expenses: "4500", living: "15000", support: "His wife works as a nurse and earns ₹21,000. The family will manage on that income in the first year.",
    building: "110000", other: "40000", working: "160000", rate: "11", years: "5",
    risk: "The rainy months are slow. Yearly service plans will be sold in April and May. If the helper leaves, a trainee from the ITI can start within a week.",
  }),
  rows: reportRows({
    machines: [{ name: "Hydraulic two-wheeler lift", supplier: "Nashik Garage Tools, quotation 308", qty: "1", price: "145000" }, { name: "Air compressor", supplier: "Nashik Garage Tools, quotation 308", qty: "1", price: "48000" }, { name: "Washing pump with foam unit", supplier: "Nashik Garage Tools, quotation 309", qty: "1", price: "35000" }, { name: "Tool sets and work trolley", supplier: "Godavari Hardware, quotation 21", qty: "2", price: "31000" }],
    materials: [{ name: "Engine oil and spare parts", amount: "62000" }, { name: "Washing and cleaning material", amount: "4000" }],
    staff: [{ name: "Mechanic", people: "1", pay: "15000" }, { name: "Helper", people: "1", pay: "9000" }],
  }),
  check: (v) => checkReport(dataOf(cmegpReport, v, "en"), cmegpScheme, { manufacturing: CMEGP.manufacturing.ceiling, service: CMEGP.service.ceiling }),
  build: (d) => buildReport(d, cmegpScheme),
  excel: (d) => reportSheets(d, cmegpScheme),
};
