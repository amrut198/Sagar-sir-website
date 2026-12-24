import type { LegalDoc } from "@/lib/legal/types";
import { legalDocs } from "@/lib/legal";
import SeriesRoot from "@/components/home/SeriesRoot";
import LegalBody from "./LegalBody";
import LegalMarathi from "./LegalMarathi";

const words = { updated: "Last updated:", onThisPage: "On this page", others: "Other policies" };

export default function LegalDocument({ doc }: { doc: LegalDoc }) {
  const others = legalDocs.filter((d) => d.slug !== doc.slug);
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <LegalMarathi slug={doc.slug}>
        <LegalBody doc={doc} others={others} words={words} />
      </LegalMarathi>
    </SeriesRoot>
  );
}
