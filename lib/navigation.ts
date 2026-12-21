import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  BookA,
  BookUser,
  Boxes,
  Brain,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  CirclePlay,
  ClipboardCheck,
  Compass,
  Crown,
  Factory,
  HandCoins,
  HandHeart,
  HeartHandshake,
  Images,
  Landmark,
  LayoutDashboard,
  LayoutGrid,
  LibraryBig,
  Lightbulb,
  Mail,
  MapPin,
  MapPinned,
  Megaphone,
  MessageCircleHeart,
  Mic,
  NotebookPen,
  PenLine,
  Presentation,
  Rocket,
  Signpost,
  Sparkle,
  Sprout,
  Stethoscope,
  Store,
  TrendingUp,
  Tv,
  UserRoundCheck,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";

export const ACCESS_COURSES_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

// Pages that exist only once Sagar confirms them (newsletter, workshops, ventures...).
export const SHOW_CONDITIONAL_PAGES = false;

export type Tone = "rose" | "amber" | "emerald" | "sky" | "violet" | "orange" | "blue" | "pink" | "teal" | "lime" | "slate" | "red";

export type NavLink = {
  href: string;
  name: string;
  description: string;
  icon: LucideIcon;
  tone: Tone;
  conditional?: boolean;
};

export type NavColumn = { label: string; links: NavLink[] };

export type NavMenu = {
  label: string;
  href?: string;
  columns?: NavColumn[];
};

const visible = (links: NavLink[]) => links.filter((l) => SHOW_CONDITIONAL_PAGES || !l.conditional);

const col = (label: string, links: NavLink[]): NavColumn => ({ label, links: visible(links) });

export const headerMenus: NavMenu[] = [
  {
    label: "Courses",
    columns: [
      col("Courses in Marathi", [
        { href: "/courses/business-1.0", name: "Business 1.0", description: "From zero to a ₹2 Cr business (₹999)", icon: Rocket, tone: "rose" },
        { href: "/courses/sales-marketing", name: "Sales & Marketing", description: "Sell better and get more customers", icon: TrendingUp, tone: "amber" },
        { href: "/courses/business-canvas", name: "Business Canvas", description: "Plan your business model on one page", icon: LayoutDashboard, tone: "sky" },
      ]),
      col("Grow faster", [
        { href: "/courses/linkedin-growth", name: "LinkedIn Playbook", description: "Build authority and B2B leads", icon: BriefcaseBusiness, tone: "blue" },
        { href: "/courses/ultimate-business-bundle", name: "Ultimate Bundle", description: "All 3 business courses, best value", icon: Boxes, tone: "violet" },
        { href: "/courses/worksheet-books", name: "Worksheet Books", description: "Printed workbooks for the courses", icon: NotebookPen, tone: "emerald" },
      ]),
      col("Not sure?", [
        { href: "/courses/which-course", name: "Which course is right for me?", description: "A quick guide by stage and problem", icon: Compass, tone: "orange" },
        { href: "/courses", name: "All courses", description: "Compare every course and price", icon: LibraryBig, tone: "slate" },
      ]),
    ],
  },
  {
    label: "Programs",
    columns: [
      col("Programs", [
        { href: "/mentorship", name: "6-Month Mentorship", description: "A guided batch with Sagar and his team", icon: HeartHandshake, tone: "rose" },
        { href: "/growth", name: "Growth Community", description: "Free WhatsApp group for owners", icon: MessageCircleHeart, tone: "emerald" },
        { href: "/workshops", name: "Workshops", description: "Offline business sessions", icon: Presentation, tone: "amber", conditional: true },
        { href: "/programs", name: "All programs", description: "Courses vs programs, explained", icon: LayoutGrid, tone: "slate" },
      ]),
      col("Business coaching", [
        { href: "/business-coach", name: "Marathi Business Coach", description: "How Sagar works with owners", icon: UserRoundCheck, tone: "red" },
        { href: "/business-coach/pune", name: "Business Coach in Pune", description: "Coaching for Pune businesses", icon: MapPin, tone: "orange" },
        { href: "/case-studies", name: "Case studies", description: "Real Marathi businesses, real results", icon: ClipboardCheck, tone: "teal" },
      ]),
      col("Coaching for you", [
        { href: "/business-coach-for-women", name: "Women entrepreneurs", description: "Home and women-led businesses", icon: HandHeart, tone: "pink" },
        { href: "/business-coach-for-msme", name: "MSMEs", description: "Systems, team and cash flow at scale", icon: Factory, tone: "sky" },
        { href: "/business-coach-for-startups", name: "Startups", description: "Validate, launch and grow", icon: Sprout, tone: "lime" },
      ]),
    ],
  },
  {
    label: "Learn",
    columns: [
      col("By topic", [
        { href: "/topics/startup", name: "Startup", description: "Validate an idea and launch", icon: Lightbulb, tone: "amber" },
        { href: "/topics/sales", name: "Sales", description: "Close more deals, every week", icon: HandCoins, tone: "emerald" },
        { href: "/topics/marketing", name: "Marketing", description: "Get found by local customers", icon: Megaphone, tone: "orange" },
        { href: "/topics/finance", name: "Finance & cash flow", description: "Pricing, profit and cash in hand", icon: Wallet, tone: "teal" },
        { href: "/topics/team", name: "Team", description: "Hire, train and keep people", icon: Users, tone: "sky" },
        { href: "/topics/operations", name: "Operations", description: "Systems so it runs without you", icon: Workflow, tone: "slate" },
        { href: "/topics/mindset", name: "Mindset", description: "Decisions, focus and resilience", icon: Brain, tone: "violet" },
      ]),
      col("By stage", [
        { href: "/stages/idea-stage", name: "Idea stage", description: "Test demand before you spend", icon: Sparkle, tone: "amber" },
        { href: "/stages/0-to-10-lakh", name: "₹0 to ₹10 lakh", description: "First customers and steady sales", icon: Sprout, tone: "lime" },
        { href: "/stages/10-lakh-to-1-crore", name: "₹10 lakh to ₹1 crore", description: "Hire, delegate, fix cash flow", icon: TrendingUp, tone: "emerald" },
        { href: "/stages/1-to-2-crore", name: "₹1 to ₹2 crore", description: "Systems, managers and margins", icon: ChartColumnIncreasing, tone: "sky" },
        { href: "/stages/2-to-10-crore", name: "₹2 to ₹10 crore", description: "Build a second line of leaders", icon: Building2, tone: "blue" },
        { href: "/stages/10-crore-plus", name: "₹10 crore+", description: "Scale, structure and expansion", icon: Crown, tone: "violet" },
      ]),
      col("Get started", [
        { href: "/start-here", name: "Start here", description: "Find the right first step", icon: Signpost, tone: "rose" },
        { href: "/business-ideas", name: "Business ideas", description: "Ideas with costs and licences", icon: Lightbulb, tone: "amber" },
        { href: "/problems", name: "Business problems", description: "Fixes for sales, cash and team", icon: Stethoscope, tone: "red" },
        { href: "/sectors", name: "Sector playbooks", description: "Growth guides by industry", icon: Store, tone: "orange" },
      ]),
      col("Schemes & paperwork", [
        { href: "/schemes", name: "Government schemes", description: "CMEGP, PMEGP, Mudra and more", icon: Landmark, tone: "emerald" },
        { href: "/licences", name: "Licences", description: "Udyam, GST, Shop Act, FSSAI", icon: BadgeCheck, tone: "sky" },
        { href: "/schemes/dic", name: "DIC directory", description: "District Industries Centres", icon: MapPinned, tone: "teal" },
        { href: "/glossary", name: "Business glossary", description: "Business terms in Marathi", icon: BookA, tone: "violet" },
      ]),
    ],
  },
  { label: "Free Tools", href: "/tools" },
  { label: "Podcast", href: "/podcast" },
  {
    label: "About",
    columns: [
      col("Sagar Babar", [
        { href: "/about", name: "My Story", description: "From Junnar to IBM to Comsense", icon: BookUser, tone: "rose" },
        { href: "/case-studies", name: "Case studies", description: "Real Marathi businesses", icon: ClipboardCheck, tone: "teal" },
        { href: "/media", name: "Media", description: "Press, interviews and recognition", icon: Tv, tone: "pink" },
      ]),
      col("Work with Sagar", [
        { href: "/speaking", name: "Speaking", description: "Book Sagar for your event", icon: Mic, tone: "violet" },
        { href: "/events", name: "Events", description: "Meetups and workshops", icon: CalendarDays, tone: "orange" },
        { href: "/contact", name: "Contact", description: "Email and WhatsApp", icon: Mail, tone: "slate" },
      ]),
      col("Read & watch", [
        { href: "/blogs", name: "Blog", description: "Lessons from founders", icon: PenLine, tone: "sky" },
        { href: "/videos", name: "Videos", description: "Marathi business videos", icon: CirclePlay, tone: "red" },
        { href: "/gallery", name: "Gallery", description: "Photos from events and talks", icon: Images, tone: "amber" },
      ]),
    ],
  },
];

export type FooterGroup = { group: string; items: { title: string; href: string; conditional?: boolean }[] };

const items = (list: FooterGroup["items"]) => list.filter((i) => SHOW_CONDITIONAL_PAGES || !i.conditional);

export const footerGroups: FooterGroup[] = [
  {
    group: "Courses",
    items: items([
      { title: "Business 1.0", href: "/courses/business-1.0" },
      { title: "Sales & Marketing", href: "/courses/sales-marketing" },
      { title: "Business Canvas", href: "/courses/business-canvas" },
      { title: "LinkedIn Playbook", href: "/courses/linkedin-growth" },
      { title: "Ultimate Bundle", href: "/courses/ultimate-business-bundle" },
      { title: "Mentorship", href: "/mentorship" },
      { title: "Free Masterclass", href: "/masterclass" },
      { title: "Growth Community", href: "/growth" },
    ]),
  },
  {
    group: "Learn",
    items: items([
      { title: "Start Here", href: "/start-here" },
      { title: "Business Ideas", href: "/business-ideas" },
      { title: "Government Schemes", href: "/schemes" },
      { title: "Licences", href: "/licences" },
      { title: "Business Problems", href: "/problems" },
      { title: "AI for Business", href: "/topics/ai-for-business" },
      { title: "Free Tools", href: "/tools" },
      { title: "Templates & PDFs", href: "/templates" },
    ]),
  },
  {
    group: "Company",
    items: items([
      { title: "My Story", href: "/about" },
      { title: "Case Studies", href: "/case-studies" },
      { title: "Speaking", href: "/speaking" },
      { title: "Podcast", href: "/podcast" },
      { title: "Blog", href: "/blogs" },
      { title: "Contact", href: "/contact" },
    ]),
  },
  {
    group: "Legal",
    items: items([
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms & Conditions", href: "/terms-conditions" },
      { title: "Refund Policy", href: "/refund-policy" },
      { title: "Disclaimer", href: "/disclaimer" },
      { title: "AI Policy", href: "/ai-policy" },
    ]),
  },
];

export const socialLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@Sagarbabar_" },
  { label: "Instagram", href: "https://www.instagram.com/sagarbabar/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sagarbabar/" },
  { label: "Facebook", href: "https://www.facebook.com/sagarbabar2040/" },
  { label: "Threads", href: "https://www.threads.com/@sagarbabar" },
] as const;
