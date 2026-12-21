import type { ReactNode } from "react";
import LegalJsonLd from "@/components/legal/LegalJsonLd";
import { legalMetadata } from "@/lib/legal";
import { aiPolicy } from "@/lib/legal/ai-policy";

export const metadata = legalMetadata(aiPolicy);

export default function AiPolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalJsonLd doc={aiPolicy} />
      {children}
    </>
  );
}
