/* Copy from content/pages/programs.md. Left out until confirmed: the mentorship fee, batch dates, workshop topics and fees, institution pricing,
   and each program's mode and language. */
import type { Faq } from "@/components/course-page/types";

export const hero = {
  kickerMr: "शिकणं एक गोष्ट, करून दाखवणं दुसरी.",
  kickerEn: "Learning is one thing. Doing it is another.",
  title: "Business Coaching Program",
  accent: "for when a course is not enough",
  sub: "You watched the lessons, made a plan, and three weeks later the shop runs exactly as before. These programs add a person who looks at your business and asks whether you did the work.",
};

export type ProgramId = "mentorship" | "community" | "institution" | "workshop";

export const programs: { id: ProgramId; name: string; tab: string; line: string; facts: string[]; asks: string; cta: { label: string; href: string }; photo: string; position: string }[] = [
  {
    id: "mentorship",
    name: "Six-Month Mentorship",
    tab: "Mentorship",
    line: "For owners who have customers and revenue, but have become the bottleneck.",
    facts: ["6 sessions of about 4 hours", "One-on-one with Sagar every time", "A review call every week"],
    asks: "Come to every session, bring honest numbers, and do the agreed work in between.",
    cta: { label: "See the mentorship", href: "/mentorship" },
    photo: "/images/sagar-lounge.webp",
    position: "30% 35%",
  },
  {
    id: "community",
    name: "Growth Community",
    tab: "Community",
    line: "For new founders, students and owners who want useful ideas on WhatsApp, at no cost.",
    facts: ["Free", "On WhatsApp", "Mostly Marathi"],
    asks: "Five minutes when a post interests you. Leave any time.",
    cta: { label: "Join free", href: "/growth" },
    photo: "/images/course-s4.webp",
    position: "68% 30%",
  },
  {
    id: "institution",
    name: "Institution and Team Programs",
    tab: "Colleges & teams",
    line: "For colleges, incubators, associations and companies that want business taught to a group.",
    facts: ["Based on the Sagar Babar course", "For students or staff", "Planned with you"],
    asks: "Tell us who will attend, how many, and what they should be able to do afterwards.",
    cta: { label: "Talk to the team", href: "/contact" },
    photo: "/images/course-s1.webp",
    position: "22% 35%",
  },
  {
    id: "workshop",
    name: "Workshops",
    tab: "Workshops",
    line: "For one stubborn problem you want to work through in the room, and leave with it done.",
    facts: ["One topic at a time", "Exercises in the room", "Announced in the community"],
    asks: "Bring the one problem you keep postponing.",
    cta: { label: "Hear about the next one", href: "/growth" },
    photo: "/images/sagar-office-team.webp",
    position: "30% 25%",
  },
];

export const alone = {
  name: "A course",
  line: "You learn the method and apply it yourself.",
  points: ["Recorded lessons with worksheets", "At your own pace", "₹499 to ₹3,499"],
  best: "Right if you finish what you start.",
  cta: { label: "See the courses", href: "/courses" },
};
export const together = {
  name: "A program",
  line: "Someone looks at your business and checks that it got done.",
  points: ["Live sessions, reviews, other owners", "A fixed rhythm", "Free community, or a batch fee for mentorship"],
  best: "Right if you tend to stop halfway.",
  cta: { label: "Find my program", href: "#self-check" },
};

/* Six things owners say, and the program each one points to. */
export const situations: { id: string; tag: string; says: string; title: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }[] = [
  { id: "mentorship", tag: "Stuck owner", says: "I fixed it. Three months later it came back.", title: "Mentorship", text: "A problem that returns needs someone checking every week. Keep four hours a month free, plus one weekly call.", primary: { label: "See the mentorship", href: "/mentorship" } },
  { id: "start", tag: "Not started", says: "I have an idea, but no business yet.", title: "Free community", text: "Mentorship is for running businesses. Join the community first, and test your idea on one page before you spend.", primary: { label: "Join free", href: "/growth" }, secondary: { label: "Business Canvas, ₹499", href: "/courses/business-canvas" } },
  { id: "course", tag: "First attempt", says: "I know the problem. I haven't tried to fix it.", title: "One course", text: "Don't pay for a program yet. One focused course may be all you need.", primary: { label: "Find the right course", href: "/courses/which-course" } },
  { id: "team", tag: "With staff", says: "I learn things, but my staff don't change.", title: "Team session", text: "Let them learn it with you. Tell us your business, your team size and what they should do differently.", primary: { label: "Write to the team", href: "/contact" } },
  { id: "later", tag: "No time", says: "I need help, but this is my busy season.", title: "Course now, mentor later", text: "Missing sessions helps nobody. Learn at your own pace now, and apply when the rush is over.", primary: { label: "Pick a course", href: "/courses/which-course" }, secondary: { label: "About mentorship", href: "/mentorship" } },
  { id: "institution", tag: "College or company", says: "We want business taught to our group.", title: "Institution program", text: "Tell us how many people, who they are and what they should learn. The rest is planned with you.", primary: { label: "Write to the team", href: "/contact" } },
];

export const ladder = [
  { name: "Community", cost: "Free", text: "Useful posts, new resources and early news. Stay here a full year if it is enough.", stages: ["Thinking of starting", "Under ₹10 lakh"], cta: "Join free", href: "/growth", photo: "/images/sagar-about.webp", position: "50% 20%" },
  { name: "One course", cost: "₹499 to ₹2,999", text: "Pick the course that matches your single biggest problem, and finish it before you buy anything else.", stages: ["Thinking of starting", "Up to ₹1 crore"], cta: "Find my course", href: "/courses/which-course", photo: "/images/course-s4.webp", position: "66% 30%" },
  { name: "The bundle", cost: "₹3,499", text: "Several problems at once? Planning, foundations and selling, taken in order.", stages: ["₹10 lakh to ₹1 crore"], cta: "See the bundle", href: "/courses/ultimate-business-bundle", photo: "/images/course-business-1.webp", position: "50% 25%" },
  { name: "Team session", cost: "On request", text: "When the method has to leave your notebook and reach your staff.", stages: ["Owners with staff", "Companies"], cta: "Write to the team", href: "/contact", photo: "/images/sagar-office-team.webp", position: "34% 25%" },
  { name: "Mentorship", cost: "By application", text: "You have applied the basics and one stuck point is left. Someone looks at your real numbers every week.", stages: ["₹1 crore to ₹2 crore", "Above ₹2 crore"], cta: "See the mentorship", href: "/mentorship", photo: "/images/sagar-lounge.webp", position: "28% 30%" },
];

export const story = [
  { year: "Year 1", glyph: "₹0", title: "Joins the free community", text: "Deepak runs a small printing shop in Kolhapur. Reading a post on pricing, he sees that he has been quoting by guesswork.", spent: "Spent: nothing" },
  { year: "Year 2", glyph: "18L", title: "Finds where the cash goes", text: "Turnover is about ₹18 lakh. He takes Business 1.0, fills in the cash-flow sheet, and sees three large customers paying three months late. He changes his terms.", spent: "Spent: ₹999" },
  { year: "Year 3", glyph: "+", title: "Sells more, sleeps less", text: "Sales & Marketing gives him a daily sales report and a referral offer for wedding planners. Turnover grows, but his two staff wait for him to decide everything.", spent: "Spent: ₹2,999" },
  { year: "Then", glyph: "6", title: "Applies for mentorship", text: "Six months on delegation, a weekly review with his staff, and pricing for bulk orders. He applied only when the business was ready for it.", spent: "By application" },
];

export const owners = [
  { title: "Hear your problem from outside", text: "When another owner describes it, you see it clearly.", glyph: "1" },
  { title: "Borrow from another trade", text: "How a dairy collects payments may help an agency.", glyph: "2" },
  { title: "Promise it out loud", text: "Hard to drop a plan quietly once others have heard it.", glyph: "3" },
  { title: "Know someone to call", text: "A future supplier, a customer, or just a friend in business.", glyph: "4" },
];

export const prepare = [
  { title: "12 months of sales", text: "Month by month, even roughly." },
  { title: "Fixed costs", text: "Rent, salaries, EMIs, electricity." },
  { title: "Who owes whom", text: "What customers owe you, and what you owe suppliers." },
  { title: "Your team list", text: "What each person does on a normal day." },
  { title: "One sentence", text: "The problem you most want solved." },
  { title: "Your old plan", text: "Even if nobody ever followed it." },
];

export const prFaqs: Faq[] = [
  { q: "Do I need a course before Mentorship?", a: "It is not required. Knowing the basics from Business 1.0 helps, because the session time then goes to your own problems instead of general ideas.", link: { label: "See Business 1.0", href: "/courses/business-1.0" } },
  { q: "Workshop or Mentorship: how do I decide?", a: "A workshop suits one blocked topic, such as a pricing sheet or a sales report. Mentorship suits you when the way the whole business runs is the problem, and you know you won't keep going unless someone checks." },
  { q: "What does each program cost?", a: "The Growth Community is free. Courses are ₹499 to ₹3,499. Mentorship costs more because it takes live time from Sagar and weekly calls from the team. Write to us for the current batch fee.", link: { label: "Ask the team", href: "/contact" } },
  { q: "How do I know the fee is worth it?", a: "Think of one avoidable mistake: a month of stock bought on guesswork, or a key customer lost through poor follow-up. Put a rupee figure on it. If the fee is higher than that, don't buy yet." },
  { q: "Do you arrange loans or investors?", a: "No. None of the programs provide finance. For tax and legal matters, please work with your CA or lawyer." },
  { q: "Will you guarantee my turnover?", a: "No, and be careful with anyone who does. The work is measured against the goals you set at the start." },
  { q: "How do I judge any business coach, not only Sagar?", a: "Ask whether they have run a business, how many people are in a batch, what happens between sessions, and the total cost in writing. If they promise a fixed income, walk away.", link: { label: "Read about business coaching", href: "/business-coach" } },
  { q: "What if none of these is right for me yet?", a: "Then do not buy anything. Read the free posts in the community for a few weeks and write down your sales every day in the meantime. When you can say in one sentence what is troubling the business, come back to this page and choosing will take you five minutes." },
  { q: "Can my partner and I learn together?", a: "For the courses, sit together and fill in the worksheets as one business. For the mentorship, write to us before you apply and tell us who will attend." },
  { q: "How do I explain this expense to my family?", a: "Show them the problem in rupees first, and then the fee. Tell them what you will do differently each month, and agree on a date when you will all look at the result together." },
];
