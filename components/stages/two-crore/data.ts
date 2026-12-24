/* There is no separate content file for this page. The spine is "Stage 4: ₹1 to ₹2 crore" in content/pages/stages.md and "Situation 5" in start-here.md; the detail comes from
   topics-sales.md (what a discount costs), learn-scale-to-2-crore.md, learn-manufacturing-msme.md, learn-family-business-next-gen.md and business-coach-for-msme.md.
   The distributor is the one from stages.md (one client, 30% of sales, 90 days, lowest price). Its yearly figures were worked out for this page and add up:
   ₹45 + 60 + 25 + 20 lakh = ₹1.5 crore of sales and ₹4.95 + 13.2 + 4.5 + 4.4 lakh = ₹27 lakh of gross profit, 18%. Money stuck = sales × days ÷ 365.
   The approval limits are sample figures. Left out: links to template, tool and problem pages, and the mentorship fee. */
import type { Faq } from "@/components/course-page/types";

export const tcFaqs: Faq[] = [
  { q: "Turnover grows every year. Why is there no money?", a: "Usually for three reasons together: discounts have cut the margin, customers pay later than you pay your suppliers, and the team costs more than before. Look at the margin of each customer group first, because it shows all three." },
  { q: "Will I lose a big client if I ask for faster payment?", a: "Some will refuse, and one may leave. Prepare before you ask: know how much profit they really bring, and have other customers ready to take the stock. Most will offer something in between, and that also helps." },
  { q: "Should I take a loan to cover the cash shortage?", a: "Find out first why there is a shortage. If the margin is thin, a loan adds an EMI to the same problem. If the margin is healthy and only the timing is wrong, a bank limit can help while you shorten the credit.", link: { label: "Find the reason for the shortage", href: "/problems" } },
  { q: "How often should I raise prices?", a: "Look at them at least once a year, and whenever a main cost goes up. A small rise every year is easier for customers to accept than a big one after four years." },
  { q: "My team of twelve is always fighting. Is that normal?", a: "It is common at this size. Much of it comes from unclear work: two people think the same job is theirs, or nobody does. Write down who does what and who can decide what, and read it out in the weekly meeting.", link: { label: "How to run that meeting", href: "/topics/team#weekly-meeting" } },
  { q: "Should I open in a second city now?", a: "Only when the first one makes a steady profit and runs without you for a week. Until then a second city doubles your costs and halves your attention." },
  { q: "Is ₹2 crore the limit of what Business 1.0 covers?", a: "Business 1.0 is made for the road from zero to ₹2 crore. After that the bundle and the mentorship go further." },
  { q: "Do I need a full-time accountant?", a: "You need somebody who can give you the margin by customer group and the list of dues by the fifth of every month. That may be a person on your staff or an outside accountant. Your CA’s yearly accounts come too late for this." },
];
