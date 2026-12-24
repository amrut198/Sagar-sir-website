"use client";

import TemplateApp from "../TemplateApp";
import { partnershipDeed } from "../defs/partnership-deed";

export default function PartnershipDeedApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={partnershipDeed} words={words} />;
}
