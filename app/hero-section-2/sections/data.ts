export type Palette = { from: string; via: string; to: string; accent: string };

export const crimson: Palette = { from: "#24060b", via: "#6e0d1d", to: "#09070a", accent: "#ff3d5a" };
export const amber: Palette = { from: "#1c1003", via: "#6b3c06", to: "#0a0806", accent: "#ffb547" };
export const ocean: Palette = { from: "#04121f", via: "#0f4c6e", to: "#05080d", accent: "#4cc9ff" };
export const violet: Palette = { from: "#120822", via: "#3d1a6e", to: "#07060c", accent: "#b98bff" };
export const jade: Palette = { from: "#03150f", via: "#0d5a40", to: "#050a08", accent: "#46e3a8" };

export const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

export type SectionId = "excellence" | "about" | "expertise" | "help" | "stage" | "framework" | "courses" | "audience" | "reviews";

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  excellence: { nav: "Excellence", card: "Trusted Excellence", meta: "5 Credentials", palette: crimson },
  about: { nav: "About", card: "About Sagar", meta: "The Pilot • Impact Leader", palette: violet },
  expertise: { nav: "Expertise", card: "Multi-Dimensional Expertise", meta: "4 Seasons", palette: amber },
  help: { nav: "How I Help", card: "How I Help", meta: "Top 3 Pillars", palette: jade },
  stage: { nav: "Recognition", card: "A Legacy of Global Recognition", meta: "Sharing the stage", palette: crimson },
  framework: { nav: "Framework", card: "Sagar Babar Course", meta: "Featured Framework", palette: violet },
  courses: { nav: "Courses", card: "Our Courses", meta: "5 Originals", palette: crimson },
  audience: { nav: "Who I Work With", card: "Who I Work With", meta: "3 Pathways", palette: ocean },
  reviews: { nav: "Reviews", card: "What Learners Say", meta: "Real experiences", palette: amber },
};

/* Trusted Excellence */
export const excellence = [
  { title: "Top 100 Impact Leader", sub: "Recognised for impact", palette: crimson },
  { title: "President, and Chief AI Officer", sub: "Comsense Technologies", palette: violet },
  { title: "5000+ Learners Enrolled", sub: "Across all courses", palette: amber },
  { title: "200M+ Professional Reach", sub: "Across platforms", palette: ocean },
  { title: "Only Marathi SME Business Coach", sub: "In simple Marathi", palette: jade },
];

/* About Sagar */
export const about = {
  badge: { title: "Impact Leader", sub: "Top 100 - 2021" },
  image: { src: "/images/sagar-sb3.png", width: 641, height: 486, alt: "Sagar Babar" },
  paragraphs: [
    "Sagar Babar is a technology-driven entrepreneur, strategic business mentor, and Chief AI Officer at Comsense Technologies, leading innovation and long-term business strategy.",
    "He works with entrepreneurs to enable sustainable growth through clarity, systems, and execution.",
  ],
  counters: [
    { value: 5000, suffix: "+", label: "Students Mentored" },
    { value: 100, suffix: "+", label: "Speaking Platforms" },
    { value: 200, suffix: "M+", label: "Digital Views" },
  ],
  quote: "Entrepreneurship is not about speed or scale alone — it is about building businesses that last.",
  quoteBy: "As said by Sagar Sir",
};

/* Multi-Dimensional Expertise */
export const expertise = [
  {
    number: 1,
    title: "Entrepreneur",
    description: "CEO of multiple ventures with real-world business-building experience.",
    detail:
      "As President and Chief AI Officer at Comsense Technologies, Sagar leads innovation and long-term business strategy — bringing hands-on experience of building and running ventures into everything he teaches.",
    highlights: ["CEO of multiple ventures", "President & Chief AI Officer", "Technology-driven growth"],
    palette: crimson,
  },
  {
    number: 2,
    title: "Business Coach",
    description: "Guides founders on fundamentals, funding, and growth.",
    detail:
      "As the only Marathi SME Business Coach, he helps founders bring structure to growing businesses — clear fundamentals, sound funding decisions and systems built for sustainable growth, explained in simple Marathi.",
    highlights: ["Only Marathi SME Business Coach", "1-on-1 mentorship", "Fundamentals · Funding · Growth"],
    palette: amber,
  },
  {
    number: 3,
    title: "Educator",
    description: "Mentored 5,000+ entrepreneurs in practical business skills.",
    detail:
      "Through structured courses like Business 1.0, Sales & Marketing, Business Canvas and LinkedIn Growth, he turns real enterprise experience into practical, step-by-step learning that entrepreneurs apply directly to their businesses.",
    highlights: ["5,000+ learners enrolled", "5 structured courses", "Taught in simple Marathi"],
    palette: jade,
  },
  {
    number: 4,
    title: "Speaker",
    description: "Delivered 100+ talks on leadership and growth.",
    detail:
      "Recognised as a Top 100 Impact Leader (2021), Sagar has shared the stage with world-renowned leaders and carries his message on leadership, entrepreneurship and growth to a professional reach of 200M+.",
    highlights: ["100+ talks delivered", "Top 100 Impact Leader · 2021", "200M+ professional reach"],
    palette: ocean,
  },
];

/* How I Help */
export const help = [
  { title: "Entrepreneurial Mindset", description: "Enabling structured and sustainable growth across entrepreneurship and education.", palette: crimson },
  { title: "Business Fundamentals", description: "Helping individuals and institutions bridge ideas with real-world application through practical learning and mentoring.", palette: amber },
  { title: "Disciplined Execution", description: "Collaborating with academia and industry to build resilient enterprises and future-ready talent.", palette: jade },
];

/* A Legacy of Global Recognition (from the live site's hero carousel) */
export const stage = {
  title: "A Legacy of Global Recognition",
  sub: "Sharing the Stage with World-Renowned Leaders",
  moments: [
    { src: "/images/fadnavis-banner.png", width: 1896, height: 830, alt: "Sagar Babar on stage with Shri Devendra Fadnavis", caption: "With Shri Devendra Fadnavis" },
    { src: "/images/hero-will-smith.jpg", width: 1896, height: 830, alt: "Sagar Babar with Will Smith", caption: "With Will Smith" },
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
  cta: { label: "Explore the Course", href: "/all-courses" },
};

/* Who I Work With */
export const audienceIntro =
  "From aspiring entrepreneurs to established institutions, I provide structured pathways for sustainable growth and success.";
export const audience = [
  {
    title: "Students, Aspiring Entrepreneurs & Startups",
    tagline: "Building the Right Foundation Early",
    approach: "Introducing entrepreneurship as a skill and responsibility, not just an idea",
    palette: jade,
  },
  {
    title: "Small Business Owners & Entrepreneurs",
    tagline: "Bringing Structure to Growing Businesses",
    approach: "Applying the Sagar Babar Course to live business challenges",
    palette: amber,
  },
  {
    title: "Institutions, Academia & Ecosystem Partners",
    tagline: "Build Entrepreneurial Capacity at Scale",
    approach: "Designing structured entrepreneurship programs based on the Sagar Babar Course",
    palette: ocean,
  },
];

/* Our Courses */
export const coursesIntro =
  "These courses are developed from real entrepreneurial and enterprise experience, refined through engagement with market leaders, experts, and institutions. Each course addresses a specific stage of the entrepreneurial and business journey.";
export type Course = {
  id: string;
  title: string;
  logline: string;
  bullets: string[];
  href: string;
  palette: Palette;
  image?: { src: string; width: number; height: number };
};
export const courses: Course[] = [
  {
    id: "business-1",
    title: "Business 1.0",
    logline: "Build a structured business from idea to ₹2 Crore revenue",
    bullets: ["Learn step-by-step business setup foundations", "Clear understanding of finance, operations & systems", "Frameworks to scale business sustainably"],
    href: "/courses/business-1.0",
    palette: crimson,
    image: { src: "/images/course-s1.png", width: 1896, height: 830 },
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing",
    logline: "Master practical sales and marketing strategies that drive revenue",
    bullets: ["Build predictable customer acquisition systems", "Understand channels, funnels, and customer psychology", "Boost conversions with actionable frameworks"],
    href: "/courses/sales-marketing",
    palette: amber,
    image: { src: "/images/course-s3.png", width: 1895, height: 830 },
  },
  {
    id: "ultimate-bundle",
    title: "Ultimate Bundle",
    logline: "Complete business learning pathway — All core modules together",
    bullets: ["Integrates Business 1.0, Sales & Marketing and more", "Structured progression from startup basics to growth", "Best value path for serious business learners"],
    href: "/courses/ultimate-business-bundle",
    palette: violet,
    image: { src: "/images/course-s4.png", width: 1895, height: 830 },
  },
  {
    id: "business-canvas",
    title: "Business Canvas",
    logline: "Design your business model with clarity — Turn your idea into a structured plan",
    bullets: ["Define your customer, value proposition & revenue streams", "Build a clear business model before execution", "Validate your idea with a practical 9-step framework"],
    href: "/courses/business-canvas",
    palette: jade,
  },
  {
    id: "linkedin-growth",
    title: "LinkedIn Growth",
    logline: "Build a powerful personal brand and generate consistent B2B leads",
    bullets: ["Profile optimization for maximum visibility and authority", "Content strategies that drive engagement and inbound leads", "Network growth and relationship building frameworks"],
    href: "/courses/linkedin-growth",
    palette: ocean,
  },
];

/* What Learners Say */
export const reviewsIntro = "Real experiences from entrepreneurs who transformed their businesses through structured learning";
export const reviews = [
  {
    name: "Rishikesh Mane",
    place: "Pune",
    business: "HR Consultancy",
    avatar: "/images/avatar-rishikesh.png",
    quote:
      "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth—this isn't just teaching, it's real guidance.",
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
    avatar: "/images/avatar-datta.png",
    quote:
      "I have a business of selling organic vegetables. Sagar Sir's course is simple, practical, and easy to understand in Marathi. The real-life examples made everything clear, and applying this knowledge has directly benefited my business. Highly recommended!",
  },
  {
    name: "Vanita Kanade",
    place: "Pune",
    business: "Kitchen (Home Food Preparation)",
    avatar: "/images/avatar-vanita.png",
    quote:
      "I run a home food business. Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided clear mentorship and direction for growing my business. Heartfelt thanks!",
  },
];

/* Footer */
export const footer = {
  blurb: "Building strong businesses through clarity, discipline, and technology. Empowering entrepreneurs and institutions for sustainable growth.",
  links: [
    { label: "About Me", href: "/about" },
    { label: "Courses", href: "/all-courses" },
    { label: "Blogs", href: "/blogs" },
    { label: "Resources", href: "/resources" },
    { label: "Mentorship", href: "/mentorship" },
    { label: "Growth Community", href: "/growth" },
    { label: "Access Courses", href: ACCESS_URL, external: true },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  quote: "Entrepreneurship is not about speed or scale alone - it is about building businesses that last.",
  quoteBy: "As said by Sagar Sir",
};
