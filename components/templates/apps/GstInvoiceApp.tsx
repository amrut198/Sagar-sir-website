"use client";

import TemplateApp from "../TemplateApp";
import { gstInvoice } from "../defs/gstInvoice";

export default function GstInvoiceApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={gstInvoice} words={words} />;
}
