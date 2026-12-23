/* Copy from content/pages/topics-finance.md. The tiffin service, masala maker, bakery and packaging unit are examples with round numbers and are labelled so on the page.
   Left out: links to calculators, templates, scheme and problem pages the site does not have yet. The Marathi lines in the content file are not used, because the page is shown in English. */
import type { Faq } from "@/components/course-page/types";

export const fiFaqs: Faq[] = [
  { q: "What is the difference between profit and cash flow?", a: "Profit is what is left on paper after all the costs. Cash flow is the money that actually comes in and goes out. A business with a good profit can still run out of cash when its customers pay late." },
  { q: "I am not good with accounts. Do I need an accountant?", a: "For filing taxes, often yes. For deciding a price, a credit limit or a new hire, you can do every sum on this page yourself with the calculator on your phone." },
  { q: "I have never kept accounts. How do I start?", a: "Keep business money and personal money in separate accounts from today. Write down every sale and every expense on the same day. At the end of the month, fill in the four numbers from this page. That is enough for the first three months." },
  { q: "How much should I pay myself?", a: "Decide a fixed amount that the business can afford every month, and take only that. If you take whatever is left, you will never know if the business is earning or if you are working for free." },
  { q: "Should I take a loan to grow?", a: "Only when you know how the extra money will bring back more than the EMI. Compare the EMI with your monthly profit, and leave the sales figure out of it." },
  { q: "Where can I learn cash flow in Marathi, step by step?", a: "Start with the free video on this page. Business 1.0 has separate Cash Flow and Investment modules, taught in Marathi, with an Excel sheet for your own figures.", link: { label: "See Business 1.0", href: "/courses/business-1.0" } },
  { q: "How often should I look at these numbers?", a: "Look at cash every week, because problems show up there first. Saturday evening after closing works well for many shops. Keep half an hour once a month for the six figures on this page, and compare them with the two months before." },
];
