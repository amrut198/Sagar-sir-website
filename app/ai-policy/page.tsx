import LegalDocument from "@/components/legal/LegalDocument";
import { aiPolicy } from "@/lib/legal/ai-policy";

export default function AiPolicyPage() {
  return <LegalDocument doc={aiPolicy} />;
}
