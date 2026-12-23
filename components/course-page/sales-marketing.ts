/* Copy from content/pages/courses-sales-marketing.md. Items marked TO VALIDATE, SAGAR TO ADD or TESTIMONIAL NEEDED there are left out,
   and so is the failed-shop line (the site presents Sagar by what he has built). */
import type { Faq } from "./types";

export const smEnrolUrl = "https://course.sagarbabar.com/courses/Sales-And-Marketing-6887116516c13903638c1ace";

export const smHero = {
  kickerMr: "\"धंदा चांगला आहे, पण ग्राहक वाढत नाहीत.\"",
  kickerEn: "\"The business is good, but customers aren't growing.\"",
  title: "Sales & Marketing Course in Marathi:",
  accent: "get customers, close sales, repeat",
  sub: "Good product, too few paying customers? Learn to follow up on time, answer \"too costly\" without cutting your price, and run marketing on a small budget. Two modules, 17 topics, built around how people buy in Maharashtra: word of mouth, WhatsApp, the local market, Google and Instagram.",
};

/* A short enquiry played out in the hero phone. The follow-ups are the course's own example. */
export const heroChat = [
  { from: "them", text: "Kalavto.", note: "After hearing the price" },
  { from: "you", day: "Day 1", text: "Namaskar, thank you for asking about the AMC plan. If it helps, I can visit tomorrow evening and check the machines for free." },
  { from: "you", day: "Day 3", text: "Just checking if you had a chance to look at the plan. Most offices your size choose the quarterly option." },
  { from: "you", day: "Day 7", text: "I won't disturb you further. I'll keep your number and share our seasonal offer before Diwali." },
] as const;

export const smTeacher = {
  kicker: "Why learn selling from Sagar",
  title: "Structured Selling, Resized for a Small Business",
  stages: [
    { label: "IBM, USA and UK", text: "About ten years inside structured selling: a pipeline everyone can see and follow-ups that happen on a schedule." },
    {
      label: "Comsense Technologies",
      text: "Co-founded a data, analytics and martech company that now works with 100+ clients, where the numbers get reviewed every day.",
    },
    {
      label: "This course",
      text: "That structure, resized for a Marathi small business. A shop, a clinic, an agency, a coaching class or a small manufacturer can use every topic without a sales team or a software budget.",
    },
  ],
};

export const smProblem = {
  title: "Why Good Businesses Stay Small",
  intro: "Many owners don't have a product problem. They have a customer problem. It usually looks like one of these:",
  items: [
    { title: "Enquiries come in, but don't convert.", text: "Someone calls, asks the price, says \"kalavto\", and never comes back. Nobody follows up." },
    { title: "Every customer asks for a discount.", text: "So you give one. The margin shrinks every month, and the customer still compares you with the cheapest option in the area." },
    { title: "Sales depend on the owner's mood and time.", text: "In a calm week you call people. In a busy week, new sales stop." },
    { title: "Marketing means one pamphlet a year.", text: "Or an Instagram page that posts whenever someone remembers." },
    { title: "Nobody knows the numbers.", text: "How many enquiries came this month? How many became customers? Why did the rest say no? Without these answers, you are guessing." },
  ],
  close: "Each of these has a fix, and none of the fixes needs a big budget.",
};

/* Only the topics confirmed in the content file are listed. */
export const smModules = [
  {
    id: "sales",
    label: "Module 1",
    title: "Sales",
    count: 8,
    intro: "Turning interest into payment, again and again, without depending on the owner's mood.",
    topics: [
      { title: "Sales funnel", text: "The steps a customer passes through, from first hearing about you to paying you. Count people at each step to see exactly where they drop off." },
      { title: "Objection handling", text: "What to say to \"too costly\", \"I'll think about it\" or \"the other shop gives it cheaper\", without arguing and without cutting your price by reflex." },
      { title: "Upsell and cross-sell", text: "Raise the value of each order by offering what the customer genuinely needs next: the service plan, the larger pack, the add-on." },
      { title: "Daily reporting", text: "A one-page daily sales report so you and your team know where things stand before the day ends." },
    ],
  },
  {
    id: "marketing",
    label: "Module 2",
    title: "Marketing",
    count: 9,
    intro: "Making sure the right people know you exist, and remember you when they need you.",
    topics: [
      { title: "Local market research", text: "Who buys in your area, what they pay today, and what annoys them about current options." },
      { title: "Positioning", text: "What you want to be known for, so you are not just \"another shop on the same road\"." },
      { title: "Marketing funnels", text: "A planned path from stranger to enquiry to customer, so marketing produces enquiries you can follow up." },
      { title: "Digital marketing", text: "Google, Instagram and WhatsApp in a way that fits a small business and a small budget." },
      { title: "Branding", text: "Name, look, message, and the small details that make people trust you on the first visit." },
      { title: "Traditional marketing", text: "What still works offline: local tie-ups, referrals, events, the right board in the right place." },
      { title: "Competition", text: "Studying competitors without copying them, and finding the gap they leave open." },
      { title: "Marketing systems", text: "Making marketing a weekly routine instead of a festival-season effort." },
    ],
  },
];

export const funnel = [
  { step: "Enquiries received", count: 60, note: "Marketing is working well enough" },
  { step: "Price shared", count: 50, note: "10 people never got an answer" },
  { step: "Visit or demo done", count: 20, note: "30 people stopped after hearing the price" },
  { step: "Paid", count: 9, note: "Closing is weak once they visit" },
];

export const dailyReport = [
  { day: "Mon", enquiries: 4, followed: 3, quotes: 2, closed: 1, amount: "6,500", lost: "1: price" },
  { day: "Tue", enquiries: 6, followed: 6, quotes: 4, closed: 2, amount: "11,000", lost: "1: delay in reply" },
];

export const monthlyNumbers = [
  "Total enquiries, and where they came from (referral, Google, Instagram, walk-in)",
  "How many got a reply within the same day",
  "How many became paying customers",
  "Average bill value, and whether upsell is raising it",
  "How many customers bought again",
  "The top three reasons people said no",
];

export const smStudy = {
  weeks: [
    {
      label: "Week 1",
      title: "Sales",
      days: [
        { d: 1, t: "Start the daily report", habit: true },
        { d: 2, t: "Funnel topic, on real enquiries" },
        { d: 3, t: "Objection topic, on real enquiries" },
        { d: 4, t: "Follow up the same day", habit: true },
        { d: 5, t: "Upsell and cross-sell" },
        { d: 6, t: "Daily report again", habit: true },
        { d: 7, t: "Count where people dropped off" },
      ],
    },
    {
      label: "Week 2",
      title: "Marketing",
      days: [
        { d: 8, t: "Talk to ten customers" },
        { d: 9, t: "Talk to two suppliers" },
        { d: 10, t: "Positioning in one sentence" },
        { d: 11, t: "Google Business Profile" },
        { d: 12, t: "WhatsApp Business" },
        { d: 13, t: "Daily report and follow-ups", habit: true },
        { d: 14, t: "A four-week marketing calendar" },
      ],
    },
  ],
  tip: "After two weeks, keep only two habits if you keep nothing else: the daily report and the follow-up within the same day.",
};

export const smAfterPay = [
  { title: "Checkout", text: "Checkout happens on course.sagarbabar.com." },
  { title: "Log in", text: "Log in with the details used at checkout.", access: true },
  { title: "Find the course", text: "Sales & Marketing appears under your active courses." },
  { title: "Start with Sales", text: "Begin with the Sales module, then Marketing." },
];

export const smQuote = {
  quote:
    "The strategies shared in this course are practical and result-oriented. I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective. The Marathi content made it even easier to grasp complex business concepts. Highly recommended for anyone looking to grow their service business!",
  highlights: ["practical and result-oriented", "a new perspective"],
  name: "Rohan Deshmukh",
  business: "Digital Marketing Agency",
  video: "Learn How to Sell Anything to Anyone",
};

export const smFaqs: Faq[] = [
  { q: "I'm not a \"sales type\" person. Can sales training in Marathi still help me?", a: "Yes. Many good small-business sellers are not loud talkers. They listen well and follow up on time. Those are learnable skills." },
  {
    q: "My business is offline. Do I need the digital marketing part?",
    a: "You can use the offline and local topics straight away. But your customers already search on Google and scroll Instagram, even in small towns. The digital topics stay simple and low-cost.",
  },
  {
    q: "I don't have a marketing budget. Marketing kase karave without one?",
    a: "Most of what's here costs time, not money: following up, asking for referrals, a Google Business Profile, a clear WhatsApp message. Spend money only once you know what works.",
  },
  {
    q: "Will this guarantee more sales?",
    a: "No course can guarantee sales. Results depend on your product, your market and whether you apply the methods. What the course does is make the hidden steps of your sales visible, so you know what to fix.",
    link: { label: "Read the disclaimer", href: "/disclaimer" },
  },
  {
    q: "Should I do Business 1.0 first?",
    a: "If you are still setting up, yes. If you are already running and your main problem is customers, start here. If you want both, the Ultimate Business Bundle includes this course, Business 1.0 and Business Canvas for ₹3,499.",
    link: { label: "See Business 1.0", href: "/courses/business-1.0" },
  },
  {
    q: "There is a lot of free sales advice on YouTube. Why pay for this?",
    a: "Free videos are useful for ideas. What they rarely give you is a sequence: what to fix first, what to track, and how one step connects to the next. This course is built as a system for a small business, with Marathi examples from the kind of shops and services you see in your own town.",
  },
  {
    q: "Can my sales staff take this course?",
    a: "The methods are meant to be shared with whoever talks to customers. Watching it together and then setting up the daily report as a team is one of the more practical ways to use it.",
  },
  {
    q: "Do I need CRM software for this?",
    a: "No. A notebook, a Google Sheet or WhatsApp Business labels are enough to begin. Move to software only when the simple version is working every day and has become too big to manage by hand.",
  },
  { q: "Is it in Marathi?", a: "Yes, taught in Marathi." },
  { q: "What about refunds?", a: "See the refund policy.", link: { label: "Read the refund policy", href: "/refund-policy" } },
  { q: "What should I do on the first day?", a: "Start the daily report, even before you finish the first lesson. Take a notebook and write today’s enquiries, how many you answered, how many quotes you sent and how many people paid. Do it again tomorrow." },
  { q: "How do I ask for referrals without feeling awkward?", a: "Ask right after the customer has thanked you for something. One simple line works: “If you know someone who needs this, please give them my number.” Do it with every happy customer for a month and count how many new people call." },
  { q: "What if a customer says no after three messages?", a: "Thank them, note the reason, and stop. Keep the number for your next seasonal offer. After a month, the reasons in your notebook will tell you what to change." },
];
