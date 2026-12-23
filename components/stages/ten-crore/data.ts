/* There is no separate content file for this page. The spine is "Stage 5: ₹2 to ₹10 crore" and "From stage 4 to 5" in content/pages/stages.md; the detail comes from
   business-coach-for-msme.md (the second line: four areas, a rupee limit each), topics-team.md, topics-operations.md, learn-family-business-next-gen.md and mentorship.md.
   The modular-kitchen factory is an example written for this page: ₹4.2 crore a year, 38 people, six working days, so about ₹8 lakh a week and ₹1.35 lakh a day.
   Half the floor idle for two days = one day's work, ₹1.35 lakh. All limits and weekly figures are samples. Left out: links to problem, tool and template pages, and the mentorship fee. */
import type { Faq } from "@/components/course-page/types";

export const tnFaqs: Faq[] = [
  { q: "My managers do not take decisions even when I ask them to. Why?", a: "Usually because an earlier decision was changed or scolded in front of others. Give one written limit, and for three months do not reverse anything inside it. People start deciding when they have seen that it is safe." },
  { q: "What if a manager misuses the authority?", a: "Limits, bills and a weekly review keep the risk small. Ask your accountant to check a few entries every month without announcing which ones. An honest mistake needs a talk. Cheating needs an exit, whatever the person’s seniority." },
  { q: "Should I promote somebody from inside or hire from outside?", a: "Look inside first, because that person already knows your customers and your people. Hire from outside when nobody has done the work before, for example export or a larger accounts department. Either way, begin with one area and a written page." },
  { q: "My best salesperson wants to become the sales manager. Is that a good idea?", a: "Sometimes. Selling and helping others to sell are different jobs. Give them two juniors to guide for three months before you change the title, and see if the juniors improve." },
  { q: "My son or daughter has joined. Should they become a manager directly?", a: "Let them work in two or three areas first and learn why things are done the way they are. After that, give them one area with the same written page as any other manager. Staff should not get two different instructions from one family." },
  { q: "How long before I can take a week off?", a: "Plan for about three months for the first area, and about a year for all four. Test it with two days, then four, then a week. Each time, write down which calls still reached you." },
  { q: "Do I need software for the weekly review?", a: "No. Eight or ten lines on one shared sheet are enough to begin. Buy software when the sheet is filled every week and has become too slow.", link: { label: "See a sample weekly sheet", href: "/topics/operations#dashboard" } },
  { q: "Will a recorded course help me at this stage?", a: "It can help your managers with the basics of sales, pricing and cash. For you, the work is now on people and decisions, and that needs somebody to look at your own case. The mentorship is meant for that." },
];
