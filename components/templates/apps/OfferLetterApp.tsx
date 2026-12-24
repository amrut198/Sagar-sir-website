"use client";

import TemplateApp from "../TemplateApp";
import { offerLetter } from "../defs/offer-letter";

export default function OfferLetterApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={offerLetter} words={words} />;
}
