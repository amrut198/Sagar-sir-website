import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { AIBusinesses, AICourses, AIFaq, AILimits, AIMistakes, AIPlan } from "@/components/topics/ai/AIMore";
import { AIDraft, AIHero } from "@/components/topics/ai/AITop";
import PrivacyCheck from "@/components/topics/ai/PrivacyCheck";
import RequestWriter from "@/components/topics/ai/RequestWriter";
import { aiFaqs } from "@/components/topics/ai/data";
import { description } from "./meta";

export default function AiTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/ai-for-business" name="AI for Small Business in Marathi" description={description} faqs={aiFaqs} />
      <main>
        <AIHero />
        <div id="request" className="scroll-mt-4"><RequestWriter /></div>
        <AIDraft />
        <PrivacyCheck />
        <AILimits />
        <AIBusinesses />
        <div id="plan" className="scroll-mt-4"><AIPlan /></div>
        <AIMistakes />
        <AICourses />
        <AIFaq />
        <ClosingCta id="ai-cta-title" kicker="Use the hour you save" lead="AI saves the time." title="You grow the business." primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }} secondary={{ label: "Join the free community", href: "/growth" }} />
      </main>
    </SeriesRoot>
  );
}
