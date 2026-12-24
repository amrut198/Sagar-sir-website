export type Palette = { from: string; via: string; to: string; accent: string };

export const crimson: Palette = { from: "#24060b", via: "#6e0d1d", to: "#09070a", accent: "#ff3d5a" };
export const gold: Palette = { from: "#1a1305", via: "#5e4512", to: "#0a0806", accent: "#d9b46a" };
export const rose: Palette = { from: "#1f0611", via: "#651a3c", to: "#0a0508", accent: "#ff6f91" };
export const silver: Palette = { from: "#101014", via: "#34343c", to: "#07070a", accent: "#d6d3cc" };
export const ember: Palette = { from: "#1f0b04", via: "#6e2a0e", to: "#0a0605", accent: "#ff7a45" };


export type SectionId = "excellence" | "about" | "expertise" | "help" | "stage" | "framework" | "courses" | "audience" | "reviews";

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  excellence: { nav: "Excellence", card: "Trusted Excellence", meta: "5 Credentials", palette: crimson },
  about: { nav: "About", card: "About Sagar", meta: "The Pilot • Impact Leader", palette: silver },
  expertise: { nav: "Expertise", card: "Multi-Dimensional Expertise", meta: "4 Seasons", palette: gold },
  help: { nav: "How I Help", card: "How I Help", meta: "Top 3 Pillars", palette: ember },
  stage: { nav: "Recognition", card: "A Legacy of Global Recognition", meta: "Sharing the stage", palette: crimson },
  framework: { nav: "Framework", card: "Sagar Babar Course", meta: "Featured Framework", palette: silver },
  courses: { nav: "Courses", card: "Our Courses", meta: "5 Originals", palette: crimson },
  audience: { nav: "Who I Work With", card: "Who I Work With", meta: "3 Pathways", palette: rose },
  reviews: { nav: "Reviews", card: "What Learners Say", meta: "Real experiences", palette: gold },
};

/* Trusted Excellence */
export const excellence = [
  { title: "Top 100 Impact Leader", sub: "Recognised in 2021", palette: crimson },
  { title: "President & Chief AI Officer", sub: "Co-founder, Comsense Technologies", palette: silver },
  { title: "5,000+ Learners Mentored", sub: "Learners and entrepreneurs", palette: gold },
  { title: "10 Years at IBM", sub: "In the USA and UK", palette: rose },
  { title: "Marathi Business Coach", sub: "Courses in simple Marathi", palette: ember },
];

/* About Sagar */
export const about = {
  badge: { title: "Impact Leader", sub: "Top 100 - 2021" },
  image: { src: "/images/sagar-about.webp", width: 1100, height: 1099, alt: "Sagar Babar smiling with his arms folded, in a light blue blazer" },
  paragraphs: [
    "I grew up in Junnar, studied computer science at Pune University and then worked for IBM in America and Britain for close to a decade. IBM also sponsored my Executive MBA in Germany.",
    "Today I am co-founder, President and Chief AI Officer of Comsense Technologies, a data and AI company with 100+ clients in five countries. I teach Marathi business owners the basics nobody taught them: how to pick the right idea, sell it, manage the cash, and keep the business standing.",
  ],
  counters: [
    { value: 20, suffix: "+", label: "Years in business and tech" },
    { value: 1698, suffix: "", label: "Enrolled in Business 1.0" },
    { value: 100, suffix: "+", label: "Comsense clients" },
  ],
  quote: "Entrepreneurship is not about speed or scale alone, it is about building businesses that last.",
  quoteBy: "Sagar Babar",
};

/* Multi-Dimensional Expertise */
export const expertise = [
  {
    number: 1,
    title: "Entrepreneur",
    description: "Co-founded Comsense Technologies with fellow ex-IBMers in 2014.",
    detail:
      "Comsense works in data, analytics, Salesforce, martech and AI, and serves 100+ clients across five countries. As President and Chief AI Officer, Sagar brings the experience of building and running a company into everything he teaches.",
    highlights: ["Co-founder, Comsense Technologies", "President & Chief AI Officer", "100+ clients, 5 countries"],
    palette: crimson,
  },
  {
    number: 2,
    title: "Business Coach",
    description: "Guides founders on fundamentals, funding, and growth.",
    detail:
      "In the 6-month mentorship, small batches of owners work through their own numbers, team and sales with Sagar, together as a group, alone with him, and in a call with his team every week. Everything is explained in simple Marathi.",
    highlights: ["6-month mentorship", "Small batches", "Fundamentals · Funding · Growth"],
    palette: gold,
  },
  {
    number: 3,
    title: "Educator",
    description: "Mentored 5,000+ learners and entrepreneurs in practical business skills.",
    detail:
      "Through Business 1.0, Sales & Marketing, Business Canvas and the LinkedIn Playbook, he turns real enterprise experience into step-by-step lessons, with worksheets in Marathi and English that owners apply to their own business.",
    highlights: ["5,000+ learners mentored", "1,698 in Business 1.0", "Taught in simple Marathi"],
    palette: ember,
  },
  {
    number: 4,
    title: "Speaker",
    description: "Delivered 100+ talks on entrepreneurship and growth.",
    detail:
      "From TiECon Pune 2025 to MachineCon in Singapore, Sagar speaks about building businesses that last, selling without discounts and how AI is changing small businesses. He also hosts the Marathi podcast Conversations That Matter.",
    highlights: ["100+ talks", "TiECon Pune 2025", "Conversations That Matter podcast"],
    palette: rose,
  },
];

/* How I Help */
export const help = [
  { title: "Entrepreneurial Mindset", description: "Think like an owner, not a self-employed worker who is busy all day.", palette: crimson },
  { title: "Business Fundamentals", description: "Pricing, cash flow, customers and team: the basics nobody taught you.", palette: gold },
  { title: "Disciplined Execution", description: "The daily habits that turn a plan on paper into revenue.", palette: ember },
];

/* How I Help the full "Top 10" row: the 3 pillars + real offerings from the live site */
export const helpCards = [
  { label: "The Mindset", ...help[0] },
  { label: "The Foundation", ...help[1] },
  { label: "The Execution", ...help[2] },
  { label: "Personal guidance", title: "6-Month Mentorship", description: "Six sessions, one-on-one time and weekly reviews, in small batches.", palette: rose },
  { label: "Idea to revenue", title: "Business 1.0", description: "15 modules from idea to a ₹2 crore business, for ₹999.", palette: crimson },
  { label: "Revenue engine", title: "Sales & Marketing", description: "8 sales and 9 marketing topics for owners whose sales are stuck.", palette: gold },
  { label: "Model clarity", title: "Business Canvas", description: "Put your whole business on one page before you spend money.", palette: silver },
  { label: "Personal brand", title: "LinkedIn Playbook", description: "Build authority and get B2B clients, with a 7-day money-back guarantee.", palette: rose },
  { label: "At scale", title: "Institution Programs", description: "Structured entrepreneurship programs for colleges and organisations.", palette: ember },
  { label: "In your language", title: "Simple Marathi", description: "Lessons in simple Marathi, worksheets in Marathi and English.", palette: crimson },
];

/* A Legacy of Global Recognition (from the live site's hero carousel) */
export const stage = {
  title: "A Legacy of Global Recognition",
  sub: "Sharing the Stage with World-Renowned Leaders",
  moments: [
    { src: "/images/fadnavis-banner.webp", width: 1896, height: 830, alt: "Sagar Babar on stage with Shri Devendra Fadnavis", caption: "With Shri Devendra Fadnavis" },
    { src: "/images/hero-will-smith.webp", width: 1896, height: 830, alt: "Sagar Babar with Will Smith", caption: "With Will Smith" },
    { src: "/images/course-s1.webp", width: 1896, height: 830, alt: "Sagar Babar speaking on stage at an MEDC event", caption: "On stage at MEDC" },
  ],
};

/* Featured Framework */
export const framework = {
  kicker: "Featured Framework",
  title: "Sagar Babar Course",
  description: "A structured, action-oriented framework that integrates entrepreneurial mindset, business fundamentals, and disciplined execution.",
  pillars: [
    { title: "Comprehensive", sub: "Modules" },
    { title: "Practical Tools", sub: "Resources" },
    { title: "Result-Driven", sub: "Approach" },
  ],
  cta: { label: "Explore the Course", href: "/courses" },
};

/* Who I Work With */
export const audienceIntro =
  "Whether you are starting out, stuck at the same turnover, or teaching entrepreneurship to others, there is a clear first step.";
export const audience = [
  {
    title: "Students, Aspiring Entrepreneurs & Startups",
    tagline: "Start Right, Before You Spend",
    approach: "Test the idea, talk to real customers and plan the money before you leave a job or take a loan",
    palette: ember,
  },
  {
    title: "Small Business Owners & Entrepreneurs",
    tagline: "Get Past the Same Turnover",
    approach: "Fix the cash, the follow-ups and the team, so the business can run a day without you",
    palette: gold,
  },
  {
    title: "Institutions, Academia & Ecosystem Partners",
    tagline: "Teach Business to Your Students",
    approach: "Entrepreneurship programs for colleges and organisations, built on the Sagar Babar course",
    palette: rose,
  },
];

/* Our Courses */
export const coursesIntro =
  "Self-paced video courses in simple Marathi, with worksheets you fill in for your own business. Each one covers a specific stage, from your first idea to steady sales.";
export type Course = {
  id: string;
  title: string;
  logline: string;
  bullets: string[];
  href: string;
  price: string;
  mrp?: string;
  badge?: string;
  palette: Palette;
  image?: { src: string; width: number; height: number; position?: string };
};
export const courses: Course[] = [
  {
    id: "business-1",
    title: "Business 1.0",
    logline: "From zero to a ₹2 crore business, step by step, in simple Marathi",
    bullets: ["15 modules: idea, market research, canvas, team, investment, cash flow, sales and more", "About 31 lessons with Marathi and English worksheets", "Cash-flow Excel template, checklists and a certificate"],
    href: "/courses/business-1.0",
    price: "₹999",
    mrp: "₹3,999",
    badge: "1,698 enrolled",
    palette: crimson,
    image: { src: "/images/course-business-1.webp", width: 1800, height: 1800, position: "40% 20%" },
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing",
    logline: "For owners whose product is fine but whose sales are not",
    bullets: ["8 sales topics: your funnel, objections, upselling, daily reporting", "9 marketing topics: local research, positioning, digital, branding", "Taught with examples from Maharashtra businesses"],
    href: "/courses/sales-marketing",
    price: "₹2,999",
    mrp: "₹16,499",
    palette: gold,
    image: { src: "/images/course-sales-marketing.webp", width: 1800, height: 1800, position: "50% 20%" },
  },
  {
    id: "ultimate-bundle",
    title: "Ultimate Bundle",
    logline: "Business 1.0, Sales & Marketing and Business Canvas together",
    bullets: ["All three core courses in one purchase", "A clear order, from startup basics to growth", "The cheaper route if you plan to take more than one course"],
    href: "/courses/ultimate-business-bundle",
    price: "₹3,499",
    mrp: "₹23,999",
    badge: "Best value",
    palette: silver,
    image: { src: "/images/course-bundle.webp", width: 1800, height: 1800, position: "50% 30%" },
  },
  {
    id: "business-canvas",
    title: "Business Canvas",
    logline: "Put your whole business on one page before you spend money on it",
    bullets: ["Define your customer, value proposition and revenue streams", "Build a clear business model before execution", "Validate your idea with a practical 9-step framework"],
    href: "/courses/business-canvas",
    price: "₹499",
    mrp: "₹2,499",
    image: { src: "/images/course-canvas.webp", width: 1800, height: 1800, position: "50% 25%" },
    palette: ember,
  },
  {
    id: "linkedin-growth",
    title: "LinkedIn Playbook",
    logline: "Build your authority on LinkedIn and win B2B clients",
    bullets: ["Foundation and positioning: your ideal client and profile", "Growth and content that brings inbound leads", "Advanced: Sales Navigator, ads and analytics"],
    href: "/courses/linkedin-growth",
    price: "₹1,999",
    mrp: "₹5,499",
    image: { src: "/images/course-linkedin.webp", width: 1800, height: 1800, position: "60% 20%" },
    badge: "7-day money-back",
    palette: rose,
  },
];

/* What Learners Say */
export const reviewsIntro = "An HR consultancy, an agency, an organic farm and a home kitchen. Four learners on what changed for them.";
export const reviews = [
  {
    name: "Rishikesh Mane",
    place: "Pune",
    business: "HR Consultancy",
    avatar: "/images/avatar-rishikesh.webp",
    quote:
      "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth, this isn't just teaching, it's real guidance.",
  },
  {
    name: "Rohan Deshmukh",
    place: "Mumbai",
    business: "Digital Marketing Agency",
    avatar: null,
    quote:
      "The strategies shared in this course are practical and result-oriented. I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective. The Marathi content made it even easier to grasp complex business concepts. Highly recommended for anyone looking to grow their service business!",
  },
  {
    name: "Datta Dhige",
    place: "Chikhli, Buldhana",
    business: "Organic Vegetables",
    avatar: "/images/avatar-datta.webp",
    quote:
      "I have a business of selling organic vegetables. Sagar Sir's course is simple, practical, and easy to understand in Marathi. The real-life examples made everything clear, and applying this knowledge has directly benefited my business. Highly recommended!",
  },
  {
    name: "Vanita Kanade",
    place: "Pune",
    business: "Kitchen (Home Food Preparation)",
    avatar: "/images/avatar-vanita.webp",
    quote:
      "I run a home food business. Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided clear mentorship and direction for growing my business. Heartfelt thanks!",
  },
];

/* Footer */
export const footer = {
  blurb: "Building strong businesses through clarity, discipline, and technology. Empowering entrepreneurs and institutions for sustainable growth.",
};

/* Why Most Small Businesses Stay Small */
export const problem = {
  intro:
    "Most businesses in Maharashtra don't shut down because the owner was lazy. They shut down, or stay at the same turnover for years, because nobody taught the owner the basics.",
  symptoms: [
    { title: "Sales come and go", detail: "Some months are good, others are empty, and you never know why." },
    { title: "Money is stuck, not in hand", detail: "Customers owe you, and suppliers want payment today." },
    { title: "Priced by the shop next door", detail: "Now you work full days for a thin margin." },
    { title: "Everything goes through you", detail: "If you take a week off, the business takes a week off." },
    { title: "Marketing that fizzled out", detail: "You posted on Instagram for a month, nothing happened, you stopped." },
    { title: "No clear next step", detail: "More staff, a loan, a second outlet or better marketing? You can't tell which comes first." },
  ],
  gapTitle: "And when you look for help, it isn't built for you.",
  gap: [
    "You find English courses built for Bengaluru startups, Hindi motivational videos, or blogs that list 50 business ideas without explaining how to run even one.",
    "There is very little practical business teaching in Marathi that starts where you actually are: a small shop, a home kitchen, a service business, a farm, or a job you want to leave.",
  ],
  answer: "That is the gap Sagar works on. You get a method, a worksheet to fill in, and examples from businesses you would recognise in your own town.",
};

/* Case Studies: founders from the podcast "Conversations That Matter" */
export const caseStudiesIntro =
  "Founders Sagar has interviewed on his Marathi podcast, Conversations That Matter, and what their journeys teach a business owner in Maharashtra.";
export const caseStudies = [
  {
    id: "prasad-pradhaan",
    name: "Dr. Prasad Pradhaan",
    role: "Founder",
    episode: "Episode 6",
    before: "₹1 crore company",
    after: "₹1,000 crore company",
    headline: "Scaled a company from ₹1 crore to ₹1,000 crore",
    story: "The conversation is about scale: what it takes to grow a company past its first crore, all the way to ₹1,000 crore, and what has to change in the business at each stage.",
    lesson: "Useful if your business has crossed its first crore and you are wondering what has to change next.",
    href: "/podcast#ep-KmK1s3d32Gc",
    palette: gold,
  },
  {
    id: "atul-shirodkar",
    name: "Atul Shirodkar",
    role: "First-generation entrepreneur",
    episode: "Episode 3",
    before: "Grew up in a slum",
    after: "Real-estate entrepreneur",
    headline: "From a slum to building a real-estate business",
    story: "Atul is a first-generation founder. The journey runs from a slum to real estate, with no family business to start from.",
    lesson: "For anyone who thinks business is only for families that already own one.",
    href: "/podcast#ep-MNBSxvriNJg",
    palette: ember,
  },
  {
    id: "sunil-kulkarni",
    name: "Sunil Kulkarni",
    role: "CEO, Fidel Softech",
    episode: "Episode 4",
    before: "Tech company in India",
    after: "Listed, working with Japan",
    headline: "Built a listed company that does business with Japan",
    story: "Sunil leads Fidel Softech, a listed company. The conversation centres on what it takes to win and keep very demanding clients in Japan.",
    lesson: "For service and technology businesses that want international clients.",
    href: "/podcast#ep-Th8L-mwMXKM",
    palette: silver,
  },
  {
    id: "vinod-jadhav",
    name: "Vinod Jadhav",
    role: "Entrepreneur",
    episode: "On YouTube",
    before: "13 years in a job",
    after: "Own business",
    headline: "Thirteen years in a job, then entrepreneur",
    story: "Vinod spent thirteen years in a job and never let go of the idea of running a business. The episode is about making that switch.",
    lesson: "For anyone in a job right now who is planning the exit.",
    href: "/podcast#ep-WWqDrADNlZE",
    palette: crimson,
  },
  {
    id: "ashish-achlerkar",
    name: "Ashish Achlerkar",
    role: "Entrepreneur in the USA",
    episode: "Episode 2",
    before: "Ahilyanagar",
    after: "Business in the USA",
    headline: "From Nagar to building a business in the USA",
    story: "Ashish's journey runs from Ahilyanagar to building a business in the United States.",
    lesson: "For professionals working outside India who still think about starting something of their own.",
    href: "/podcast#ep-N7OJhneW2BA",
    palette: rose,
  },
];

/* Common Questions */
export const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "Is this really a business course in Marathi?",
    a: "Yes. The lessons are in simple Marathi. Worksheets come in both Marathi and English.",
  },
  {
    q: "I'm not from a business family. Can I still learn how to start a business?",
    a: "Business 1.0 starts from the idea stage and assumes no business background. People running HR consultancies, agencies, home food businesses and organic farms have taken it.",
  },
  {
    q: "How do I access a course after buying?",
    a: "Courses are hosted on course.sagarbabar.com. After payment, log in with the Access Courses button at the top of any page. Business 1.0 comes with lifetime access.",
  },
  {
    q: "Is there a refund?",
    a: "Yes for the LinkedIn Playbook: you have 7 days to ask for your money back. Terms for the other courses are in the refund policy.",
    link: { label: "Read the refund policy", href: "/refund-policy" },
  },
  {
    q: "How does the mentorship work?",
    a: "It runs for six months with six sessions: a four-hour group session plus about twenty minutes one-on-one for each participant, and weekly review calls with Sagar's team. Batches are kept small.",
    link: { label: "See the format and apply", href: "/mentorship" },
  },
  {
    q: "How much time do I need every week?",
    a: "About an hour on most evenings is enough for a course. You can stop and continue whenever the shop is busy, because the lessons are recorded.",
  },
];
