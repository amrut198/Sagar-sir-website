/* Content: content/pages/masterclass.md. Sagar has not yet agreed to a date, so nothing here says that a session is booked.
   WHEN HE CONFIRMS: fill in `session`. The hero then shows the date, time and place, the wording changes, and search engines may list the page.
   Then also add /masterclass to app/sitemap.ts and app/llms.txt/route.ts.
   Left out until confirmed: a registration form, the reminder messages, a recording, a seat limit and how often it runs. */
import type { Faq } from "@/components/course-page/types";
import type { Video } from "@/components/videos/data";

export type Session = { date: string; time: string; where: string };
export const session: Session | null = null as Session | null;

export type Field = { id: string; label: string; hint: string };
export type Part = { from: number; to: number; k: string; v: string; more: string; example: string; video: Video; fields: Field[] };

export const parts: Part[] = [
  {
    from: 0, to: 15, k: "Think Like the Owner",
    v: "If you took a week off, would your business take a week off too? We look at where your time goes, and which work really needs you.",
    more: "Write the first five things you did today. Now mark the ones that a person on ₹12,000 a month could have done. Every mark is work that you can hand over, and that is where the next free hour of your day will come from.",
    example: "A garage owner found that he spent nine hours a week answering “is my car ready?”",
    video: { id: "EJaYVYnwb7o", title: "First decide who the business owner is", len: "2:03" },
    fields: [
      { id: "mine", label: "A job that only I can do", hint: "Fixing the price for a big order" },
      { id: "theirs", label: "A job somebody else can do from tomorrow", hint: "Answering calls about delivery" },
    ],
  },
  {
    from: 15, to: 35, k: "Test the Idea",
    v: "Will strangers pay for it? You can find out in a few days with a few hundred rupees, before you sign a lease. If you already run a business, use this for your next product.",
    more: "Friends will say that it is a nice idea, because they like you. So we look for ten people who do not know you, and ask for a small advance. A yes with money is an answer. A yes without money is only politeness.",
    example: "A home tiffin in Pune served ten fixed customers for two weeks before renting a kitchen.",
    video: { id: "jfGkZgHQ03Y", title: "How to choose your business niche", len: "1:46" },
    fields: [{ id: "ask", label: "Ten people I can ask this week", hint: "Offices on the second floor of my building" }],
  },
  {
    from: 35, to: 55, k: "Price and Cash",
    v: "Most owners look at the shop next door and copy the price. We do it from the cost, and we count your own hours too. Then we see why a shop can show a profit in the week it borrows for salaries.",
    more: "We take one item and write every cost beside it: material, packing, rent for the day, wastage and your time. Then the margin, and only then the price. Bring a real item from your own shop, and not an example from a book.",
    example: "A tailor counted her four hours for the first time, and saw that the blouse paid her ₹18 an hour.",
    video: { id: "2hAYzz3UcIk", title: "What is cash flow?", len: "2:02" },
    fields: [
      { id: "owed", label: "What customers owe me today", hint: "₹42,000, from seven people" },
      { id: "price", label: "One price that I will work out again", hint: "The birthday cake, one kilo" },
    ],
  },
  {
    from: 55, to: 75, k: "Find Customers",
    v: "How a stranger becomes a buyer, and then comes back. WhatsApp, your Google listing, referrals and follow-up. Also, what to stop if you posted for a month and nothing happened.",
    more: "Nearly everybody wants more enquiries. First we count what happened to the last twenty. Who was called back, on which day, and what did they say? The cheapest customer is usually somebody who has already asked you once.",
    example: "A class with 50 enquiries and 9 admissions did not need more enquiries. Nobody had called the other 41.",
    video: { id: "f-xKEpSIpsw", title: "The Marathi business owner and marketing", len: "1:47" },
    fields: [{ id: "from", label: "My next customers will come from", hint: "People who asked last month and did not buy" }],
  },
  {
    from: 75, to: 90, k: "One Change, and Questions",
    v: "Everybody writes one change for the next seven days. It should be small enough to finish. Then Sagar takes questions.",
    more: "Say it aloud to one person at home before you sleep. They do not have to understand business. They only have to ask you, next Sunday, if you did it.",
    example: "“On Monday I will call seven people about old dues” is a good one. “I will grow my business” is not.",
    video: { id: "rj4yQAEhs3s", title: "No plan, and the business stalls", len: "2:37" },
    fields: [{ id: "seven", label: "In the next seven days I will", hint: "Call all seven people about old dues" }],
  },
];

export const mcFaqs: Faq[] = [
  { q: "When is the masterclass?", a: session ? `${session.date}, ${session.time}, on ${session.where}.` : "The date is not fixed yet. We will announce it first in the free WhatsApp community, so join that if you want to know early.", link: { label: "Join the free community", href: "/growth" } },
  { q: "Is it really free?", a: "Yes. There is no fee to register or to attend, and we will not ask for card details. After the teaching, Sagar will speak about his paid courses for a few minutes, and you can leave before that." },
  { q: "Which language is it in?", a: "Marathi. Some business words stay in English where owners say them that way, such as GST, margin or Udyam." },
  { q: "Can I join from a phone?", a: "Yes, it is planned as an online session. A laptop is more comfortable if you want to write at the same time, and a paper notebook works with both." },
  { q: "Do I need to have a business already?", a: "No. It is planned for people with an idea, for owners, and for people who want to leave a job." },
  { q: "Is this the same as Business 1.0?", a: "No. Business 1.0 is the full course, with 15 modules, worksheets in Marathi and English, an Excel sheet for cash flow and lifetime access for ₹999. The masterclass is one evening on the same way of thinking." },
  { q: "Will there be a recording?", a: "This is not decided yet. It is better to come live, because then you can ask about your own business." },
  { q: "What happens to the answers that I type on this page?", a: "They stay in your browser and are not sent to us. They disappear when you close the page, so copy them if you want to keep them." },
];
