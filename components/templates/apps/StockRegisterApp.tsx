"use client";

import TemplateApp from "../TemplateApp";
import { stockRegister } from "../defs/stock-register";

export default function StockRegisterApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={stockRegister} words={words} />;
}
