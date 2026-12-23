/* Copy from content/pages/courses-ultimate-business-bundle.md. Items marked TO VALIDATE, SAGAR TO CONFIRM or TESTIMONIAL NEEDED are left out,
   and so are the failed-shop line and links to pages the site does not have yet. Pooja's story and the six-week plan are illustrations. */
import type { Faq } from "./types";

export const ubEnrolUrl = "https://course.sagarbabar.com/courses/3-in-One-Ultimate-Business-Bundle-by-Sagar-Babar-692d2ea93765645e117e29a3";

export const ubHero = {
  kickerMr: "एक कोर्स नाही, तीन. एकाच क्रमाने.",
  kickerEn: "Not one course, three. In one order.",
  title: "Start It, Plan It, Sell It:",
  accent: "one business course bundle, three courses, one price",
  sub: "Plan the business on one page, build its foundations, then bring in customers. Business Canvas, Business 1.0 and Sales & Marketing together cost ₹3,499, which is ₹998 less than buying them one by one. All in simple Marathi, for the stretch from idea to ₹2 crore turnover.",
};

/* The bundle's three courses, in the order to take them. */
export const trio = [
  { id: "business-canvas", gap: "There is no clear plan.", gapText: "The owner can't explain the business model on one page.", job: "Puts your customer, offer, channels, revenue and costs on one page, so you know what you are building.", short: "Plan" },
  { id: "business-1", gap: "The basics are missing.", gapText: "Cash flow, team, investment and execution are handled by instinct.", job: "15 modules from idea to mentorship, with worksheets, a canvas template and an Excel cash-flow sheet.", short: "Build" },
  { id: "sales-marketing", gap: "There aren't enough customers.", gapText: "The product is good; the selling is weak.", job: "A sales module and a marketing module covering funnels, objections, follow-up, local and digital marketing.", short: "Sell" },
] as const;

export const ubWhy = {
  title: "Three Gaps That Show Up Together",
  intro:
    "Sagar Babar worked about ten years with IBM abroad and co-founded Comsense Technologies, which now works with 100+ clients in five countries. Through his courses and mentoring, 5,000+ learners and entrepreneurs have worked with his material.",
  close: "Each course in the bundle addresses one gap. Taken in order, they cover the path from starting up to steady growth.",
};

/* What happens when only one gap is fixed: `has` lists the pieces in place, by trio index. */
export const oneFix = [
  { title: "Selling without cash control", text: "A business that learns to sell but not to manage cash sells more and still runs short, because bigger orders need more stock and give more credit.", has: [0, 2] },
  { title: "Planning without selling", text: "A business that plans well on paper but can't sell stays a nice plan in a notebook.", has: [0, 1] },
  { title: "Customers without structure", text: "A business that has customers but no systems becomes dependent on the owner being present every hour it is open.", has: [2] },
];

export const price = {
  separate: 4497,
  bundle: 3499,
  save: 998,
  list: "₹23,999",
  book: "Want everything on paper too? The printed Ultimate Bundle worksheet book is ₹249 for buyers.",
};

export const story = {
  intro: "Pooja wants to open a mobile accessories and repair counter near a college in Satara. A made-up example for this page.",
  steps: [
    {
      course: "business-canvas",
      text: "She fills in the canvas and finds her real customers are students who want same-day screen guards and quick repairs, not people buying expensive phones. She also sees she depends on one wholesaler in Pune for parts.",
      found: ["Value: \"fixed in one hour, student prices\"", "Risk: one parts wholesaler"],
    },
    {
      course: "business-1",
      text: "Investment helps her budget for the counter, tools and two months of stock without over-borrowing. Cash Flow shows bulk buying would lock up rent money, so she buys weekly. Team helps her plan an evening helper.",
      found: ["Buy parts weekly, not in bulk", "A helper for the evening rush"],
    },
    {
      course: "sales-marketing",
      text: "Local research shows students hear about shops through hostel WhatsApp groups. She builds a referral offer for hostel representatives, sets up a Google Business Profile and starts a daily sales report.",
      found: ["Referral offer for hostel reps", "Daily sales report from day one"],
    },
  ],
  close: "Each course answered a different question. Taken in this order, each one made the next easier.",
};

/* The six-week plan. `course` indexes trio; `from` and `to` are week numbers. */
export const sixWeeks = {
  bars: [
    { course: 0, from: 1, to: 1, label: "Business Canvas" },
    { course: 1, from: 2, to: 4, label: "Business 1.0" },
    { course: 2, from: 5, to: 6, label: "Sales & Marketing" },
  ],
  weeks: [
    { w: "Week 1", t: "Fill in the full canvas. Run the money, reach and dependency checks." },
    { w: "Weeks 2–3", t: "Business 1.0, Modules 1 to 9: idea through cash flow. Already running? Begin with Module 9 and set up the cash-flow sheet first." },
    { w: "Week 4", t: "Business 1.0, Modules 10 to 15: technology through mentorship. Set your Monday review routine." },
    { w: "Week 5", t: "Sales module. Start your daily sales report and write answers to the three objections you hear most." },
    { w: "Week 6", t: "Marketing module. Local research, positioning, and a four-week marketing calendar." },
  ],
};

export const documents = [
  { title: "Your business canvas", text: "Who you serve, what you offer, how money comes in and what it costs.", when: "Every quarter" },
  { title: "Your start-up or expansion budget", text: "Everything you need to spend before the business earns, with a buffer for slow months.", when: "Before any loan" },
  { title: "Your cash-flow sheet", text: "The Business 1.0 Excel template with your own numbers: an early warning weeks before a shortage.", when: "Every week" },
  { title: "Your daily sales report", text: "Enquiries, follow-ups, closures and lost deals with the reason. After a month it shows patterns.", when: "5 min each evening" },
  { title: "Your marketing calendar", text: "Four weeks of planned local and online activity with a small fixed budget.", when: "Every month" },
];

export const ubMistakes = [
  { title: "Watching everything in one weekend", text: "Three courses in two days feels productive and changes nothing. Apply one piece before moving to the next." },
  { title: "Starting with the course that sounds most exciting", text: "Without a clear canvas and a cash-flow sheet, more marketing can make problems bigger, not smaller." },
  { title: "Skipping the worksheets", text: "They turn general lessons into decisions about your own business. Without them, it's a set of interesting videos." },
  { title: "Not involving the people who matter", text: "If a spouse, parent or partner shares the business, go through the canvas and cash-flow sheet with them." },
];

export const personas = [
  { title: "The salaried planner", text: "An IT or manufacturing job in Pune or Nashik, some savings, and a plan to start something within a year without risking everything. Test the idea while still employed, plan the money, line up first customers before resigning." },
  { title: "The new owner who started fast", text: "A cafe, boutique or service business opened six to eighteen months ago, mostly on instinct. Sales come and go, cash is tight, every decision lands on the owner. The bundle gives structure to what already exists." },
  { title: "The family business taking a fresh look", text: "A son or daughter joining a shop or small unit run by a parent, wanting to modernise without breaking what works. The canvas helps both generations describe the business the same way." },
];

export const chooser = [
  { situation: "You have an idea and have not started", pick: "Bundle", note: "Taken in the order on this page.", href: null },
  { situation: "Started recently, below ₹10 lakh turnover", pick: "Bundle", note: "Or Business 1.0 first if the budget is tight.", href: "/courses/business-1.0" },
  { situation: "The business runs fine; customers are the only problem", pick: "Sales & Marketing", note: "On its own, ₹2,999.", href: "/courses/sales-marketing" },
  { situation: "You need to test an idea quickly before a decision", pick: "Business Canvas", note: "On its own, ₹499.", href: "/courses/business-canvas" },
  { situation: "Above ₹2 crore with a team", pick: "Mentorship", note: "A separate six-month program with its own application.", href: null },
  { situation: "You sell mainly to other businesses", pick: "Add the LinkedIn Playbook", note: "It is not in the bundle.", href: "/courses/linkedin-growth" },
];

export const notIncluded = [
  { title: "The LinkedIn Playbook", text: "₹1,999, sold separately.", href: "/courses/linkedin-growth" },
  { title: "Mentorship", text: "A separate six-month program with its own application." },
  { title: "Printed worksheet books", text: "Sold separately to buyers." },
];

export const ubQuote = {
  quote:
    "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth, this isn't just teaching, it's real guidance.",
  name: "Rishikesh Mane",
  business: "HR Consultancy",
  avatar: "/images/avatar-rishikesh.webp",
};

export const ubAfterPay = [
  { title: "Checkout", text: "Checkout happens on course.sagarbabar.com." },
  { title: "Log in", text: "Log in with the details used at checkout.", access: true },
  { title: "Open your courses", text: "The bundle's courses appear in your active courses." },
  { title: "Start with Business Canvas", text: "Follow the six-week plan, in order." },
];

export const ubFaqs: Faq[] = [
  { q: "Isn't three courses too much to take on at once?", a: "You don't have to do them together. The six-week plan spreads them out, and access does not expire on Business 1.0." },
  { q: "I already bought Business 1.0. Should I buy the bundle?", a: "Probably not. Buy Sales & Marketing (₹2,999) and, if you want it, Business Canvas (₹499) separately.", link: { label: "See Sales & Marketing", href: "/courses/sales-marketing" } },
  { q: "Will this take my business to ₹2 crore?", a: "No course can promise a turnover. \"Idea to ₹2 crore\" describes the stage these courses are built for. Results depend on your market and how you apply what you learn." },
  { q: "Is this a complete business course in Marathi?", a: "All three courses are taught in Marathi, and together they cover planning, foundations and selling. The LinkedIn Playbook and mentorship are not part of it." },
  {
    q: "How long will all three take me?",
    a: "The videos themselves are a few hours in total. The six-week plan assumes about an hour on most weekday evenings, plus some weekend time for research and worksheets. Owners in a busy season can stretch it to ten or twelve weeks, as long as the order stays the same.",
  },
  { q: "Can I watch on my phone?", a: "The courses are online video lessons, so yes, on any phone with internet. For the worksheets and the cash-flow sheet, a laptop or the printed worksheet book is easier." },
  { q: "Do I get a certificate?", a: "Yes, for the Business 1.0 part of the bundle." },
  { q: "What about refunds?", a: "See the refund policy.", link: { label: "Read the refund policy", href: "/refund-policy" } },
  { q: "I will probably finish only two of the three. Is the bundle still worth it?", a: "It depends on which two. Business 1.0 and Sales & Marketing cost ₹3,998 separately, so the bundle is ₹499 cheaper. Business Canvas and Business 1.0 cost only ₹1,498 together, so in that case buy those two." },
  { q: "My busy season is starting. Should I wait?", a: "You can stretch the six weeks to ten or twelve. Keep the order the same: canvas first, then Business 1.0, then Sales & Marketing. Do one lesson and its worksheet at a time, and do not start the next course until the last one has changed something in your business." },
  { q: "Is mentorship included in the bundle?", a: "No. Mentorship is a separate six-month program with its own application. The LinkedIn Playbook and the printed worksheet books are also sold separately." },
];
