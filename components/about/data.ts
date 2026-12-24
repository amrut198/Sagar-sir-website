/* Copy from content/pages/about.md, in Sagar's own voice. The draft asks him to confirm every line before publishing.
   Left out until he adds them: family and first-business memories, why he left IBM, early Comsense years, IBM dates and the Clara Global School title.
   There are no photos from Junnar, Pune University or IBM, so those steps use a recent portrait and say nothing about when it was taken. */
import type { Faq } from "@/components/course-page/types";

export const heroFacts = [
  { big: "10 years", text: "at IBM, in the USA and the UK" },
  { big: "2014", text: "co-founded Comsense Technologies" },
  { big: "100+", text: "clients, in five countries" },
  { big: "5,000+", text: "learners and entrepreneurs mentored" },
];

export const journey = [
  {
    step: "Junnar and Pune",
    title: "A small town, then computer science",
    text: "I grew up in Junnar, a taluka town in Pune district. I studied BCS and MCS at Pune University, and in 2003 I co-wrote textbooks for its students.",
    lesson: "If a student cannot follow the page, the page needs fixing.",
    img: "/images/course-sales-marketing.webp",
    alt: "Portrait of Sagar Babar outdoors",
    pos: "50% 22%",
  },
  {
    step: "IBM",
    title: "About ten years, in the USA and the UK",
    text: "I learned how large systems run and how decisions are made with numbers. IBM also sponsored my Executive MBA at Steinbeis in Germany.",
    lesson: "Make the work repeatable, whoever is on duty.",
    img: "/images/course-canvas.webp",
    alt: "Sagar Babar at an office desk with a laptop",
    pos: "50% 25%",
  },
  {
    step: "Comsense",
    title: "In 2014, we started our own company",
    text: "A group of us, all from IBM, founded Comsense Technologies. A salary comes on a fixed date. Now somebody had to earn it first.",
    lesson: "An invoice is not money until it is paid.",
    img: "/images/course-linkedin.webp",
    alt: "Sagar Babar at the Comsense office",
    pos: "40% 22%",
  },
  {
    step: "Five countries",
    title: "From Pune to clients abroad",
    text: "100+ clients come to us for data, Salesforce, marketing technology and AI. Today I am President and Chief AI Officer.",
    lesson: "The hardest periods are the ones nobody outside the office sees.",
    img: "/images/gallery/people-04.webp",
    alt: "Sagar Babar with Marc Benioff of Salesforce at Dreamforce",
    pos: "45% 40%",
  },
  {
    step: "Teaching",
    title: "Back to owners like the ones at home",
    text: "I teach through videos, courses, mentorship and talks, in simple Marathi. 5,000+ people have learned with me so far.",
    lesson: "Owners already work hard enough. They need a clear method.",
    img: "/images/gallery/reci-05.webp",
    alt: "Sagar Babar speaking at Nutan Incubation Centre",
    pos: "50% 15%",
  },
];

export const roles = [
  { org: "Comsense Technologies", role: "Co-founder, President and Chief AI Officer" },
  { org: "MEDC", role: "Head of AI and IT" },
  { org: "TiE Pune", role: "Charter member" },
  { org: "Global Entrepreneurs Forum", role: "Co-convenor" },
  { org: "Conversations That Matter", role: "Host of the Marathi podcast" },
];

export const wall = [
  { name: "Shri Devendra Fadnavis", note: "Chief Minister of Maharashtra", img: "/images/fadnavis-banner.webp", pos: "48% 40%", span: "col-span-2 lg:col-span-4" },
  { name: "Anand Deshpande", note: "Founder, Persistent Systems", img: "/images/gallery/people-10.webp", pos: "50% 35%", span: "lg:col-span-2 lg:row-span-2" },
  { name: "Deepak Parekh", note: "Banker, HDFC", img: "/images/gallery/people-03.webp", pos: "50% 22%", span: "lg:col-span-2" },
  { name: "Himanta Biswa Sarma", note: "Chief Minister of Assam", img: "/images/gallery/people-05.webp", pos: "50% 30%", span: "lg:col-span-2" },
  { name: "On stage at MEDC", note: "In conversation", img: "/images/course-s1.webp", pos: "18% 20%", span: "lg:col-span-3" },
  { name: "TEDxPune", note: "MBA, Meet Kirana", img: "/images/videos/seVMcaoQ5JA.webp", pos: "55% 25%", span: "col-span-2 lg:col-span-3" },
];

export const expect = {
  yes: [
    { head: "Use simple language", text: "If a kirana owner in Buldhana cannot follow it, I have not explained it well enough." },
    { head: "Give a straight answer", text: "If your idea has a hole in it, I will tell you before you sign the shop lease." },
    { head: "Respect small businesses", text: "A tailoring shop that has educated two children is a successful business." },
  ],
  no: [
    { head: "Promise an income", text: "A course gives you a method. Your market and your effort do the rest." },
    { head: "Act as a loan agent", text: "I explain how schemes work, so you can apply yourself on official portals." },
    { head: "Sell stock tips or franchises", text: "If someone offers you these with my name or photo, it is not me. Write to contact@sagarbabar.com." },
  ],
};

export const ways = [
  { name: "Business 1.0", line: "Start here. 15 modules in Marathi, with worksheets, for ₹999.", cta: "See the course", href: "/courses/business-1.0", img: "/images/course-bundle.webp", pos: "40% 25%" },
  { name: "Mentorship", line: "For running businesses. Six months, small batches, by application.", cta: "See how it works", href: "/mentorship", img: "/images/sagar-about.webp", pos: "50% 20%" },
  { name: "Growth community", line: "Free on WhatsApp, with short lessons and event news.", cta: "Join free", href: "/growth", img: "/images/gallery/mea-02.webp", pos: "50% 30%" },
];

export const abFaqs: Faq[] = [
  { q: "You worked at IBM. What do you know about a small shop?", a: "You know your trade better than I do. I bring the part that is common to every business: pricing, collections, hiring and selling to strangers. I have dealt with these as a co-founder since 2014." },
  { q: "Isn’t this just another motivational channel?", a: "No. The courses are structured lessons with worksheets, templates and checklists. A motivational talk will not tell you who owes you money. A filled-in cash-flow sheet will." },
  { q: "Do I have to know English?", a: "No. I teach in Marathi. The worksheets in Business 1.0 come in both Marathi and English, and terms like “cash flow” are explained in plain Marathi." },
  { q: "How do I know your teaching will suit me before I pay?", a: "Watch one or two of my free YouTube videos first. If the way I explain things makes sense to you, begin with Business 1.0. If it does not, you have spent nothing.", link: { label: "See the videos by topic", href: "/videos" } },
  { q: "If you are busy with Comsense, who actually teaches?", a: "I record the courses myself and lead the mentorship sessions. My team handles course access, learner questions and the weekly review calls in the mentorship batch.", link: { label: "See how mentorship works", href: "/mentorship" } },
  { q: "Is your content only for Pune?", a: "No. Learners come from across Maharashtra, from Chikhli in Buldhana to Pune, Nashik and Kolhapur. Rents and customers differ. Late payments and hiring trouble look much the same.", link: { label: "Business coaching in Pune", href: "/business-coach/pune" } },
  { q: "Who are you not the right coach for?", a: "I may not suit you if you want quick money, someone to run your business for you, a pitch deck for investors, or advanced tax and legal planning. For tax and legal work you need a CA or a lawyer." },
  { q: "How can I learn with you?", a: "There are three ways. The courses teach you the method, and Business 1.0 at ₹999 is where most people begin. The mentorship is for owners who already run a business and want help for six months, with six sessions and a call from my team every week. If you want to start free, join the WhatsApp community, listen to the podcast or watch the YouTube videos." },
  { q: "Do you help people get government loans or subsidies?", a: "I explain how the schemes work, so that you can apply yourself on the official portals. I do not work as an agent, and I do not take money to process anybody’s application." },
  { q: "Why do you never show how much your learners earn?", a: "Because I have not published any income figures, and I do not want to sell a course with somebody’s earnings. Two people can take the same course and get very different results. Their market, their location and the hours they put in all matter.", link: { label: "Read the learners’ stories", href: "/case-studies" } },
  { q: "Can I meet you at an event?", a: "Yes. The events page has the next confirmed date, and new dates go to the WhatsApp community first. If your college or association wants to host a session, you can send a request from the speaking page." },
  { q: "Someone is using your name to sell something. What should I do?", a: "Please do not pay them. Take a screenshot, note the phone number or the page, and write to contact@sagarbabar.com. My real accounts are linked at the bottom of this website." },
];
