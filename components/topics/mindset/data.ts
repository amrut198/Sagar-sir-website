/* Copy from content/pages/topics-mindset.md. The Thane savings sum, the thali diary entry, the restaurant week, the coaching class and the family message are examples and are labelled so on the page.
   The three habits are still marked for Sagar to confirm, so the page does not say he recommends them. Left out: links to problem, compare, learn and stage pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

export const miFaqs: Faq[] = [
  { q: "I am scared of failing. Is that normal?", a: "Yes, and it is useful. Fear usually points at a risk you have not dealt with yet, such as your savings or your family’s income. Find it in the table on this page and do the job written next to it." },
  { q: "I failed once. Should I try again?", a: "If you know what went wrong, you are better prepared than most people starting for the first time. Answer the five questions about a setback first. If you cannot say which of your assumptions was wrong, find that out before you put in more money." },
  { q: "What does an entrepreneur mindset mean in daily work?", a: "On a Monday it means checking last week’s sales and cash. Before a big spend it means writing one line on what you expect to happen. In the evening it means asking which of today’s jobs somebody else could have done." },
  { q: "Does business motivation help at all?", a: "A little, for one evening. A habit you repeat every week lasts longer, such as the decision diary or the time log on this page." },
  { q: "How much money should I keep aside before I leave my job?", a: "Six months of essential household expenses is the figure used in the examples here. If you have a large EMI, or you are the only earner at home, talk to your family about keeping more." },
  { q: "How do I find time to learn while running the business?", a: "Use part of the planning hour you protect each week. Business 1.0 is recorded and is about three hours long in total, so one lesson a day is a fair pace.", link: { label: "See Business 1.0", href: "/courses/business-1.0" } },
];
