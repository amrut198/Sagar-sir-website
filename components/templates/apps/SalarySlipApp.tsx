"use client";

import TemplateApp from "../TemplateApp";
import { salarySlip } from "../defs/salarySlip";

export default function SalarySlipApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={salarySlip} words={words} />;
}
