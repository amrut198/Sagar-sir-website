import type { ReactNode } from "react";
import LegalJsonLd from "@/components/legal/LegalJsonLd";
import { legalMetadata } from "@/lib/legal";
import { refund } from "@/lib/legal/refund-policy";

export const metadata = legalMetadata(refund);

export default function RefundPolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalJsonLd doc={refund} />
      {children}
    </>
  );
}
