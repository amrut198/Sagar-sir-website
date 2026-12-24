"use client";

import TemplateApp from "../TemplateApp";
import { quotation } from "../defs/quotation";

export default function QuotationApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={quotation} words={words} />;
}
