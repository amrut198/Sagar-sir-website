/* Copy from content/pages/courses-which-course.md. TO VALIDATE items are left out, and so are links to pages the site does not have yet
   (mentorship, tools, templates, schemes, the growth community). The profiles are invented examples, as the page says. */
import type { Faq } from "./types";

export type Pick = "business-canvas" | "business-1" | "sales-marketing" | "linkedin-growth" | "ultimate-bundle" | "mentorship";

export const wcHero = {
  kickerMr: "आधी प्रश्न ओळखा, मग कोर्स निवडा.",
  kickerEn: "Name the problem first, then pick the course.",
  title: "Which Business Course to Choose?",
  accent: "Find yours in three questions",
  sub: "The wrong course wastes your money and the few free evenings you have. Answer three questions honestly and you will know where to start, or whether you need a course at all.",
};

/* Mentorship has no page yet, so it is described here instead of linked. */
export const mentorship = {
  title: "Mentorship",
  price: "Apply",
  line: "Six months, a small batch, group sessions with Sagar, one-on-one time and weekly reviews by his team.",
  contact: "contact@sagarbabar.com",
};

type Route = { pick: Pick | null; then?: Pick; why: string };

export const stages: (Route & { key: string; label: string })[] = [
  { key: "A", label: "I have an idea but haven't started.", pick: "business-canvas", then: "business-1", why: "Put the idea on one page and test the weakest parts. If it still looks good, move to Business 1.0 before you spend serious money on rent, stock or equipment." },
  { key: "B", label: "I've started. Turnover is under ₹10 lakh a year.", pick: "business-1", why: "At this stage the basics decide almost everything: who your customer is, what you charge, how cash moves and whether you have any routine at all." },
  { key: "C", label: "Turnover is between ₹10 lakh and ₹2 crore.", pick: null, why: "Your biggest problem decides the course, not your turnover." },
  { key: "D", label: "Turnover is above ₹2 crore, or I manage a team of ten or more.", pick: "mentorship", why: "Recorded courses will probably feel basic. Mentorship works on your own numbers and your own team." },
];

export const problems: (Route & { quote: string; pick: Pick })[] = [
  { quote: "Money is always short, even when sales are good.", pick: "business-1", why: "Its Cash Flow and Investment modules deal with exactly this." },
  { quote: "Enquiries come but don't convert.", pick: "sales-marketing", why: "The sales funnel and follow-up topics show where people drop off." },
  { quote: "Not enough people know about us.", pick: "sales-marketing", why: "The marketing module covers local and online visibility on a small budget." },
  { quote: "Customers always ask for a discount.", pick: "sales-marketing", why: "Objection handling is one of its core topics." },
  { quote: "I do everything myself and can't grow.", pick: "business-1", then: "mentorship", why: "Team Building and Execution modules first; personal guidance if it persists." },
  { quote: "I'm not sure the business model works.", pick: "business-canvas", why: "One page that shows whether the pieces fit." },
  { quote: "My buyers are companies, not walk-in customers.", pick: "linkedin-growth", why: "Positioning, content and lead generation for B2B." },
  { quote: "I have several of these problems at once.", pick: "ultimate-bundle", why: "Three courses taken in a set order." },
];

export const styles = [
  { key: "self", label: "On my own, at my own pace.", text: "Courses suit you. They are recorded, mostly in Marathi, with worksheets. Watch late at night and apply the lesson the next morning." },
  { key: "checked", label: "With someone checking my work.", text: "Mentorship suits you: six months, a small batch, group sessions with Sagar, one-on-one time and weekly reviews by his team." },
  { key: "group", label: "With other business owners around me.", text: "Pick your course, and join the free WhatsApp Growth Community alongside it. It costs nothing and keeps you in touch with new resources and sessions." },
];

export const profiles = [
  { name: "Sneha", meta: "27 · Pune · IT job", story: "Wants to start a home bakery. Has a skill and some savings but no plan.", picks: ["business-canvas", "business-1"] as Pick[], note: "Test demand in her housing society before resigning." },
  { name: "Ganesh", meta: "41 · Baramati · hardware shop, about ₹60 lakh", story: "Sales are steady but money is always tight because contractors pay late.", picks: ["business-1"] as Pick[], note: "Start with Cash Flow. His problem is credit, not customers." },
  { name: "Priya & Amit", meta: "Nashik · small digital agency", story: "Enquiries from Instagram, very few closes, and almost every client negotiates hard.", picks: ["sales-marketing"] as Pick[], note: "Their funnel and their price conversations need work." },
  { name: "Rahul", meta: "34 · Ahilyanagar · packaging supplier", story: "His buyers are purchase managers. No online presence beyond a basic website.", picks: ["linkedin-growth"] as Pick[], note: "Sales & Marketing later if closing is also weak." },
  { name: "Sunita", meta: "Kolhapur · tiffin service, two helpers", story: "Full every day but works fourteen hours; the business stops when she is unwell.", picks: ["business-1"] as Pick[], note: "Team Building and Execution. Mentorship if it continues after a few months." },
  { name: "Vikram", meta: "Satara · second generation, sweet shop", story: "Wants online orders and a second outlet; his father is cautious.", picks: ["business-canvas", "ultimate-bundle"] as Pick[], note: "Father and son fill the canvas separately, then compare." },
  { name: "Anil", meta: "Chakan · engineering unit, 25 workers, ₹4 crore", story: "Managers don't take decisions and growth has stalled.", picks: ["mentorship"] as Pick[], note: "Recorded courses will feel too basic." },
  { name: "Kavita", meta: "Aurangabad · final-year commerce student", story: "Curious about business, no specific idea yet.", picks: ["business-1"] as Pick[], note: "Mainly the first five modules, plus the free Growth Community." },
  { name: "Meena", meta: "Jalgaon · beauty parlour, six years", story: "Loyal clients, but new customers rarely come; younger women go to a newer salon.", picks: ["sales-marketing"] as Pick[], note: "Positioning, Google Business Profile and referrals. Her service is fine; her visibility is not." },
  { name: "Sachin", meta: "Near Sangli · dairy unit with a PMEGP loan", story: "Knows cattle well but has never written a project report.", picks: ["business-canvas", "business-1"] as Pick[], note: "Then Investment and Cash Flow, then the project report with his bank." },
  { name: "Rohit", meta: "Thane · CA", story: "Wants more business clients; his clients are small companies and their owners.", picks: ["linkedin-growth"] as Pick[], note: "His work is B2B and trust-based, which is what the course is built around." },
];

export const budget = [
  { pick: "business-canvas" as Pick, get: "Your business model on one page, and a test of your idea." },
  { pick: "business-1" as Pick, get: "The full set of basics: 15 modules, worksheets and templates." },
  { pick: "linkedin-growth" as Pick, get: "Only if you sell to businesses or professionals." },
  { pick: "sales-marketing" as Pick, get: "Only if customers are clearly your main problem." },
  { pick: "ultimate-bundle" as Pick, get: "Canvas, Business 1.0 and Sales & Marketing together." },
];

export const budgetNote =
  "If the budget is tight, Business 1.0 is the best first purchase for most owners, because it covers a little of everything and shows you where to go deeper. Think of the price against one avoidable mistake: a wrong stock purchase, a month of unpaid credit or one bad hire usually costs far more than any course on this list.";

export const wcMistakes = [
  { title: "Buying for the problem you can see, not the one causing it", text: "Low sales sometimes come from a wrong niche or wrong pricing, which is a Business 1.0 topic, not only a selling problem." },
  { title: "Buying everything at once and finishing nothing", text: "One course applied properly beats three courses watched halfway." },
  { title: "Choosing by what a friend bought", text: "A course that changed a friend's agency may do little for your dairy unit. Your stage and your problem are what matter." },
  { title: "Ignoring who else runs the business with you", text: "If a spouse, parent or partner makes half the decisions, go through the course together, or at least share the worksheets." },
  { title: "Waiting for the \"right time\"", text: "If you run a business, there will never be a quiet month. An hour a day for two weeks is enough to start." },
  { title: "Skipping the basics because they sound simple", text: "Owners with years of experience still find gaps in cash flow and execution. Simple is not the same as easy." },
];

export const limits = [
  { pick: "business-canvas" as Pick, text: "will not write your bank project report. It helps you think clearly before you write one with your CA." },
  { pick: "business-1" as Pick, text: "will not go deep into selling techniques. Its Sales and Marketing modules are introductions." },
  { pick: "sales-marketing" as Pick, text: "will not fix a product people don't want. If customers try you once and never return, look at the product, price or niche first." },
  { pick: "linkedin-growth" as Pick, text: "will not bring walk-in customers to a shop. It is built for selling to businesses and professionals." },
];

export const fiveQuestions = [
  { q: "Has the teacher actually run a business?", a: "Look for real ventures, not only certificates." },
  { q: "Is it in a language you think in?", a: "A course you half understand is a course you will not apply." },
  { q: "Will you do something after each lesson, or just watch?", a: "Worksheets and exercises matter more than the number of videos." },
  { q: "Does it promise a specific income?", a: "If it does, be careful. Honest teachers talk about methods and effort, not guaranteed earnings." },
  { q: "Can you see a sample first?", a: "Watch the teacher's free videos before paying. Sagar's YouTube channel is a fair preview of how he teaches." },
];

export const tips = [
  { title: "Block time in your calendar", text: "Even 45 minutes on four evenings a week." },
  { title: "Keep one notebook", text: "For all worksheets and decisions, so nothing is scattered across loose papers and phone notes." },
  { title: "Apply one thing before the next lesson", text: "Learning that is not used fades within days." },
  { title: "Tell one person what you are doing", text: "A spouse, partner or friend who will ask you about it next week." },
  { title: "Come back after three months", text: "Rewatch the module that matches the problem you face then." },
];

export const mentorSigns = [
  "I have already tried to fix the same problem twice on my own.",
  "My turnover is above ₹2 crore or I manage ten or more people.",
  "I know what to do but keep not doing it, and need someone checking in every week.",
  "The decision in front of me is large: a loan, a new branch, a partner leaving.",
];

export const wcFaqs: Faq[] = [
  { q: "Can I start with the cheapest course and upgrade later?", a: "Yes. Business Canvas at ₹499 is a low-risk start.", link: { label: "See Business Canvas", href: "/courses/business-canvas" } },
  { q: "What if I pick the bundle and only need one course?", a: "The bundle is good value only if you will use at least two of the three courses. If you only need one, buy that one." },
  { q: "Are all courses in Marathi?", a: "Business 1.0, Sales & Marketing and Business Canvas are taught in Marathi." },
  {
    q: "My internet is weak where I live. Can I still take a course?",
    a: "The lessons are short videos, which helps on slower connections. Watching in the early morning or late night, when networks are less busy, often works better. The printed worksheet books are useful if you prefer working on paper.",
  },
  { q: "I'm still confused about which business course to choose.", a: "Write to contact@sagarbabar.com with your business type, city and turnover range, and we'll point you to the right place.", link: { label: "Contact page", href: "/contact" } },
  { q: "Do I need to pay for a course on day one?", a: "No. If you are only exploring, watch the free videos on YouTube and join the free Growth Community. Think about a course when you have been going round in circles with free material for some weeks and still do not know what to do first." },
  { q: "I plan to take a loan. Which course should I do first?", a: "Business 1.0. Its Investment and Cash Flow lessons help you work out how much you really need and how you will repay it. Your CA or the bank will still have to help you with the project report." },
  { q: "How much time do I need every week?", a: "About an hour on most evenings for two weeks is enough for Business 1.0, including the worksheets. If that is not possible this month, choose Business Canvas, which is shorter, and leave the bigger course for a quieter season." },
  { q: "Should my partner take the same course?", a: "If you both take decisions, yes. Watch it together and fill in one set of worksheets, so that you argue about real numbers." },
];
