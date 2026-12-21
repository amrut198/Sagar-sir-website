import type { ReactNode } from "react";
import LegalJsonLd from "@/components/legal/LegalJsonLd";
import { legalMetadata } from "@/lib/legal";
import { privacy } from "@/lib/legal/privacy-policy";

export const metadata = legalMetadata(privacy);

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LegalJsonLd doc={privacy} />
      {children}
    </>
  );
}
