/* Copy from content/pages/courses-business-canvas.md. Items marked TO VALIDATE, SAGAR TO ADD or TESTIMONIAL NEEDED are left out,
   and so are the failed-shop line and links to pages the site does not have yet. */
import type { Faq } from "./types";

export const bcEnrolUrl = "https://course.sagarbabar.com/courses/Business-canvas-6920212eaf75d224f511ac13";

export const bcHero = {
  kickerMr: "कागदावर आधी, बाजारात नंतर.",
  kickerEn: "On paper first, in the market later.",
  title: "Business Model Canvas in Marathi:",
  accent: "check your idea on one page before you put money in",
  sub: "Find the weak spots in your plan while they are still cheap to fix. One block at a time, in simple Marathi, you put your customer, your offer, your costs and your income on a single page. Then you know what to change before you spend.",
};

export const bcTeacher = {
  kicker: "Why this tool",
  title: "A Plan Short Enough to Use, Honest Enough to Matter",
  questions: [
    { q: "Who buys?", block: "segments" },
    { q: "Why from you?", block: "value" },
    { q: "How does money come in?", block: "revenue" },
    { q: "What does it cost to stay open?", block: "costs" },
  ],
  note: "The answers are from a home bakery in Nashik, an example written for this page.",
  lead: "The Business Model Canvas puts the questions every owner should answer onto one sheet.",
  anyone: "Startups and large companies use it across the world. A tiffin service in Nashik can use it just as well.",
  module: "It is Module 6 of Business 1.0. This course gives it full attention, for people who want to spend proper time on it before a big decision.",
  bio: "Sagar Babar co-founded Comsense Technologies after a career at IBM. He teaches in Marathi because that is how most business owners in Maharashtra think about their business.",
  stats: [
    { n: "10", label: "years with IBM, USA and UK" },
    { n: "100+", label: "Comsense clients" },
    { n: "5", label: "countries served" },
  ],
};

export const bcProblem = {
  title: "Most Business Plans Are Either Too Long or Missing",
  sides: [
    { label: "Too long", text: "A bank-style project report can run to many pages. Most owners write it only because a loan or a scheme asks for it." },
    { label: "Missing", text: "Many people start with no written plan at all." },
  ],
  need: "Neither helps you think. What you need is short enough to fill in over one evening, and honest enough to show you:",
  shows: [
    "whether you know who your customer actually is",
    "whether your offer is different from the next shop",
    "how money will come in, and how often",
    "what it costs to run the business every month",
    "what you depend on: suppliers, skills, partners, permissions",
  ],
  close: "The canvas does this on one sheet of paper.",
};

/* The nine blocks, with the home bakery's answers. `area` places each block in the standard canvas layout. */
export const blocks = [
  {
    n: 1,
    key: "segments",
    title: "Customer segments",
    asks: "Exactly who you serve.",
    mistake: "Writing \"everyone\" or \"all ages\". A segment you can't picture is a segment you can't reach.",
    bakery: "Working parents in two nearby housing societies; small offices ordering for birthdays",
    area: "seg",
  },
  {
    n: 2,
    key: "value",
    title: "Value proposition",
    asks: "Why that customer should choose you over the alternatives, including doing nothing.",
    mistake: "Listing features (\"good quality, fair price\") that every competitor also claims.",
    bakery: "Eggless cakes made to order, delivered the same evening, no preservatives",
    area: "val",
  },
  {
    n: 3,
    key: "channels",
    title: "Channels",
    asks: "How customers find you, buy from you and receive what they bought.",
    mistake: "Assuming customers will discover you because you opened.",
    bakery: "Society WhatsApp groups, Instagram page, word of mouth",
    area: "cha",
  },
  {
    n: 4,
    key: "relationships",
    title: "Customer relationships",
    asks: "How you keep them coming back: personal service, a WhatsApp group, a subscription, a membership.",
    mistake: "Treating every sale as a one-time event.",
    bakery: "Birthday reminder list; a loyalty discount on the fifth order",
    area: "rel",
  },
  {
    n: 5,
    key: "revenue",
    title: "Revenue streams",
    asks: "How money comes in, how much, and how often.",
    mistake: "Counting revenue on the day of sale when customers actually pay weeks later.",
    bakery: "Custom cakes (most income), cookie boxes, festive hampers in Diwali season",
    area: "rev",
  },
  {
    n: 6,
    key: "resources",
    title: "Key resources",
    asks: "What you must have: space, equipment, skills, licences, cash.",
    mistake: "Forgetting working capital, the money needed to keep running before customers pay.",
    bakery: "Oven, kitchen space, FSSAI registration, baking skill, delivery helper",
    area: "res",
  },
  {
    n: 7,
    key: "activities",
    title: "Key activities",
    asks: "The few things you must do well every day.",
    mistake: "Listing everything. If ten activities are \"key\", none are.",
    bakery: "Baking to order, taking orders on WhatsApp, timely delivery",
    area: "act",
  },
  {
    n: 8,
    key: "partners",
    title: "Key partnerships",
    asks: "Suppliers, distributors and partners you rely on.",
    mistake: "Depending on one supplier with no backup.",
    bakery: "Local supplier for flour and cream; a delivery person paid per trip",
    area: "par",
  },
  {
    n: 9,
    key: "costs",
    title: "Cost structure",
    asks: "Fixed and variable costs to run the business.",
    mistake: "Leaving out the owner's own salary, so the business looks profitable only because the owner works for free.",
    bakery: "Ingredients, gas and electricity, packaging, delivery, her own time",
    area: "cos",
  },
] as const;

export const bakeryReading =
  "Almost all orders come through two society WhatsApp groups. If either group stops allowing business posts, the bakery loses most of its channel overnight. The fix is to build a direct customer list and an Instagram presence before that happens. Her own time is also the biggest cost, so pricing must include it.";

export const checks = [
  { title: "Money check", text: "Does revenue, after realistic collection delays, cover all costs including the owner's salary?" },
  { title: "Reach check", text: "Do your channels actually reach the customer segment you named?" },
  { title: "Dependency check", text: "Which single block, if it changed tomorrow, would hurt you most? That is your first risk to reduce." },
];

export const threeBusinesses = [
  {
    name: "Kirana shop",
    place: "A residential lane in Kolhapur",
    value: "Open early and late, home delivery within the lane in 20 minutes, monthly credit for known families.",
    channels: "Walk-in, phone calls, a WhatsApp list of regular households.",
    reveals: "Credit is part of the offer, so cash flow needs extra care. The owner must decide how much credit the shop can carry.",
  },
  {
    name: "Digital marketing agency",
    place: "A small team in Pune",
    value: "Social media and Google Business Profile management for local clinics, with a monthly report in simple Marathi.",
    channels: "Referrals from existing clients, LinkedIn, local business groups.",
    reveals: "The agency depends on referrals, so client relationships matter more than ads.",
  },
  {
    name: "Dairy unit",
    place: "Near Junnar",
    value: "Fresh milk delivered before 7 a.m., paneer made to order for local hotels.",
    channels: "A delivery route, direct contact with hotel owners.",
    reveals: "Hotels pay later than households, so the revenue block needs a payment-terms plan.",
  },
];

export const cheapTests = [
  { block: "Customer segment", test: "Talk to ten people who match it. If you struggle to find ten, the segment may be too small or too vague." },
  { block: "Value proposition", test: "Describe your offer in one line on WhatsApp to twenty contacts and see how many ask a follow-up question." },
  { block: "Channels", test: "Take three pre-orders through the channel you plan to use." },
  { block: "Revenue", test: "Ask for a small advance. People who pay an advance are telling you more than people who only say \"nice idea\"." },
  { block: "Costs", test: "Get written quotes from two suppliers instead of guessing." },
];

export const versus = {
  rows: [
    { k: "Purpose", canvas: "Helps you think and test the idea", report: "Helps a bank or scheme office assess your loan" },
    { k: "Length", canvas: "One page", report: "Several pages with financial tables" },
    { k: "Time", canvas: "One evening", report: "Several days" },
    { k: "When", canvas: "Before you commit money", report: "When applying for a loan or subsidy" },
  ],
  note: "Doing the canvas first makes the project report easier and more honest, including for a scheme such as PMEGP.",
};

export const outcomes = [
  "A filled canvas for your own business or idea, on one page.",
  "A short list of the riskiest guesses in that canvas, in the order you plan to test them.",
  "A clearer answer to \"who exactly is my customer?\" that you can use in every marketing decision after this.",
  "A first version of your costs, including your own salary, ready to turn into a budget or a project report.",
];

export const week = [
  { d: 1, t: "Introduction and customer segments. Write your segment in one paragraph." },
  { d: 2, t: "Value proposition and channels. Ask three possible customers how they would find a business like yours." },
  { d: 3, t: "Relationships and revenue. Write down how each customer will pay, and when." },
  { d: 4, t: "Resources, activities and partners. List what you have and what you must arrange." },
  { d: 5, t: "Costs. Add your own salary." },
  { d: 6, t: "Read the full canvas with the three checks." },
  { d: 7, t: "Change one thing in the plan based on what you found." },
];

export const moments = [
  { title: "Before starting", text: "To test an idea before resigning from a job or taking a loan." },
  { title: "Before a loan or scheme application", text: "To get clear on numbers before writing a project report." },
  { title: "When a business is stuck", text: "To see which block has changed. Often the customer moved and the business didn't." },
  { title: "Before a new product or branch", text: "To check it fits the business you already run." },
];

export const bcQuote = {
  quote:
    "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth, this isn't just teaching, it's real guidance.",
  name: "Rishikesh Mane",
  business: "HR Consultancy",
  avatar: "/images/avatar-rishikesh.webp",
};

export const bcPricing = {
  title: "One Page. One Payment.",
  terms: "One-time payment on course.sagarbabar.com. There is no monthly fee.",
  points: [
    "All nine blocks explained in simple Marathi",
    "A canvas sheet to download and fill in for your own business",
    "Examples from local shops, services and home businesses",
    "How to read the finished page and find its weak spots",
  ],
  larger: [
    { id: "business-1", href: "/courses/business-1.0", when: "Want the full foundation?", text: "Business 1.0 has 15 modules. The canvas is one of them, in a shorter form." },
    { id: "ultimate-bundle", href: "/courses/ultimate-business-bundle", when: "Want all three courses?", text: "The bundle has Business Canvas, Business 1.0 and Sales & Marketing." },
  ],
  before: "Want to know the terms before you pay?",
};

export const bcAfterPay = [
  { title: "Checkout", text: "Checkout happens on course.sagarbabar.com." },
  { title: "Log in", text: "Log in with the details used at checkout.", access: true },
  { title: "Open the course", text: "Open Business Canvas from your active courses and download the canvas sheet from inside it." },
];

export const bcFaqs: Faq[] = [
  { q: "Is the canvas only for startups and tech companies?", a: "No. It works for a tiffin service, a tailoring boutique, a dairy or an agency. The course uses local business examples." },
  {
    q: "There is a free template. Why pay for the course?",
    a: "The free template gives you the boxes. The course teaches what good answers look like in each box and how to read the full page to find problems. Many people fill in a canvas and still miss the gap.",
  },
  {
    q: "I already bought Business 1.0. Do I need this?",
    a: "Business 1.0 covers the canvas as one of its 15 modules. Take this course if you want more time on it, for example before a big decision. It is also part of the Ultimate Business Bundle.",
    link: { label: "See the bundle", href: "/courses#all-courses" },
  },
  {
    q: "Can I make a canvas for a business that is already running?",
    a: "Yes, and it is often more useful there. Owners of running businesses usually find that one block has quietly changed: a new competitor, a customer group that moved online, a supplier who raised prices. The canvas makes that change visible.",
  },
  {
    q: "My partner and I disagree about the business. Will this help?",
    a: "Ask each partner to fill in a canvas separately, then compare. The blocks where your answers differ are exactly the conversations you need to have, before they turn into a dispute.",
  },
  {
    q: "How often should I update my canvas?",
    a: "Look at it once a quarter, and whenever something big changes: a new product, a loan, a new branch, a lost major customer. Keep the old versions. Comparing them shows how the business has actually changed over a year.",
  },
  {
    q: "Do I need a full loan project report right now?",
    a: "The canvas is the step before the project report. It makes the report easier to write, but it does not replace the bank file.",
  },
  {
    q: "Is it in Marathi? Can I write my business plan in Marathi?",
    a: "Yes. Every block of the business model canvas is explained in Marathi, and you can fill in your own canvas in Marathi too.",
  },
  { q: "What about refunds?", a: "See the refund policy.", link: { label: "Read the refund policy", href: "/refund-policy" } },
];
