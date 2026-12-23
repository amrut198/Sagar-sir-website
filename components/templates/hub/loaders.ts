import type { Template } from "@/lib/templates/model";

/** Each paper loads only when somebody points at it. */
export const loaders: Record<string, () => Promise<Template>> = {
  "quotation-format": () => import("../defs/quotation").then((m) => m.quotation),
  "gst-invoice-format": () => import("../defs/gstInvoice").then((m) => m.gstInvoice),
  "pmegp-project-report": () => import("../defs/pmegpReport").then((m) => m.pmegpReport),
  "cmegp-project-report": () => import("../defs/cmegpReport").then((m) => m.cmegpReport),
  "mudra-loan-project-report": () => import("../defs/mudraReport").then((m) => m.mudraReport),
  "business-model-canvas": () => import("../defs/business-canvas").then((m) => m.businessCanvas),
  "daily-sales-report": () => import("../defs/daily-sales").then((m) => m.dailySales),
  "stock-register": () => import("../defs/stock-register").then((m) => m.stockRegister),
  "offer-letter-format": () => import("../defs/offer-letter").then((m) => m.offerLetter),
  "salary-slip-format": () => import("../defs/salarySlip").then((m) => m.salarySlip),
  "partnership-deed": () => import("../defs/partnership-deed").then((m) => m.partnershipDeed),
  "gram-panchayat-noc-format": () => import("../defs/panchayat-noc").then((m) => m.panchayatNoc),
};
