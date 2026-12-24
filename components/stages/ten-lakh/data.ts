/* There is no separate content file for this page. The spine is "Stage 2: ₹0 to ₹10 lakh" in content/pages/stages.md and "Situation 3" in start-here.md; the detail comes from
   problems-money-management-in-business.md, learn-shop-owners.md and topics-marketing.md. The Satara tailoring unit, the four-week sheet, the blouse sums and the kirana shop are
   made-up examples and are labelled so on the page. Left out: the GST threshold (not confirmed), and links to template, tool and problem pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

export const tlFaqs: Faq[] = [
  { q: "My business is very small. Do I need all this?", a: "The smaller the business, the more one bad month hurts. A shop that sells ₹30,000 a month needs the weekly sheet more than a company with its own accountant." },
  { q: "I have no time on Saturdays. What can I do?", a: "Fifteen to twenty minutes is enough once it becomes a habit. Fill the sheet while the shop is quiet, or ask somebody at home to read out the figures while you write." },
  { q: "Will customers leave if I stop giving credit?", a: "You are putting a limit on it, and most good customers respect a clear rule. Somebody who leaves over a ₹3,000 limit was probably going to pay late, or not at all." },
  { q: "Can I take money from the counter for home?", a: "It is better to pay yourself a fixed salary by bank transfer. Money taken from the counter hides if the business is earning or not." },
  { q: "How much should I keep aside for a bad month?", a: "Begin with one month of rent, wages, EMI and electricity. Build it slowly, even ₹1,000 a week, and aim for two to three months. Do not use it for stock or for festivals." },
  { q: "Do I need GST registration at this stage?", a: "It depends on your turnover and on the type of business, and some cases need it earlier. Ask a CA about yours. If you are registered, keep the GST you collect in a separate line, because it is not your money.", link: { label: "See which licences apply", href: "/licences" } },
  { q: "Should I run paid ads now?", a: "Wait until you know what each sale leaves in your hand. An advertisement for an item that earns almost nothing will only make you busier.", link: { label: "See free ways to bring customers", href: "/topics/marketing" } },
  { q: "When am I ready for the next stage?", a: "When most months look alike, you know your profit without guessing, and you are turning work away because there are not enough hours in your day.", link: { label: "When to hire your first person", href: "/topics/team#when-to-hire" } },
];
