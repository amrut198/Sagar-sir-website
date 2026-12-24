"use client";

import TemplateApp from "../TemplateApp";
import { businessCanvas } from "../defs/business-canvas";

export default function BusinessCanvasApp({ words }: { words?: Record<string, string> }) {
  return <TemplateApp template={businessCanvas} words={words} />;
}
