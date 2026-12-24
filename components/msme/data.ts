/* Copy from content/pages/business-coach-for-msme.md. Left out until confirmed: the month-by-month order of the batches, the mentorship fee,
   the ceiling for one customer's share, payment-protection law, schemes, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";
import { crimson, ember, gold, silver } from "@/components/home/sections/data";

/* Workshop and office photos under the free Unsplash licence. No face is shown, so nobody is taken for a client. */
const photo = (name: string) => `/images/msme/${name}.webp`;

export const hero = {
  img: photo("grinder"),
  line: "Your business grew because of you. Now it is stuck because of you.",
  sub: "Six months of mentorship with Sagar Babar, in Marathi, to hand the work over to systems, people and tighter cash control.",
  jobs: [
    { job: "Purchase", away: "Needs your sign" },
    { job: "Dispatch", away: "On hold" },
    { job: "Payments", away: "Not followed up" },
    { job: "Quality", away: "Nobody checked" },
    { job: "Customer calls", away: "Asking for you" },
  ],
};

export const signs = [
  { text: "Every purchase needs my signature", img: photo("bills"), pos: "50% 60%", span: "lg:col-span-5" },
  { text: "Customers call me directly", img: photo("dark-desk"), pos: "40% 50%", span: "lg:col-span-3" },
  { text: "Quality drops when I travel", img: photo("lathe"), pos: "65% 50%", span: "lg:col-span-4" },
  { text: "Month-end profit is a surprise", img: photo("calculator"), pos: "60% 50%", span: "lg:col-span-4" },
  { text: "One or two customers are most of my sales", img: photo("racks"), pos: "60% 50%", span: "lg:col-span-5" },
  { text: "No full week off in years", img: photo("night-chair"), pos: "52% 60%", span: "lg:col-span-3" },
];

/* The receivables example from the content: made-up round figures in lakh, not a client's. */
export const duesPhoto = photo("warehouse");
export const dues = [
  { age: "0 to 30 days", v: 18, act: "Keep it on the list", text: "New bills. Put them in the same table every month, so nothing gets lost.", palette: silver },
  { age: "31 to 60", v: 12, act: "Keep watching", text: "Check it against the credit you agreed. A total alone would never show you this.", palette: gold },
  { age: "61 to 90", v: 7, act: "Follow up firmly", text: "Do it now, before it slips any further.", palette: ember },
  { age: "Over 90", v: 5, act: "Call them this week", text: "This is the part that needs a call from you. The rest can go to your accounts person.", palette: crimson },
];

/* A small fabrication unit: ₹1.5 crore a year, ₹90 lakh of it from one buyer. An example, not a client. */
export const buyer = {
  big: photo("workshop"),
  small: photo("sparks"),
  protect: ["Track the big customer's share every quarter", "Show that delivery record to buyers in other sectors", "Give new customers to one person, even part-time"],
};

export const desk = {
  img: photo("chair"),
  people: [
    { who: "Accounts", tasks: ["Billing", "Collections", "GST", "Supplier payments"] },
    { who: "Operations", tasks: ["Daily planning", "Quality checks", "Labour", "Dispatch"] },
    { who: "Sales", tasks: ["Quotations", "Order follow-up", "Key customers"] },
    { who: "Purchase", tasks: ["Placing orders", "Stock levels", "Supplier follow-up"] },
  ],
};

export const areas = [
  { title: "Where you stand", text: "Numbers, team and customers, looked at together.", img: photo("figures"), pos: "50% 50%" },
  { title: "Cash flow", text: "Credit terms, stock and collections.", img: photo("stock"), pos: "50% 60%" },
  { title: "Team", text: "Roles, targets, and who owns what.", img: photo("welding"), pos: "52% 50%" },
  { title: "Systems", text: "Written steps for the work you repeat most.", img: photo("press"), pos: "50% 50%" },
  { title: "Sales", text: "New enquiries, key accounts and reports.", img: photo("aisle"), pos: "50% 60%" },
  { title: "Next 12 months", text: "A plan built on your own numbers.", img: photo("reports"), pos: "50% 50%" },
];

export const program = [
  { n: "6", unit: "sessions", text: "Four hours each, once a month, with a small batch of owners." },
  { n: "20", unit: "minutes for you alone", text: "One-on-one in every session, about 20 minutes on your numbers." },
  { n: "1", unit: "call every week", text: "Sagar's team checks what you agreed to do, and what is stuck." },
];

export const msFaqs: Faq[] = [
  { q: "I am too busy for a 6-month program.", a: "It is one 4-hour session a month, plus a short weekly call. Compare that with the hours you spent last month on approvals and payment calls that someone else could have handled. Moving those off your desk is a large part of the program." },
  { q: "My business is manufacturing. Is this only for shops and services?", a: "No. Cash flow, team, systems and sales apply to manufacturing too, and so do costing and dependence on one large buyer.", link: { label: "See the guide for your industry", href: "/sectors" } },
  { q: "Will you look at my actual accounts?", a: "In the one-on-one time, we work on your real numbers. Share what you are comfortable sharing." },
  { q: "We already have a CA and a consultant. Why add a business coach?", a: "A CA keeps your accounts and taxes correct. A consultant usually solves one defined problem. Mentorship looks at cash, team, systems and sales together for six months, and the team checks every week whether the changes you agreed to have been made.", link: { label: "How business coaching works", href: "/business-coach" } },
  { q: "Do I need highly qualified managers?", a: "Not always. They need a clear area, a rupee limit up to which they can decide alone, a monthly review with you, and pay that grows with the business." },
  { q: "What should I check before paying for any mentorship?", a: "Ask whether they work on your numbers, how much one-on-one time you get, who follows up between sessions, whether the total cost is stated clearly, and what you will have at the end. If the answers are vague, keep looking." },
  { q: "Can I learn the basics first?", a: "Yes. The Ultimate Business Bundle at ₹3,499 covers Business 1.0, Sales & Marketing and Business Canvas. Taking it first means the sessions can start at your real problems.", link: { label: "See the bundle", href: "/courses/ultimate-business-bundle" } },
  { q: "Is the program in Marathi?", a: "Yes. It is in Marathi, with the English business words that everybody already uses at work, such as cash flow, GST and dispatch.", link: { label: "Business words explained", href: "/glossary" } },
  { q: "What will change over the six months?", a: "We begin with where the business stands today. After that we work on cash, the team, written systems and sales, and we finish with a plan for the next twelve months. The order can change if one problem is hurting you more than the others." },
  { q: "Which government support should an MSME look at?", a: "Start with Udyam registration, because it is how you are recognised as an MSME. The law also has rules on how soon buyers must pay registered micro and small suppliers, and there are credit guarantee schemes for loans without collateral. The rules change, so ask a CA who works with MSMEs which of these apply to you." },
  { q: "How do I find a second person I can trust with the accounts?", a: "You do not need somebody with a big degree. Look for a person who is careful, writes things down and tells you bad news early. Give them one area first, such as billing, and review it with you once a month before you hand over more." },
  { q: "My largest customer is unhappy that I am looking for others. What do I say?", a: "You can tell them the truth. A supplier who depends on one buyer is a risk for that buyer as well. A stronger company can deliver on time even when one order is delayed or cancelled." },
  { q: "How do I take one full week off without the work stopping?", a: "Try one day first, on a normal working day. Tell your team that you will not take calls, and ask them to write down everything that got stuck. That list shows you which decisions to hand over. Repeat it after a month, and then try three days." },
];
