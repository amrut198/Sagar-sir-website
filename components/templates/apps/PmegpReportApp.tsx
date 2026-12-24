"use client";

import TemplateApp from "../TemplateApp";
import { pmegpReport } from "../defs/pmegpReport";

export default function PmegpReportApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={pmegpReport} words={words} />;
}
