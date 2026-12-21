import LegalDocument from "@/components/legal/LegalDocument";
import { privacy } from "@/lib/legal/privacy-policy";

export default function PrivacyPolicyPage() {
  return <LegalDocument doc={privacy} />;
}
