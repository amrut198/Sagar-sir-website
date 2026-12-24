/* Copy from content/pages/courses-worksheet-books.md. Everything marked TO VALIDATE is left out: the book-by-book contents (not yet matched
   to the printed layout), page counts and languages other than the Business 1.0 book's, delivery, extra copies and damage rules. */
import type { Faq } from "./types";

export const bkHero = {
  kickerMr: "लिहिलं की लक्षात राहतं.",
  kickerEn: "What you write, you remember.",
  title: "Printed Business Worksheet Book:",
  accent: "work on your business on paper",
  sub: "Some people think better with a pen in hand. These printed worksheet books go with the courses, so you can fill in each exercise on paper, keep the book on the shop counter or your desk, and come back to it months later.",
  note: "They are available to people who have bought the matching course. The digital worksheets still come inside every course; the printed book is for those who prefer paper.",
};

export const books = [
  {
    id: "business-1",
    title: "Business 1.0",
    price: "₹99",
    mrp: "₹499",
    meta: "76 pages · English and Marathi",
    text: "The exercises from all 15 modules of Business 1.0, from choosing the idea to cash flow, team and execution.",
    goesWith: "Business 1.0 (₹999)",
    url: "https://course.sagarbabar.com/courses/Business-10---Physical-Worksheet-6a4c92c25f8c2de3a4b6aa97",
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing",
    price: "₹199",
    mrp: "₹699",
    meta: null,
    text: "Exercises for your sales funnel, objection handling, daily reporting, positioning and marketing plan.",
    goesWith: "Sales & Marketing (₹2,999)",
    url: "https://course.sagarbabar.com/courses/Sales--Marketing---Physical-Worksheet-6a4dfb329dc1daadc8718dd9",
  },
  {
    id: "ultimate-bundle",
    title: "Ultimate Bundle",
    price: "₹249",
    mrp: "₹799",
    meta: null,
    text: "The worksheets for all three bundle courses (Business 1.0, Sales & Marketing and Business Canvas) in one book.",
    goesWith: "3-in-1 Bundle (₹3,499)",
    url: "https://course.sagarbabar.com/courses/Ultimate-Business-Bundle---Physical-Worksheet-6a4f38d08736f5c3dab26d38",
  },
];

export const whyPaper = [
  { title: "You finish what you write down", text: "Watching a video feels like progress. Writing your own customer, costs and weekly targets in ink is actual progress." },
  { title: "It is easy to share", text: "Hand it to a partner, a parent who co-owns the shop, a CA or a bank officer: \"This is what I have planned.\"" },
  { title: "It stays visible", text: "A book on the counter gets opened. A file in a downloads folder usually doesn't." },
  { title: "It shows how your thinking changes", text: "Open it after six months and see what you believed then and what turned out to be true." },
  { title: "It works without a laptop", text: "Many owners run the business entirely from a phone. The book needs no computer or printer." },
];

export const dayOne = [
  { title: "The customer page", tag: "Niche", text: "One paragraph about the customer who brings you the most money today, or who you plan to serve first: where they live, what they buy, why they choose a shop like yours." },
  { title: "The cash page", tag: "Cash flow", text: "Last month's money in and money out, as best you remember. Don't worry about accuracy on day one; next week you write it properly." },
  { title: "The Monday page", tag: "Execution", text: "Five numbers you will check every Monday morning: total sales, cash in hand, money owed to you, new enquiries and repeat customers." },
];

/* The illustrated cash-flow page from a mobile repair shop in Latur. Amounts in rupees. */
export const cashPage = {
  who: "The owner of a small mobile repair shop in Latur",
  weeks: [
    { start: 12000, inn: 18000, out: 20500, end: 9500 },
    { start: 9500, inn: 16500, out: 20000, end: 6000 },
    { start: 6000, inn: 24000, out: 18500, end: 11500 },
    { start: 11500, inn: 19000, out: 21000, end: 9500 },
  ],
  note: "Week 2 is always tight because rent is due. Pay the parts supplier on the 15th instead of the 5th.",
};

export const yearRoutine = [
  { when: "Every Monday", pages: "Cash flow · Execution", dots: 52, text: "Open the cash-flow and execution pages, and update the five numbers." },
  { when: "Every month-end", pages: "Marketing page", dots: 12, text: "Look at the marketing page. Tick what you did, cross out what didn't work, write next month's plan underneath." },
  { when: "Every quarter", pages: "Niche · Vision · Canvas", dots: 4, text: "Reread the niche, vision and canvas pages. Has your customer changed? Has a cost gone up? Note what changed and why." },
  { when: "Once a year", pages: "The main pages, fresh", dots: 1, text: "Start a fresh copy or notebook and fill in the main pages again. Comparing two years side by side shows how the business has actually moved." },
];

export const doThis = [
  { title: "Pencil for numbers, pen for decisions", text: "Costs and prices will change. Decisions should be written firmly, so you notice when you start drifting from them." },
  { title: "Fill each worksheet right after its lesson", text: "Watch one, close the video, open the book." },
  { title: "Write about your business, not an ideal one", text: "If cash is bad, write the real figures. The book is private unless you choose to share it." },
  { title: "Date every page", text: "When you revisit a page, the date tells you how old that thinking is." },
  { title: "Mark three pages to revisit", text: "Usually cash flow, customer and weekly routine." },
];

export const notThis = [
  { title: "Writing what sounds good instead of what is true", text: "\"Our customers love our quality\" is not an answer. \"Repeat orders come mainly from three offices that like our same-day delivery\" is." },
  { title: "Leaving uncomfortable pages blank", text: "The blank pages are usually the important ones. Write a rough answer and improve it later." },
  { title: "Copying answers from the course examples", text: "Examples show the idea. Your answers must be about your town, your customers and your costs." },
  { title: "Filling it once and shelving it", text: "The value grows each time you come back with real numbers from your business." },
  { title: "Letting the book replace action", text: "Each page should end with something you will do this week." },
];

export const paperVsDigital = {
  rows: [
    { k: "Comes with the course", paper: "Bought separately", digital: "Included" },
    { k: "Best for", paper: "People who think on paper, owners without a laptop", digital: "People comfortable with Excel and PDFs" },
    { k: "Sharing", paper: "Hand it across a table", digital: "Send it by email or WhatsApp" },
    { k: "Calculations", paper: "By hand or on a phone calculator", digital: "The cash-flow template calculates automatically" },
    { k: "Revisiting", paper: "Always on the desk", digital: "Needs you to open the file" },
  ],
  note: "Many people use both: the book for thinking and decisions, the Excel cash-flow template for weekly numbers.",
};

export const withOthers = [
  { who: "A family member who shares the business", text: "Fill the customer and vision pages separately, then compare. The differences are worth an evening's conversation." },
  { who: "Your CA", text: "Take the investment and cash-flow pages to your next meeting, before tax or loan discussions." },
  { who: "A bank or scheme office", text: "The book is not a project report, but its numbers and plans make preparing one much faster." },
  { who: "Your team", text: "Share the daily routine and customer service pages, so staff know how you want things done." },
];

export const fit = {
  good: ["Owners who like writing things down", "People who run the business from a phone and have no laptop", "Families who run a business together and want one shared plan", "Anyone who has started courses before and not finished them"],
  less: ["People who already keep everything in spreadsheets and never print", "People who have not bought the course yet: the book follows the lessons and makes little sense without them"],
};

/* Both examples are illustrations. The shop is the Latur mobile repair shop from `cashPage`. */
export const salesBook = {
  kicker: "The other two books",
  title: "In the Sales Book",
  intro: "Six exercises from the book, filled in the way the mobile repair shop in Latur might do it. Your book comes blank.",
  funnel: {
    title: "Your sales funnel",
    ask: "Write the real count at each step for one month.",
    rows: [
      { k: "Asked about a repair", n: "160" },
      { k: "Were told a price", n: "110", mark: true },
      { k: "Left the phone with you", n: "64" },
      { k: "Came back or sent a friend", n: "18" },
    ],
    note: "50 people never got a price! Reply on WhatsApp the same hour.",
  },
  objections: {
    title: "Three objections",
    ask: "What do customers say before they leave, and what will you answer next time?",
    rows: [
      { says: "The other shop is cheaper", answer: "Ask which screen they quoted. Show both, and give the price of each." },
      { says: "I will come tomorrow", answer: "Offer to check the phone now, free. It takes ten minutes." },
      { says: "Will my photos be safe?", answer: "Repair it in front of them. Take a backup before opening it." },
    ],
  },
  customers: {
    title: "Ten customers",
    ask: "Ask ten people in your market what bothers them. Four of the answers:",
    rows: [
      { who: "College student", said: "Can't be without a phone for two days" },
      { who: "Office manager", said: "Wants one bill for all staff phones" },
      { who: "Shop owner next door", said: "Last repair failed in a week" },
      { who: "Retired teacher", said: "Wants someone to explain the bill" },
    ],
  },
  rivals: {
    title: "Two competitors",
    ask: "What do they do well, and what gap do they leave?",
    rows: [
      { k: "Shop near the bus stand", v: "Cheap, but gives no bill" },
      { k: "Company service centre", v: "Trusted, but takes five days" },
      { k: "The gap for you", v: "Same day, with a written bill", key: true },
    ],
  },
  plan: {
    title: "Four weeks of marketing",
    ask: "Mix local and online. Keep it small enough to finish.",
    weeks: ["New signboard: same-day repair", "Visit five offices with a rate card", "Ask 20 happy customers for a Google review", "WhatsApp message to old customers"],
  },
  known: { ask: "I want to be known for", line: "Same-day repair, with a written bill." },
  note: "An example written for this page. The printed layout may look a little different.",
};

export const bundleBook = {
  title: "In the Bundle Book",
  intro: "It has the Business 1.0 and sales worksheets, and adds the canvas pages. You fill in the canvas twice: once for the business as it is, and once for the business you want.",
  now: "Today",
  next: "The business you want",
  rows: [
    { k: "Who buys", now: "People walking past the shop", next: "Three offices nearby, for all their staff" },
    { k: "How they find you", now: "The signboard", next: "A WhatsApp list and office visits" },
    { k: "Biggest cost", now: "Parts bought one at a time", next: "Parts ordered once a week" },
  ],
  note: "Put the two side by side and the differences show you what to change first.",
};

export const bkPricing = {
  title: "Books From ₹99",
  ask: "Do you already have the course?",
  have: "I have the course",
  need: "I need the course too",
  noteHave: "Each book is for people who have bought the matching course. You enter your delivery address at checkout on course.sagarbabar.com.",
  noteNeed: "Buy the course first, then order its book. They are two separate payments on course.sagarbabar.com.",
};

export const ordering = [
  { title: "Buy the matching course", text: "On course.sagarbabar.com, if you haven't already." },
  { title: "Open the book's page", text: "Use the order buttons on this page and place the order." },
  { title: "Enter your delivery address", text: "At checkout on the course platform." },
  { title: "Keep it next to your device", text: "Have the book open when you start the course." },
];

export const bkFaqs: Faq[] = [
  { q: "Can I buy the book without the course?", a: "The books follow the course lessons and are available to people who have bought the matching course.", link: { label: "See all courses", href: "/courses" } },
  { q: "Is the book in Marathi?", a: "The Business 1.0 book is in both English and Marathi." },
  { q: "I bought the Bundle. Do I need three separate books?", a: "No. The Ultimate Bundle book contains the worksheets for all three bundle courses." },
  {
    q: "Is the information I write in the book private?",
    a: "Yes. The book is yours, and nothing you write in it is shared with anyone. Keep it somewhere safe if it contains your financial figures, and think twice before photographing pages into public WhatsApp groups.",
  },
  { q: "Can I use it as a business planning workbook in Marathi?", a: "Of course. Write in whichever language you think in. The point is clarity for you, not neat handwriting for anyone else." },
  { q: "Is a plain notebook just as good?", a: "A plain notebook works if you are disciplined about following the lessons. The printed book saves you from drawing tables and remembering every question, and keeps everything in the course order." },
  { q: "What about refunds?", a: "See the refund policy.", link: { label: "Read the refund policy", href: "/refund-policy" } },
  { q: "My handwriting is bad. Does it matter?", a: "No. Nobody is going to mark it. If you can read it after six months, it is good enough. Use a pencil for the numbers, because they will change." },
];
