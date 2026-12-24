/* Copy from content/pages/videos.md; titles, order and lengths from the @Sagarbabar_ channel on 22 December 2026.
   Left out until confirmed: the upload schedule, the "MBA, Meet Kirana" video (not found on the channel), and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

export type Video = { id: string; title: string; len: string };

const v = (id: string, title: string, len: string): Video => ({ id, title, len });

const cashFlow = v("2hAYzz3UcIk", "What is cash flow?", "2:02");
const selling = v("6-FNRXdyupA", "Learn how to sell anything to anyone", "6:44");
const marketing = v("1Cf5zZPERnQ", "Marketing that makes customers come to you", "9:27");
const vinod = v("WWqDrADNlZE", "Vinod Jadhav left a 13-year job to build a company", "1:04:12");
const notGrowing = v("9WjnfdR8Kb0", "Why is your business not growing?", "8:04");
const planning = v("rj4yQAEhs3s", "No plan, and the business stalls", "2:37");
const capital = v("K-fVraCjXEY", "Where do you get capital for a business?", "4:23");
const scaling = v("KmK1s3d32Gc", "Dr. Prasad Pradhaan on going from ₹1 crore to ₹1,000 crore", "45:21");
const nibe = v("HAWqseDSg8A", "Ganesh Nibe, from selling sugarcane juice to owning a company", "1:14:12");

export const fifteen = [
  { word: "Capital", video: capital },
  { word: "Planning", video: planning },
  { word: "Cash flow", video: cashFlow },
  { word: "Standing out", video: v("jfGkZgHQ03Y", "How to choose your business niche", "1:46") },
  { word: "Lost passion", video: v("g0F0cjnp9us", "How to face a business failure", "1:39") },
  { word: "No growth", video: v("CMltGb3_MJE", "The mistake that makes a business stagnant", "1:55") },
  { word: "Pivoting", video: v("9t-yYsGzFUE", "What does it mean to pivot your business model?", "0:46") },
  { word: "Upgrading", video: v("6Lem9CaStJ4", "How to manage a business transition", "1:22") },
  { word: "Confidence", video: v("B6ZrwYOZJms", "Low confidence when starting a business?", "1:08") },
  { word: "Marketing", video: v("f-xKEpSIpsw", "The Marathi business owner and marketing", "1:47") },
  { word: "Small mistakes", video: v("2-QnqCBo7Tw", "Why the Tata Nano failed in India", "0:55") },
  { word: "Distraction", video: v("Q44vdcHhuQg", "Getting distracted while running a business?", "1:23") },
  { word: "Pleasing all", video: v("jmLiQaboQ5I", "Is your business really successful?", "0:57") },
  { word: "Technology", video: v("JvMFaenaJ6Q", "Does technology help a business?", "2:28") },
  { word: "Ownership", video: v("EJaYVYnwb7o", "First decide who the business owner is", "2:03") },
];

export const topics = [
  {
    name: "Money",
    note: "For the month when sales look fine and rent day still worries you.",
    videos: [v("MCaxFRY7624", "How to raise capital for your business", "4:35"), capital, cashFlow],
    next: { label: "Write your cash down every day with the worksheet books", href: "/courses/worksheet-books" },
  },
  {
    name: "Sales",
    note: "For owners who would rather do the work than sell it.",
    videos: [selling, v("YbREiVQ-8_0", "A strategy to beat your competitor", "7:01"), v("H4pFpFZRD9I", "Why are Marwari businesses so successful?", "2:30")],
    next: { label: "Go deeper with the Sales & Marketing course", href: "/courses/sales-marketing" },
  },
  {
    name: "Marketing",
    note: "For a good shop that not enough people know about.",
    videos: [marketing, fifteen[9].video, fifteen[3].video],
    next: { label: "Go deeper with the Sales & Marketing course", href: "/courses/sales-marketing" },
  },
  {
    name: "Growth",
    note: "For a business that has stood at the same number for a year.",
    videos: [notGrowing, v("4CLnSkJwGws", "Five skills more useful than an MBA degree", "6:27"), v("84Vhig0wESA", "Five business lessons from the Titan series", "5:18")],
    next: { label: "Put your plan on one page with the Business Canvas course", href: "/courses/business-canvas" },
  },
];

export const founders = [
  { name: "Durgesh Shimpi", line: "Built his own name and brand by the age of 17", video: v("qG7ntVek8ko", "Durgesh Shimpi's story", "53:16") },
  { name: "Saritas Kitchen", line: "A large business built while looking after a home", video: v("D07tsoRSsX4", "The Saritas Kitchen story", "1:10:19") },
  { name: "Vinod Jadhav", line: "Thirteen years in a job, then a brand in Dubai", video: vinod },
  { name: "Pravin Tarde", line: "From film to a ₹100 crore business", video: v("kCdxwQZtofs", "Pravin Tarde on film and business", "1:19:53") },
  { name: "Ganesh Nibe", line: "From selling sugarcane juice to owning a company", video: nibe },
  { name: "Atul Shirodkar", line: "Born in a slum, now in real estate", video: v("MNBSxvriNJg", "Atul Shirodkar's story", "41:40") },
  { name: "Rahul Papal", line: "Ladachi Kulfi and its 650+ outlets", video: v("GsJCCjTZhZg", "Rahul Papal on building Ladachi Kulfi", "42:57") },
  { name: "Saurabh Tapkir", line: "A poultry company that started in a small shed", video: v("ab2rj_SV4BY", "Saurabh Tapkir's poultry business story", "1:17:11") },
  { name: "Sarika Babar", line: "Left an IT job to build a school business", video: v("myxqk0iUkFc", "Sarika Babar on building a school business", "47:42") },
];

export const stages = [
  { name: "Just an idea", tip: "Begin with a founder’s story, to see that it can be done from where you are. Then watch the one on selling, because every business needs someone who is willing to sell.", videos: [vinod, selling] },
  { name: "Under ₹10 lakh", tip: "Start with cash flow. At this stage it matters more to know where your money goes than to learn any trick for growing. Watch the one on selling after that.", videos: [cashFlow, selling] },
  { name: "₹10 lakh to ₹1 crore", tip: "Watch these together with your team. Afterwards, agree on how all of you will speak to customers, so that they hear the same thing from everybody.", videos: [selling, notGrowing] },
  { name: "Above ₹1 crore", tip: "Short videos will help you less now. Listen to long conversations with people who have already crossed the stage you are in.", videos: [scaling, nibe] },
];

export const weeks = [
  { topic: "Money", act: "Spend thirty minutes listing everyone who owes you money, and the date they promised to pay. Then work out what will come in and go out over the next three months.", shop: "The stationery shop owner lists everyone who owes him money. Three schools have still not paid for bulk orders from last term, and he had stopped thinking about them.", video: cashFlow },
  { topic: "Selling", act: "Write down the five questions customers ask most often before they buy, with a truthful answer to each. This list can become your sales script.", shop: "He writes down what customers ask before they buy. He notices that his staff never mention the photocopy and binding service to students who come in for notebooks.", video: selling },
  { topic: "Customers", act: "Call five customers who have not bought from you in a while. Ask them politely why, and write down exactly what they say.", shop: "He calls old customers in the quiet hour after lunch, asks why they stopped coming, and writes their answers down as they say them.", video: marketing },
  { topic: "Review", act: "Look at what you changed in the first three weeks. Keep what worked, and choose one more problem for next month.", shop: "He decides what to work on next: collecting on time, and telling every notebook customer about the binding. He did not need to put any new money into the shop for either of them.", video: planning },
];

export const viFaqs: Faq[] = [
  { q: "Are the Sagar Babar YouTube videos free?", a: "Yes. Everything on the YouTube channel is free to watch, with no sign-up needed." },
  { q: "Are these Marathi business videos fully in Marathi?", a: "Yes. The channel is in Marathi, with some titles and terms in English where business owners commonly use them." },
  {
    q: "Is the course just these videos put together?",
    a: "No. Business 1.0 is a structured course of about 31 lessons across 15 modules, with worksheets, a business canvas template, an Excel cash-flow template and checklists. The free videos cover single topics. The course connects them into one plan.",
    link: { label: "See Business 1.0", href: "/courses/business-1.0" },
  },
  {
    q: "Can I ask a question about a video?",
    a: "You can leave a comment on YouTube. For questions about your own business, the free Growth community on WhatsApp is a better place, since other owners can share what worked for them.",
    link: { label: "Join the community", href: "/growth" },
  },
  {
    q: "Can I suggest a topic for a video?",
    a: "Yes. Write to contact@sagarbabar.com with the problem in two or three lines. Mention your type of business and your city, so the explanation can use an example close to yours.",
  },
  { q: "Can I show these videos in a college or training programme?", a: "For use in an institution, please write to contact@sagarbabar.com first." },
  { q: "Who are these videos for?", a: "Small business owners who want business tips in Marathi, people planning their first business, students who are curious about how real businesses work, and team members whose owner has told them to watch something and say what they think." },
  { q: "How do I find a video on this page?", a: "Drag the wall of posters at the top in any direction, or choose a subject such as Money, Sales or Founders to bring those posters forward. Press a poster and the video plays on this page. The arrows under it take you to the next one in the same subject, and the cross brings you back to where you were." },
  { q: "How long are the videos?", a: "Most lessons in the 15 Problems series take one to two minutes. The other lessons run from about two to ten minutes. The founder conversations are long, from about forty minutes to an hour and twenty minutes, so keep them for a drive or a free evening. Every poster shows its length before you press play." },
  { q: "Do I have to watch the 15 Problems in order?", a: "No. Each one stands on its own, so begin with the problem you have today. If you are planning a new business, start with Capital, Planning and Cash flow. If your shop is already running, No growth, Marketing and Ownership are good ones to discuss with your family or your partner." },
  { q: "Which video should I watch first?", a: "If money is tight, watch the one on cash flow. If sales are slow, watch the one on selling. If you have no business yet, begin with a founder’s story. The four posters under What to Watch First give you two videos for your stage." },
  { q: "Are the short reels on Instagram the same as these videos?", a: "No. The reels at @sagarbabar are under a minute and are mostly reminders about money, mistakes and mindset. If one of them interests you, look for the same topic here or on YouTube, where it is explained properly." },
  { q: "Can watching videos replace a course?", a: "For one small problem, a video is often enough. When you want to go from an idea to a working business in the right order, with worksheets to fill in, a course will save you time." },
  { q: "How do I remember what I watched?", a: "Write one sentence about your own business while you watch, and act on it within a week. Keep a short list of the videos that helped you, and watch them again after six months." },
  { q: "Can I share these videos with my staff or my WhatsApp group?", a: "Yes, please share them. For staff, it helps to send one video at a time and talk about it the next morning. If you send five together, nobody will watch them." },
];
