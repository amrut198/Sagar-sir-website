/* Copy from content/pages/about.md, in Sagar's own voice. The draft asks him to confirm every line before publishing.
   Left out until he adds them: family and first-business memories, why he left IBM, early Comsense years, IBM dates and the Clara Global School title.
   There are no photos from Junnar, Pune University or IBM, so those steps use a recent portrait and say nothing about when it was taken. */
import type { Faq } from "@/components/course-page/types";
import type { Video } from "@/components/videos/data";

export const heroFacts = [
  { big: "10 years", text: "at IBM abroad" },
  { big: "2014", text: "co-founded Comsense" },
  { big: "100+", text: "clients so far" },
  { big: "5,000+", text: "learners mentored" },
];

export const steps = [
  { when: "Junnar", title: "Where it began", text: "I grew up in a taluka town in Pune district, where everyone knows whose son you are. Business there runs on relationships. People buy from someone they trust, and they remember who treated them fairly." },
  { when: "2003", title: "Pune University", text: "I studied computer science, first BCS and then MCS, and co-wrote textbooks for its students. You find out very quickly which sentences they understand and which ones you only liked the sound of." },
  { when: "IBM", title: "About ten years, in the USA and the UK", text: "I learned how large systems run and how decisions are made with numbers. IBM also sponsored my Executive MBA at Steinbeis in Germany. What stayed with me was simple: make the work repeatable, whoever is on duty." },
  { when: "2014", title: "We founded Comsense Technologies", text: "A group of us, all from IBM, started our own company. A salary comes on a fixed date. Now somebody had to earn it first, and the hardest months were the ones nobody outside the office saw." },
  { when: "Today", title: "100+ clients in five countries", text: "Clients in India, the USA, Germany, Singapore and South Africa come to us for data, Salesforce, marketing technology and AI. I am President and Chief AI Officer, and 5,000+ people have learned business with me in Marathi." },
];

export const storyVideo: Video = { id: "WpoJoglWfZI", title: "Why he left a job abroad and started his company in India, on the American Bhau Podcast", len: "1:05:58" };

/* Talks and interviews; lengths are YouTube's. */
export const onScreen: { show: string; line: string; img: string; pos: string; video: Video }[] = [
  { show: "TEDxPune", line: "MBA, Meet Kirana", img: "/images/videos/seVMcaoQ5JA.webp", pos: "60% 30%", video: { id: "seVMcaoQ5JA", title: "MBA, Meet Kirana at TEDxPune", len: "12:00" } },
  { show: "Josh Talks", line: "In Marathi", img: "/images/videos/2gl4zdZQOlE.webp", pos: "50% 50%", video: { id: "2gl4zdZQOlE", title: "Sagar Babar on Josh Talks Marathi", len: "22:38" } },
  { show: "American Bhau", line: "Leaving a job abroad", img: "/images/videos/WpoJoglWfZI.webp", pos: "50% 50%", video: storyVideo },
  { show: "Gappa Katta", line: "How AI will change business", img: "/images/videos/vWgd3jql3Lw.webp", pos: "50% 50%", video: { id: "vWgd3jql3Lw", title: "Sagar Babar on Gappa Katta", len: "1:06:27" } },
  { show: "Rajmanch", line: "Ideas and funding", img: "/images/videos/zS28qxtzMWA.webp", pos: "50% 50%", video: { id: "zS28qxtzMWA", title: "Sagar Babar on Rajmanch", len: "1:07:55" } },
];

export const story = [
  { head: "The IBM years", text: ["I saw things that a small business rarely gets to see: how work is written down so that it carries on when someone is on leave, and how a team decides with numbers when people disagree.", "I could work well inside a big system that somebody else had built. Building one from nothing was a different skill, and I wanted to learn it.", "You can borrow both ideas for a shop with three people. Write one routine down so that anybody can do it, and look at one number every week before you decide anything."] },
  { head: "Leaving a good job", text: ["I had what many families hope for: a global company, work in two countries and an MBA the company had paid for. In 2014 a group of us left that path.", "If you have a job and a business idea in your notebook, please do not copy my route blindly. Test the idea with paying customers while your salary is still coming in.", "Ten people who pay you will teach you more than a hundred who say it is a good idea. Resign when the orders are regular, and keep some months of household expenses aside first."] },
  { head: "Building Comsense", text: ["The company taught me how to hire, how to sell to people who have never heard of you, and how to manage cash for months when payments are late.", "So when an owner tells me no money stays in hand, I first ask who owes them, and since when. That is why Business 1.0 has a full module on cash flow.", "You can start with the same question tonight. Write down who owes you money, how much, and the date they promised to pay. Call the oldest one first."] },
  { head: "Why I still teach", text: ["I met owners at events in Pune, Nashik and Kolhapur. Most of them already worked hard enough. They needed someone to show them how to price their work.", "I started with videos on YouTube and Instagram, then the courses, then the mentorship batches. I still run Comsense, and I record the lessons and lead the mentorship sessions myself.", "You do not need a degree or English for any of it. You need your own numbers, one hour a week, and the patience to change one thing at a time."] },
];

export const roles = [
  { org: "Comsense Technologies", role: "Co-founder, President and Chief AI Officer" },
  { org: "MEDC", role: "Head of AI and IT" },
  { org: "TiE Pune", role: "Charter member" },
  { org: "Global Entrepreneurs Forum", role: "Co-convenor" },
  { org: "Conversations That Matter", role: "Host of the Marathi podcast" },
];

/* Photo prints. left, top and width place them on the desktop table. */
export const prints: { name: string; note: string; img: string; pos: string; shape: string; left: string; top: string; width: string; tilt: number; span?: string }[] = [
  { name: "Nutan Incubation Centre", note: "Speaking to young founders", img: "/images/gallery/reci-05.webp", pos: "50% 15%", shape: "1 / 1", left: "46%", top: "28rem", width: "21%", tilt: -3, span: "max-lg:col-span-2" },
  { name: "Himanta Biswa Sarma", note: "Chief Minister of Assam", img: "/images/gallery/people-05.webp", pos: "50% 30%", shape: "4 / 5", left: "76%", top: "1rem", width: "19%", tilt: 5 },
  { name: "Anand Deshpande", note: "Founder, Persistent Systems", img: "/images/gallery/people-10.webp", pos: "50% 35%", shape: "4 / 5", left: "4%", top: "24rem", width: "19%", tilt: -6 },
  { name: "TEDxPune", note: "MBA, Meet Kirana", img: "/images/videos/seVMcaoQ5JA.webp", pos: "55% 25%", shape: "4 / 3", left: "69%", top: "27.5rem", width: "26%", tilt: 4, span: "max-lg:col-span-2" },
  { name: "Deepak Parekh", note: "Banker, HDFC", img: "/images/gallery/people-03.webp", pos: "50% 22%", shape: "4 / 5", left: "56%", top: "3rem", width: "18%", tilt: -4 },
  { name: "Shri Devendra Fadnavis", note: "Chief Minister of Maharashtra", img: "/images/fadnavis-banner.webp", pos: "48% 40%", shape: "3 / 2", left: "15%", top: "0rem", width: "38%", tilt: 2, span: "max-lg:col-span-2 max-lg:order-first" },
  { name: "Marc Benioff", note: "Salesforce, at Dreamforce", img: "/images/gallery/people-04.webp", pos: "50% 35%", shape: "1 / 1", left: "25%", top: "29rem", width: "19%", tilt: 5 },
];

/* A made-up tiffin business in Nashik, before and after each step. */
export const changes = [
  { name: "Mindset", before: "“It is just extra income from the kitchen.”", after: "“It is a business with 25 customers.”", text: "I ask her to treat it as a business with customers, costs and a future. The question she takes home is simple: what would this look like with 100 customers?" },
  { name: "Foundation", before: "“I charge what the others charge.”", after: "“I know what one tiffin costs me.”", text: "We work it out with the gas, the packaging and her own time included. She finds she has been charging too little. She corrects the price, then registers under Udyam and with FSSAI so that offices can order from her." },
  { name: "Execution", before: "“I will do it when I get time.”", after: "“Monday, Wednesday, Saturday.”", text: "On Monday she collects payments, on Wednesday she plans the menu, and on Saturday she sends a message to old customers. It is ordinary work, and it gets done every week." },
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
  { q: "Which of your talks should I watch first?", a: "The TEDxPune talk is twelve minutes long and shows how I think about small business. If you want the whole story, from Junnar to IBM to Comsense, watch the American Bhau interview. It is about an hour, so keep it for a drive or a free evening." },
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
