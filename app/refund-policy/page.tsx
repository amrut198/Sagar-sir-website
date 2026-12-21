import LegalDocument from "@/components/legal/LegalDocument";
import { refund } from "@/lib/legal/refund-policy";

export default function RefundPolicyPage() {
  return <LegalDocument doc={refund} />;
}
