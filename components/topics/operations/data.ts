/* Copy from content/pages/topics-operations.md. The masala packing steps, tea reorder level, bracket defects, laundry register, weekly sheet and supplier message are samples and are labelled so on the page.
   Left out: links to templates, stage and problem pages the site does not have yet, and the cash limit in the closing checklist, which the content file leaves blank. */
import type { Faq } from "@/components/course-page/types";

export const opFaqs: Faq[] = [
  { q: "What is an SOP?", a: "SOP stands for Standard Operating Procedure. It is a short written list of steps for a task you repeat, such as opening the shop, packing an order or handling a complaint." },
  { q: "Do I need an SOP for a business as small as mine?", a: "If you have explained the same task to more than one helper, yes. One page on the wall costs less than explaining it a third time." },
  { q: "My staff do not follow written rules. What can I do?", a: "Ask the person who does the work to correct the page before you put it up. Keep it to one page, in the language they read, and look at it together after a month. Rules written without the staff are usually ignored.", link: { label: "Write the first draft with AI", href: "/topics/ai-for-business" } },
  { q: "Which software should a small business use?", a: "Start with what you already have: WhatsApp, a spreadsheet and a billing app. Add something new only when work done by hand is clearly costing you time, money or mistakes." },
  { q: "How do I decide when to order stock again?", a: "Multiply what you sell in a day by the days the supplier takes, plus a few extra days for delays. When your stock falls to that number, place the order." },
  { q: "When am I ready for a second branch?", a: "When the first one has made a profit for at least a year and can run for a week without calling you. If it cannot, a second branch will only double the calls." },
  { q: "Where can I learn this in Marathi?", a: "Business 1.0 has separate modules on Technology, Execution and Customer Service, taught in simple Marathi.", link: { label: "See Business 1.0", href: "/courses/business-1.0" } },
];
