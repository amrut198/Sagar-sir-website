/* There is no separate content file for this page. The spine is "Stage 1: the idea" in content/pages/stages.md; the detail comes from learn-first-time-founder.md,
   business-ideas.md and business-ideas-side-business-while-job.md. The baker, Priya, Sandeep and the masala unit are made-up examples and are labelled so on the page.
   Left out: links to template, tool, licence, scheme and idea pages the site does not have yet, and the two-minute stage assessment, which is not built. */
import type { Faq } from "@/components/course-page/types";

export const idFaqs: Faq[] = [
  { q: "How do I know my business idea is good?", a: "Somebody you are not related to has paid for it, at a price that covers your costs. Until that happens you have a guess, even if everybody around you likes it. Try to take five to ten advance orders, or sell a small first batch." },
  { q: "How many people should I talk to?", a: "At least twenty who could really be your customers. Leave out family and close friends, because they will say yes to be kind. Ask what they buy now, from whom, what they pay and what irritates them." },
  { q: "Can I test two ideas at the same time?", a: "Yes, in a small way and for a few weeks, to see which one gets a better response. Pick one when the test is over. Running two full businesses at once usually means each gets half your attention." },
  { q: "Should I take a loan for my first business?", a: "Only after you have tested the idea and know your break-even point. A loan for an untested idea turns a small risk into a large one." },
  { q: "Which business can I start with almost no money?", a: "Businesses where you sell your own skill need the least, for example tuition, design, repair work or consulting. You can test them with one customer this week." },
  { q: "Should I leave my job to test the idea?", a: "No. Keep the salary while you test, on evenings and weekends, if your employment terms allow it. Think about leaving only when customers are paying regularly.", link: { label: "How to plan the switch from job to business", href: "/topics/mindset#job" } },
  { q: "My family is against it. What can I do?", a: "Ask what worries them most. It is usually a loan or a lost salary. Tell them the most you are ready to lose, and that you will stop there. Then show them the list of people who are ready to pay." },
  { q: "Do I need to register before I test?", a: "A few trial sales to people you know usually need very little paperwork, but some work, such as selling food, has its own rules from the beginning. Check the official portal for your type of business before you sell to the public.", link: { label: "See which registration comes when", href: "/topics/startup" } },
];
