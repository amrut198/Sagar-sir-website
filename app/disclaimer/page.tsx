import LegalDocument from "@/components/legal/LegalDocument";
import { disclaimer } from "@/lib/legal/disclaimer";

export default function DisclaimerPage() {
  return <LegalDocument doc={disclaimer} />;
}
