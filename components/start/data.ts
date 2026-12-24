/* Content: content/pages/start-here.md. The file links to many pages that are not built yet (stage assessment, problems, learn, licences, schemes, glossary, compare);
   those links go to the nearest built page or section, or are left out. Every example is made up and labelled so. */
import type { Faq } from "@/components/course-page/types";

export const situations = [
  { id: "no-idea", short: "No idea yet", quote: "I want to do something of my own, but I don’t know what." },
  { id: "idea", short: "Idea, not started", quote: "I know what I want to do. I’m scared to spend the money." },
  { id: "under-10-lakh", short: "Under ₹10 lakh", quote: "Sales come, but there’s never enough left at the end of the month." },
  { id: "10-lakh-to-1-crore", short: "₹10 lakh to ₹1 crore", quote: "The business is growing, and so are my problems." },
  { id: "above-1-crore", short: "Above ₹1 crore", quote: "I’ve built a good business. Now it can’t grow without me." },
] as const;

export const shFaqs: Faq[] = [
  { q: "Nobody at home has done business before. Will I follow this?", a: "Yes. These pages assume that you are hearing words like margin and working capital for the first time, and explain them with small sums from everyday businesses.", link: { label: "Look up 60 business words", href: "/glossary" } },
  { q: "Is everything in Marathi?", a: "The courses are in Marathi, with worksheets in Marathi and English. The podcast is in Marathi. You can read the pages of this site in English or in Marathi. Choose your language at the top." },
  { q: "How do I start if I have no idea yet?", a: "Begin with the first situation on this page. Shortlist three ideas, do the money check on each one, and talk to ten possible buyers before you spend anything." },
  { q: "Every idea looks risky. Which business should I choose?", a: "Match each idea to your skills, your contacts and the money you can afford to lose. Test first the one that passes the money check and gets real interest from buyers.", link: { label: "See the money side of 24 trades", href: "/sectors" } },
  { q: "My business does not fit any situation exactly. What do I do?", a: "Pick the one closest to your yearly turnover, because turnover decides most of your priorities. If you do all the work yourself, read the situation before it as well." },
  { q: "Do I need to register a company before starting?", a: "For most first businesses, no. A proprietorship with Udyam registration, which is free, is usually enough to begin. Some businesses, such as food, need their own licence.", link: { label: "See which registrations you need", href: "/topics/startup#registrations" } },
  { q: "Which government scheme should I apply for?", a: "That depends on your business type, age, category and location. CMEGP, PMEGP and Mudra are the ones most first-time owners look at. Rules change, so confirm them on the official portal before you apply.", link: { label: "Check your CMEGP subsidy", href: "/tools/cmegp-subsidy-calculator" } },
  { q: "Can I talk to Sagar directly?", a: "The direct route is the 6-month mentorship, which has a small batch and an application form. For general questions, the free WhatsApp community is the place to begin.", link: { label: "Join the free community", href: "/growth" } },
];
