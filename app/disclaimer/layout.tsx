import type { ReactNode } from "react";
import LegalJsonLd from "@/components/legal/LegalJsonLd";
import { legalMetadata } from "@/lib/legal";
import { disclaimer } from "@/lib/legal/disclaimer";

export const metadata = legalMetadata(disclaimer);

export default function DisclaimerLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalJsonLd doc={disclaimer} />
      {children}
    </>
  );
}
