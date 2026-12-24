"use client";

import TemplateApp from "../TemplateApp";
import { mudraReport } from "../defs/mudraReport";

export default function MudraReportApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={mudraReport} words={words} />;
}
