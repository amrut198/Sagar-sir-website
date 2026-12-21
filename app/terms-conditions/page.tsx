import LegalDocument from "@/components/legal/LegalDocument";
import { terms } from "@/lib/legal/terms-conditions";

export default function TermsConditionsPage() {
  return <LegalDocument doc={terms} />;
}
