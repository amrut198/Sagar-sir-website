/* There is no separate content file for this page. The spine is "Stage 3: ₹10 lakh to ₹1 crore" in content/pages/stages.md and "Situation 4" in start-here.md; the detail comes from
   learn-scale-to-2-crore.md, learn-service-business.md and topics-sales.md. The HR consultancy, the caterer and the contractor are made-up examples and are labelled so on the page.
   The consultancy's month-by-month figures and the owner's week were worked out for this page to fit its ₹45 lakh a year.
   Left out: links to template, tool and problem pages, and the missing testimonial of an owner who crossed ₹1 crore. */
import type { Faq } from "@/components/course-page/types";

export const ocFaqs: Faq[] = [
  { q: "My turnover is ₹80 lakh but I still do everything myself. Which stage am I in?", a: "By turnover you are at stage 3. By the way you work, you are still at stage 2. Begin with handing over the first call, because it gives you back the most hours." },
  { q: "Customers want to speak only to me. What can I do?", a: "Introduce your team member on the first call, say clearly what that person will handle, and send updates through them. Stay in the closing conversation and the final review, so the customer still feels your attention." },
  { q: "When should I hire my first person?", a: "When you are turning work away, or spending your day on tasks that somebody earning ₹15,000 to ₹25,000 a month could do. Check your prices first, or the new salary will eat your margin.", link: { label: "How to choose and train that person", href: "/topics/team" } },
  { q: "Should I open a second branch to grow?", a: "Only when the first one runs without you for a week. A second branch copies every problem you have not solved in the first.", link: { label: "Find the real problem first", href: "/problems" } },
  { q: "Should I take a loan to grow faster?", a: "Take it to pay for new work, and only if a six-month forecast shows that the business can repay it. A loan taken to pay salaries or old suppliers only moves the problem to next year." },
  { q: "Should I raise money from an investor now?", a: "For most businesses at this size it is not needed. A bank limit or a term loan is simpler, and recovering old dues is cheaper than both." },
  { q: "Do I need a private limited company?", a: "Not always. Many businesses cross ₹1 crore as a proprietorship or a partnership. Talk to your CA when a customer, a bank or a partner asks for it." },
  { q: "How long will this take?", a: "The first changes show in about three months, if you keep the weekly review. Growing from ₹10 lakh to ₹1 crore takes most businesses a few years. Nobody can promise you a date.", link: { label: "Get the systems in place", href: "/topics/operations" } },
];
