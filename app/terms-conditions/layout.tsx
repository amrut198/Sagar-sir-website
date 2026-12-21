import type { ReactNode } from "react";
import LegalJsonLd from "@/components/legal/LegalJsonLd";
import { legalMetadata } from "@/lib/legal";
import { terms } from "@/lib/legal/terms-conditions";

export const metadata = legalMetadata(terms);

export default function TermsConditionsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalJsonLd doc={terms} />
      {children}
    </>
  );
}
