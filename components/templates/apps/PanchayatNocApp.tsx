"use client";

import TemplateApp from "../TemplateApp";
import { panchayatNoc } from "../defs/panchayat-noc";

export default function PanchayatNocApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={panchayatNoc} words={words} />;
}
