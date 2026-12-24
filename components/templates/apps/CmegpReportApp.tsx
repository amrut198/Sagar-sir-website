"use client";

import TemplateApp from "../TemplateApp";
import { cmegpReport } from "../defs/cmegpReport";

export default function CmegpReportApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={cmegpReport} words={words} />;
}
