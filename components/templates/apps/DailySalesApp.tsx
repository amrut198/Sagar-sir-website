"use client";

import TemplateApp from "../TemplateApp";
import { dailySales } from "../defs/daily-sales";

export default function DailySalesApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={dailySales} words={words} />;
}
