/* Copy from content/pages/mentorship.md. Left out until confirmed: the fee, the application form link, batch size, session topics,
   mode and language, review-call counts, the failed-shop line and every SAGAR TO CONFIRM / TO VALIDATE item. Applications go to /contact. */
import type { Faq } from "@/components/course-page/types";

export const applyHref = "/contact";

export const mtHero = {
  kickerMr: "एकट्याने निर्णय घेणं थांबवा.",
  kickerEn: "Stop making every decision alone.",
  title: "A Business Mentorship Program:",
  accent: "six months of guided growth",
  sub: "You have outgrown courses. Now you need someone to look at your actual numbers, question your decisions and check every week that things got done. Group sessions with Sagar, one-on-one time for your business, and weekly reviews by his team, in a small batch.",
  glance: [
    { n: "6", unit: "months", label: "Program length" },
    { n: "6", unit: "sessions", label: "4-hour group sessions with Sagar" },
    { n: "Weekly", unit: "", label: "Review calls with his team" },
    { n: "Small", unit: "", label: "Batch size, by application" },
  ],
};

export const mentor = {
  title: "Your Business Mentor in Maharashtra",
  intro:
    "After about ten years at IBM in the USA and the UK, Sagar Babar co-founded Comsense Technologies. Through his courses and programs, 5,000+ learners and entrepreneurs have learned with him.",
  credentials: [
    { laurel: "Global career", title: "10 Years at IBM", org: "USA and UK", detail: "About a decade inside structured, numbers-first businesses." },
    { laurel: "Founder", title: "Comsense Technologies", org: "Co-founder", detail: "Now working with 100+ clients across India, Singapore, Germany, South Africa and the USA." },
    { laurel: "Policy", title: "Head, AI & IT Sector", org: "MEDC", detail: "Maharashtra Economic Development Council." },
    { laurel: "Ecosystem", title: "Charter Member", org: "TiE Pune", detail: "Part of Pune's founder and investor network." },
    { laurel: "Community", title: "Co-convenor", org: "Global Entrepreneurs Forum", detail: "He helps convene this network of entrepreneurs." },
  ],
};

export const ceiling = {
  title: "The Owner Is Usually the Ceiling",
  intro: "Somewhere between a few lakh and a few crore in turnover, most businesses hit the same wall. It isn't the market. It's how the business is run.",
  items: [
    { title: "Every decision passes through you", text: "Pricing, hiring, a customer complaint, a supplier delay. The business slows down whenever you are busy or unwell." },
    { title: "Something is wrong with the numbers", text: "You know it, but not what. Sales went up 30% and the bank balance didn't." },
    { title: "The team does what you say, not what's needed", text: "Because nobody has clear targets or a review rhythm." },
    { title: "Nobody tells you the truth", text: "Family is supportive, staff are careful, friends are polite. You need someone who will say \"this isn't working\" and explain why." },
    { title: "Courses gave knowledge, not follow-through", text: "You watched the videos. Life got busy. Nothing changed." },
  ],
  close: "Mentorship is built for exactly this stage.",
};

export const parts = [
  { n: 1, title: "Six group sessions with Sagar", meta: "4 hours each, once a month", text: "The batch meets for a long working session. One big area at a time, using real problems from people in the batch. You leave each session with decisions to implement, not just notes." },
  { n: 2, title: "One-on-one time for your business", meta: "About 20 minutes per participant", text: "Each session includes time focused only on your business: your numbers, your blockers, your next step." },
  { n: 3, title: "Weekly review calls with his team", meta: "Every week between sessions", text: "What did you commit to? What got done? What's stuck? This is where most of the change actually happens, because someone is following up." },
  { n: 4, title: "A small batch", meta: "By application", text: "The batch size is limited so the one-on-one time is real and the group stays useful." },
];

export const month = [
  { week: "Week 1", kind: "Group session", text: "A long working session with the batch. One area of the business, real examples from participants, and two or three specific commitments each for the month. Your one-on-one time with Sagar happens here." },
  { week: "Week 2", kind: "Review call", text: "The team checks what you committed to. Did the pricing sheet get made? Did the staff meeting happen? If something is stuck, you work out why: time, information, or a decision you are avoiding." },
  { week: "Week 3", kind: "Review call", text: "Progress on the commitments, plus any new problem that has come up. Owners often find this is where the real conversation happens, a week of real business after the session." },
  { week: "Week 4", kind: "Review and prep", text: "A look back at the month's numbers and a list of what you want to bring to the next group session." },
];

/* The Nagpur furniture showroom, three months in. An illustration written for the page. */
export const review = {
  who: "The owner of a small furniture showroom in Nagpur, three months into the program",
  committed: [
    { text: "Stop giving discounts above 10% without checking margin", status: "slipped" as const },
    { text: "Set up a daily sales report with the two salespeople", status: "done" as const },
    { text: "Collect ₹2.5 lakh of overdue payments from builders", status: "partial" as const },
  ],
  onCall: [
    "The sales report is running, and already shows most walk-ins come on Saturday afternoons, when only one salesperson is on the floor.",
    "The discount rule held for two weeks, then slipped on one big order.",
    "Only ₹80,000 of the overdue money has come in.",
  ],
  collected: 80000,
  owed: 250000,
  agreed: [
    "Shift one salesperson's day off from Saturday",
    "Write the discount rule on paper and share it with both staff",
    "Call the two largest builders personally, with a written payment plan to offer",
  ],
  close: "Nothing dramatic. Small, specific steps, checked again a week later. That rhythm is the core of the program.",
};

export const selfCheck = [
  { q: "Do I know my monthly sales and fixed costs, roughly, without checking?", hint: "If not, that is fine, but expect the first month to be spent finding them." },
  { q: "Do I know the one thing I keep postponing?", hint: "Hiring a manager, raising prices, chasing a large overdue payment. Mentorship tends to bring that decision to the surface quickly." },
  { q: "Does everyone who must agree to changes know I'm joining?", hint: "A parent, spouse or partner who controls part of the business should know you are joining and why." },
  { q: "Can I protect one long session a month for six months?", hint: "Look at your festival seasons, peak months and family commitments before applying." },
  { q: "Am I ready to hear that something I believe about my business is wrong?", hint: "That conversation is often where the most useful work starts." },
];

export const fitFor = [
  "You run a business that is already operating and earning, with paying customers",
  "You want to grow, but you are the bottleneck",
  "You are ready to share your real numbers with a mentor",
  "You can give the program a few hours every week for six months",
  "You'll act on decisions between sessions",
];

export const applySteps = [
  { title: "Apply", text: "Tell us your business type, city, turnover range, team size and the main problem you want to work on." },
  { title: "We read it", text: "Each application is read individually. If it isn't the right fit, we'll tell you what to do instead." },
  { title: "Confirm your seat", text: "Your seat is confirmed once the fee is paid." },
  { title: "Prepare", text: "Bring your basic numbers to the first session: twelve months of sales, fixed costs, receivables and payables, and your team list." },
];

export const mostOut = [
  { title: "Bring real numbers", text: "Even if they embarrass you. A mentor can only help with the business you actually have." },
  { title: "Block the dates now", text: "Treat the six sessions like a family wedding: non-negotiable." },
  { title: "Involve one person", text: "A partner, a manager or a family member who will help carry decisions into daily work." },
  { title: "Write down every commitment", text: "And look at the list before each review call." },
  { title: "Expect discomfort", text: "If nothing in the program challenges how you work, it is probably not changing anything." },
];

export const voices = [
  {
    quote: "I run a home food business. Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided clear mentorship and direction for growing my business. Heartfelt thanks!",
    name: "Vanita Kanade",
    business: "Home Food Business",
    avatar: "/images/avatar-vanita.webp",
  },
  {
    quote: "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth, this isn't just teaching, it's real guidance.",
    name: "Rishikesh Mane",
    business: "HR Consultancy",
    avatar: "/images/avatar-rishikesh.webp",
  },
];

export const sagarQuote = "Entrepreneurship is not about speed or scale alone, it is about building businesses that last.";

export const mtFaqs: Faq[] = [
  { q: "How is this business mentorship program different from your courses?", a: "Courses teach the method. Mentorship applies it to your business, with someone checking progress every week. Taking a course first can help." },
  { q: "I'm very busy. Can I manage this?", a: "Plan for one long session a month and one short review call a week, plus the work you commit to. If you can't spare that for six months, wait for a later batch. Joining and not showing up helps nobody." },
  {
    q: "My business is small, around ₹20 to ₹30 lakh a year. Is that too small?",
    a: "Not necessarily. What matters is that the business is running and you're committed to growing it. Mention your numbers in the application and we'll tell you honestly if it's a fit.",
  },
  { q: "What if I miss a session?", a: "Life happens, especially in business. Missing more than one session usually means the timing isn't right, and it may be better to join a later batch." },
  {
    q: "What does success look like at the end of six months?",
    a: "That depends on what you came in with. At the start you set two or three specific goals, for example getting cash collections under 45 days, handing daily operations to a manager, or raising average margin by a few points. Success is measured against your own goals.",
  },
  { q: "Will I get personal time with Sagar, or only with the team?", a: "Both. Every group session includes about 20 minutes of one-on-one time per participant with Sagar, and the weekly reviews are with his team." },
  {
    q: "I'm still choosing a business idea. Should I apply?",
    a: "Not yet. Mentorship is for businesses that are already running. Start with Business Canvas and Business 1.0.",
    link: { label: "See Business 1.0", href: "/courses/business-1.0" },
  },
  { q: "Can the mentor run the business for me?", a: "No. Mentorship guides decisions; you still make and execute them." },
  { q: "Does the program provide funding or loans?", a: "No. This program doesn't provide finance." },
  { q: "Are results guaranteed in a fixed time?", a: "No. Nobody honest can promise that. The work is measured against the goals you set at the start.", link: { label: "Read the learners’ stories", href: "/case-studies" } },
  { q: "What should I keep ready before the first session?", a: "Your sales for the last twelve months, your fixed costs, what customers owe you, what you owe suppliers, and a list of your team with what each person does. Rough figures are fine if you mark them as rough." },
  { q: "Should I involve someone from my business?", a: "Yes, tell at least one person. A partner, a manager or a family member can help turn decisions into daily work between the sessions." },
];
