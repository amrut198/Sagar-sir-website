/* Copy from content/pages/courses-linkedin-growth.md. Items marked TO VALIDATE, SAGAR TO ADD/CONFIRM or TESTIMONIAL NEEDED are left out,
   and so are links to pages the site does not have yet. The headline, ICP, posting plan and routine are illustrations written for the page. */
import type { Faq } from "./types";

export const lgEnrolUrl = "https://course.sagarbabar.com/courses/LinkedIn-Playbook---Build-Your-Authority-6a572d9e576c98215fe2002c";
export const sagarLinkedIn = "https://www.linkedin.com/in/sagarbabar";

export const lgHero = {
  title: "LinkedIn Playbook:",
  accent: "a LinkedIn course for business owners who want authority and B2B leads",
  sub: "If your customers are businesses, HR heads, founders or professionals, they are on LinkedIn. This course shows you how to set up your profile, post on a rhythm you can keep, and turn your network into real conversations, without spending hours a day on the app.",
};

export const lgWhy = {
  kicker: "Why a business coach teaches LinkedIn",
  title: "B2B Is Built on Trust Between People",
  intro:
    "Comsense Technologies works in data, analytics, Salesforce and martech for 100+ clients. That is a B2B business, and B2B is built on trust between people before any contract is signed.",
  roles: [
    { org: "Comsense Technologies", role: "Co-founder, President & Chief AI Officer" },
    { org: "MEDC", role: "Head, AI & IT sector" },
    { org: "TiE Pune", role: "Charter member" },
    { org: "Global Entrepreneurs Forum", role: "Co-convenor" },
  ],
  countries: ["India", "Singapore", "Germany", "South Africa", "USA"],
};

export const lgProblem = {
  title: "Most Business Owners Treat LinkedIn Like a CV Upload",
  intro:
    "They create a profile when they need a job, then forget it. Or they post once a month with no plan, get a few likes from friends, and decide LinkedIn doesn't work for their kind of business. Meanwhile the buyers they want are there: HR managers, purchase heads, founders, plant owners, doctors, CAs.",
  reasons: [
    { title: "The profile speaks to nobody in particular.", text: "A visitor can't tell in five seconds what you do and for whom." },
    { title: "There is no content rhythm.", text: "Without regular, useful posts, people forget you exist." },
    { title: "There is no system for leads.", text: "Comments and connection requests arrive, but nobody turns them into conversations and meetings." },
  ],
};

export const lgModules = [
  {
    n: 1,
    title: "Foundation & Positioning",
    items: [
      { b: "Your ICP (ideal customer profile)", t: "the exact people you want to reach, by role, industry, company size and city." },
      { b: "Headline, About and Featured", t: "rewritten so the right person understands your value quickly." },
      { b: "Positioning", t: "choosing one thing you want to be known for." },
    ],
  },
  {
    n: 2,
    title: "Growth & Content",
    items: [
      { b: "What to post", t: "how often, and in which formats." },
      { b: "A content routine", t: "you can keep alongside running a business." },
      { b: "Growing your network", t: "with the right people rather than simply more people." },
    ],
  },
  {
    n: 3,
    title: "Advanced",
    items: [
      { b: "Sales Navigator", t: "finding and filtering the decision-makers you want to reach." },
      { b: "LinkedIn Ads", t: "when paid promotion makes sense for a small B2B business, and when it doesn't." },
      { b: "Analytics", t: "reading your numbers to see what is working and what to stop." },
    ],
  },
];

/* The pictures beside the modules. The profile uses Sagar's real roles; the post and the search belong to the packaging supplier in `icp`. */
export const moduleArt = {
  profile: {
    name: "Sagar Babar",
    headline: "Co-founder, President & Chief AI Officer at Comsense Technologies",
    about: "Data, analytics, Salesforce and martech for 100+ clients in five countries.",
    featured: [
      { src: "/images/gallery/podcast-01.webp", label: "Podcast" },
      { src: "/images/gallery/people-04.webp", label: "Dreamforce" },
      { src: "/images/gallery/reci-05.webp", label: "Talk" },
    ],
  },
  post: {
    author: "Packaging supplier, Ahilyanagar",
    when: "Friday",
    text: "A pharma unit needed its boxes two days early. We moved one night shift and the truck left on time. Ask your supplier what happens when your date changes.",
    commenter: "Purchase manager, Pune:",
    comment: "This happens to us every month. How do you plan for it?",
  },
  search: {
    query: "Purchase managers and owners, food and pharma",
    results: [
      { role: "Purchase manager", place: "Pharma unit, Pune", src: "/images/msme/racks.webp" },
      { role: "Owner", place: "Food processing unit, Nashik", src: "/images/women/masala.webp" },
      { role: "Purchase manager", place: "Food processing unit, Ahilyanagar", src: "/images/msme/warehouse.webp" },
    ],
    chartTitle: "Which posts brought buyers",
    bars: [
      { label: "Customer mistakes", size: 92, keep: true },
      { label: "Photos from work", size: 64, keep: true },
      { label: "Announcements", size: 14, keep: false },
    ],
  },
};

export const headline = {
  who: "The owner of a small HR consultancy in Pune",
  before: "Founder at ABC Consultants | Passionate about people",
  after: "I help Pune manufacturing units with 50 to 300 workers hire supervisors and shop-floor staff faster | HR consultancy",
  marks: [
    { text: "Pune manufacturing units with 50 to 300 workers", label: "Who it is for" },
    { text: "hire supervisors and shop-floor staff faster", label: "The problem it solves" },
  ],
  note: "A plant owner in Chakan reading it knows immediately whether to keep reading. That is what Module 1 works on.",
};

export const icp = {
  who: "A small industrial packaging supplier in Ahilyanagar",
  parts: [
    { text: "Purchase managers and owners", label: "Role" },
    { text: " of " },
    { text: "food processing and pharma units", label: "Industry" },
    { text: " in " },
    { text: "Pune, Ahilyanagar and Nashik", label: "City" },
    { text: ", with " },
    { text: "annual turnover of ₹5 to ₹50 crore", label: "Size" },
    { text: ", who order corrugated boxes every month and " },
    { text: "are unhappy with late deliveries from their current supplier", label: "Pain" },
    { text: "." },
  ],
  note: "Once the ICP is this clear, every later step gets easier: what to post, whom to connect with, and which filters to set in Sales Navigator.",
};

export const postingPlan = [
  { week: 1, tue: "A common mistake your customers make, and how to avoid it", fri: "A photo from work with three lines on what happened that day" },
  { week: 2, tue: "A short checklist your buyer can use", fri: "A question to your network about a real problem in your industry" },
  { week: 3, tue: "A before-and-after from your work (with permission)", fri: "A lesson from a mistake you made" },
  { week: 4, tue: "An answer to the question you get asked most", fri: "A thank-you post for a partner or team member" },
];

export const leadPath = [
  { title: "They engage", text: "Someone from your ICP likes or comments on your post." },
  { title: "You reply", text: "Reply to the comment with something useful, not a sales pitch." },
  { title: "You connect", text: "Send a connection request with a one-line personal note." },
  { title: "You help", text: "After they accept, share one resource that helps them, with no ask attached." },
  { title: "You suggest a call", text: "When they respond, suggest a short call about their specific problem." },
];

export const routine = [
  { day: "Mon", min: 10, text: "Check who viewed your profile and commented last week; reply and connect with the right ones." },
  { day: "Tue", min: 20, text: "Publish your planned post." },
  { day: "Wed", min: 0, text: "" },
  { day: "Thu", min: 10, text: "Comment usefully on five posts by people in your ICP." },
  { day: "Fri", min: 20, text: "Publish your planned post." },
];

export const mistakes = [
  { title: "Using the company page instead of a personal profile", text: "For most small B2B businesses, people follow people. The owner's own profile usually reaches far more of the right buyers." },
  { title: "Posting only announcements", text: "\"New service launched\" or \"Happy Diwali from our team\" every week tells buyers nothing about how you think." },
  { title: "Sending a sales pitch in the first message", text: "A connection request followed immediately by a brochure is the fastest way to be ignored. Trust comes before the offer." },
  { title: "Connecting with everyone", text: "Five hundred random connections make your feed noisy and your posts reach the wrong people. Connect with your ICP first." },
  { title: "Copying viral posts from other countries", text: "A post that works for a Bengaluru startup audience may mean nothing to a purchase head in Satara MIDC. Write from your own work." },
  { title: "Giving up after a month", text: "LinkedIn is slow at first. The rhythm matters more than any single post." },
];

export const checklist = [
  "A clear, recent photo where your face is visible",
  "A banner that says what you do, not a stock city skyline",
  "A headline that names your customer and the problem you solve",
  "An About section that starts with your customer's problem, not your life story",
  "A Featured section with one useful resource, one proof and one way to contact you",
  "Experience entries that describe results, not only job titles",
  "Your city and industry filled in, so local buyers can find you",
  "A contact method you actually check every day",
  "At least three recent posts, so a visitor sees you are active",
  "Recommendations from two or three real customers or colleagues",
];

export const measures = [
  { title: "Profile views from your ICP", text: "Are the right people visiting, not just anyone?" },
  { title: "Comments from buyers, not peers", text: "Ten likes from other consultants matter less than one comment from a plant manager." },
  { title: "Conversations started", text: "How many real message threads with potential buyers did you have?" },
  { title: "Calls or meetings booked", text: "This is the number that matters for the business." },
];

export const lgStudy = [
  { label: "Week 1", modules: "Module 1", tasks: ["Write your ICP", "Rewrite your headline and About section", "Update your Featured section", "Ask two trusted customers if the new profile describes you correctly"] },
  { label: "Week 2", modules: "Modules 2 and 3", tasks: ["Plan your first four weeks of posts", "Publish the first two", "Try Sales Navigator search filters for your ICP", "Decide whether ads make sense now or later"] },
];

export const fits = [
  { who: "Service business", text: "You sell to other businesses: agency, consultancy, IT, training, HR, a supplier to manufacturers." },
  { who: "Professional", text: "You want clients, speaking invites or partnerships." },
  { who: "Founder", text: "You want investors, hires and partners to find you credible." },
];

export const lgQuote = {
  quote:
    "The strategies shared in this course are practical and result-oriented. I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective. The Marathi content made it even easier to grasp complex business concepts. Highly recommended for anyone looking to grow their service business!",
  name: "Rohan Deshmukh",
  business: "Digital Marketing Agency",
};

export const lgPricing = {
  title: "Pay Today. Decide by Day Seven.",
  terms: "One-time payment on course.sagarbabar.com, with a 7-day money-back guarantee.",
  points: [
    "Three modules: your profile, your posts, then finding buyers",
    "A posting routine you can keep while running a business",
    "Sales Navigator, LinkedIn Ads and analytics in Module 3",
    "Modules 1 and 2 work on a free LinkedIn account",
  ],
  daysTitle: "What you can finish before the guarantee ends",
  days: [
    "Pay and start Module 1",
    "Write your ICP, the exact buyer you want",
    "Rewrite your headline",
    "Rewrite your About section",
    "Update your Featured section",
    "Ask two trusted customers if it describes you",
    "Keep the course, or ask for your money back",
  ],
  refund: "The seven days count from the date you pay. To use the guarantee, write to contact@sagarbabar.com with your order details.",
};

export const lgAfterPay = [
  { title: "Checkout", text: "Checkout happens on course.sagarbabar.com." },
  { title: "Log in", text: "Log in with the details used at checkout.", access: true },
  { title: "Start Module 1", text: "Open the LinkedIn course from your active courses and start with Module 1." },
  { title: "7-day promise", text: "If the course is not right for you, the 7-day money-back guarantee applies.", refund: true },
];

export const lgFaqs: Faq[] = [
  { q: "I don't have time to post every day.", a: "You don't need to. Module 2 is about a rhythm you can keep. Two good posts a week beat seven rushed ones." },
  { q: "My English isn't great. Can I still do well on LinkedIn?", a: "Clear and honest beats polished. Many posts that do well are simple and short." },
  { q: "Do I have to spend on ads?", a: "No. Ads are one part of Module 3, and the course helps you decide whether they make sense for you at all." },
  {
    q: "Do I need LinkedIn Premium or Sales Navigator to start?",
    a: "No. Modules 1 and 2 work on a free account. Sales Navigator is a paid LinkedIn product, and Module 3 helps you decide whether it is worth paying for in your case. Many small businesses get their first results from a strong profile and steady posting before spending anything.",
  },
  {
    q: "Is this course for job seekers?",
    a: "No. It is a LinkedIn course for business owners, founders and professionals who want clients and partners. A job seeker will find the profile lessons useful, but the lead-generation parts assume you are selling a service or product.",
  },
  {
    q: "My customers are walk-in buyers in my area. Is this for me?",
    a: "Probably not yet. Start with Sales & Marketing and a Google Business Profile instead.",
    link: { label: "See Sales & Marketing", href: "/courses/sales-marketing" },
  },
  {
    q: "I have a company page already. Do I still need this course?",
    a: "Keep it, but put your energy into your personal profile first. Buyers usually want to know the person behind the business before they trust the company.",
  },
  {
    q: "Should I post in Marathi or English?",
    a: "Write in the language your buyers read for work. For many B2B buyers in Maharashtra that is English or a simple mix. If your buyers are local business owners, a Marathi post now and then can stand out. Test both and check the analytics.",
  },
  {
    q: "How long before I see results?",
    a: "That depends on your industry and how often you post. Treat the first eight to twelve weeks as building the habit and the profile. Judge it by conversations started, not by likes.",
  },
  {
    q: "Does it guarantee leads for my business?",
    a: "No. LinkedIn results depend on your offer, your market and your consistency. The course gives you the method; doing it is up to you.",
  },
  {
    q: "What if the course isn't what I expected?",
    a: "There is a 7-day money-back guarantee. Write to contact@sagarbabar.com with your order details within 7 days of purchase.",
    link: { label: "Read the refund policy", href: "/refund-policy" },
  },
];
