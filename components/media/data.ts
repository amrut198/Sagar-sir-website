/* Copy from content/pages/media.md. Guest interviews were found on YouTube on 22 December 2026; titles are translated, dates and lengths are YouTube's.
   Left out until confirmed: the Marathi bio, "Top 100 Impact Leader", the Clara Global School title, Hindi interviews, interview lengths and the learner-contact process. */
import type { Faq } from "@/components/course-page/types";
import type { Video } from "@/components/videos/data";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";

export const bios = [
  { name: "One line", use: "For event anchors", text: "Sagar Babar, co-founder of Comsense Technologies and a Marathi business coach who has mentored 5,000+ learners and entrepreneurs." },
  {
    name: "Short",
    use: "For news items, event listings and social posts",
    text: "Sagar Babar is a Marathi entrepreneurship and business coach, who also leads Comsense Technologies, the AI and data company he co-founded, and heads AI and IT at MEDC. A former IBM professional, he teaches owners across Maharashtra how to start and grow a business, in Marathi.",
  },
  {
    name: "Long",
    use: "For features, show notes and printed programmes",
    text: "Sagar Babar grew up in Junnar, Pune district, and studied BCS and MCS at Pune University. His IBM years took him to the USA and the UK for about a decade, and IBM sponsored his Executive MBA at Steinbeis in Germany. In 2014 he and a group of former IBM professionals founded Comsense Technologies, a data and AI company with 100+ clients in five countries. He heads AI and IT at MEDC, is a TiE Pune charter member, and co-convenes the Global Entrepreneurs Forum. He teaches business in simple Marathi to 5,000+ learners and hosts the Marathi podcast Conversations That Matter.",
  },
];

export const kitZip = "/press/sagar-babar-press-kit.zip";
export const kitPhotos = [
  { name: "On stage", alt: "Sagar Babar with a microphone on stage at an MEDC event", img: "/images/course-s1.webp", file: "/press/sagar-babar-on-stage.jpg", pos: "20% 20%", span: "col-span-2 lg:col-span-7" },
  { name: "Portrait", alt: "Portrait of Sagar Babar in a light blue blazer", img: "/images/sagar-about.webp", file: "/press/sagar-babar-portrait.jpg", pos: "50% 20%", span: "col-span-2 sm:col-span-1 lg:col-span-5" },
  { name: "At the office", alt: "Sagar Babar at the Comsense office", img: "/images/sagar-office-team.webp", file: "/press/sagar-babar-office.jpg", pos: "35% 20%", span: "col-span-2 sm:col-span-1 lg:col-span-5" },
  { name: "Seated", alt: "Sagar Babar seated by a window above the city", img: "/images/sagar-lounge.webp", file: "/press/sagar-babar-seated.jpg", pos: "30% 30%", span: "col-span-2 lg:col-span-7" },
];
export const kitLogos = [
  { name: "Logo, white", file: "/logo-white.png" },
  { name: "Logo, black", file: "/logo-black.png" },
];

export const facts: { word: string; note: string; palette: Palette; items: { k: string; v: string }[] }[] = [
  {
    word: "Print it",
    note: "Confirmed and safe to publish.",
    palette: silver,
    items: [
      { k: "Name", v: "Sagar Babar, with one b in the middle. “Babbar” is a common mistake." },
      { k: "Education", v: "BCS and MCS, Pune University. Executive MBA, Steinbeis, Germany, sponsored by IBM." },
      { k: "IBM", v: "About a decade, based in the USA and the UK." },
      { k: "Comsense Technologies", v: "Co-founded in 2014. President and Chief AI Officer. 100+ clients in India, the USA, Germany, Singapore and South Africa." },
      { k: "Roles", v: "Head of AI and IT at MEDC. Charter member of TiE Pune. Co-convenor of the Global Entrepreneurs Forum." },
      { k: "Speaker", v: "TEDxPune, TiECon Pune 2025 and MachineCon Singapore 2019." },
      { k: "Business 1.0", v: "1,698 enrolled in December 2026. Price ₹999." },
      { k: "Instagram", v: "2.5 lakh+ followers at @sagarbabar." },
    ],
  },
  {
    word: "Say who said it",
    note: "Our own figures. Write “according to his team”.",
    palette: gold,
    items: [
      { k: "5,000+", v: "Learners and entrepreneurs mentored." },
      { k: "200M+", v: "Views across platforms." },
      { k: "100+", v: "Talks and speaking platforms." },
    ],
  },
  {
    word: "Leave it out",
    note: "Wrong, or nobody can verify it.",
    palette: crimson,
    items: [
      { k: "The wrong forum", v: "The forum he co-convenes is the Global Entrepreneurs Forum. People sometimes confuse it with the World Economic Forum." },
      { k: "“Author of a business book”", v: "He has not written one. In 2003 he co-wrote computer science textbooks for postgraduate students." },
      { k: "“India’s best”", v: "We do not use superlatives and cannot verify them." },
      { k: "Learner incomes", v: "No income figures have been published." },
    ],
  },
];

export const shows: { show: string; line: string; when: string; video: Video }[] = [
  { show: "American Bhau Podcast", line: "Why he left a job abroad and started his company in India", when: "May 2026", video: { id: "WpoJoglWfZI", title: "Sagar Babar on the American Bhau Podcast", len: "1:05:58" } },
  { show: "Gappa Katta", line: "How AI will change business", when: "October 2026", video: { id: "vWgd3jql3Lw", title: "Sagar Babar on Gappa Katta", len: "1:06:27" } },
  { show: "Rajmanch", line: "Business ideas, funding and social media", when: "December 2025", video: { id: "zS28qxtzMWA", title: "Sagar Babar on Rajmanch", len: "1:07:55" } },
  { show: "Saurabh Bhosale Show", line: "Leadership and entrepreneurship", when: "March 2024", video: { id: "C2bfoaNwq7A", title: "Sagar Babar on the Saurabh Bhosale Show", len: "1:15:49" } },
  { show: "TEDxPune", line: "MBA, Meet Kirana", when: "Talk", video: { id: "seVMcaoQ5JA", title: "Sagar Babar at TEDxPune", len: "12:00" } },
];

export const stories: { title: string; tag: string; text: string; img: string; pos: string; palette: Palette }[] = [
  { title: "From Junnar to Five Countries", tag: "Profile", text: "A graduate from a taluka town works with IBM abroad, then starts a company with old colleagues.", img: "/images/sagar-office-team.webp", pos: "30% 15%", palette: crimson },
  { title: "Commerce, in the Language You Think In", tag: "Education", text: "Most business courses are in English. What changes when a shop owner learns cash flow in Marathi?", img: "/images/gallery/satara-02.webp", pos: "50% 60%", palette: ember },
  { title: "What Can AI Do for a Kirana Shop?", tag: "Technology", text: "His company works in AI. His learners run small shops. Which tools are useful, and which can wait?", img: "/images/videos/seVMcaoQ5JA.webp", pos: "50% 30%", palette: silver },
  { title: "The Resignation Letter", tag: "Work", text: "He moved from IBM to his own company. Podcast guest Vinod Jadhav left a job after 13 years.", img: "/images/sagar-lounge.webp", pos: "22% 30%", palette: rose },
  { title: "What Policy Misses About Small Owners", tag: "Economy", text: "He works with MEDC, TiE Pune and GEF, and with owners one by one.", img: "/images/course-s1.webp", pos: "20% 20%", palette: gold },
  { title: "Business Lessons From Shivaji Maharaj’s Forts", tag: "History", text: "Planning, logistics and leadership, from his podcast episode with Prathmesh Rane.", img: "/images/videos/fort-talk.webp", pos: "50% 40%", palette: ember },
];

export const questions = [
  { on: "On his own path", q: "What did you have to learn again when you left a corporate career to co-found a company?" },
  { on: "On teaching", q: "Why teach in Marathi, when most business content is in English?" },
  { on: "On money", q: "Why do profitable small businesses run out of cash?" },
  { on: "On the future", q: "What can AI do for a small shop today, and what is overhyped?" },
  { on: "On his own path", q: "How did a group of former IBM professionals decide who would do what in 2014?" },
  { on: "On teaching", q: "What stops most owners between ₹10 lakh and ₹1 crore?" },
  { on: "On money", q: "How should an owner choose between a bank loan and a scheme like CMEGP or Mudra?" },
  { on: "On teaching", q: "Business 1.0 talks about reaching ₹2 crore. Is that realistic for everyone?" },
  { on: "On the future", q: "What should colleges in Maharashtra change about teaching entrepreneurship?" },
];

export const comments = [
  "Starting and growing a small business in Maharashtra",
  "Business education in Marathi",
  "Cash flow, pricing and sales in MSMEs",
  "Moving from a job to a business",
  "AI for small businesses",
  "Government schemes, from the owner’s side",
  "Building a company with clients in several countries",
];

export const promises = [
  { head: "Marathi or English", text: "He can answer written questions by email, talk on the phone or a video call, record in your studio, or go live. Studios in Pune are the easiest to schedule. For other cities, tell us the address and we will see what is possible." },
  { head: "If we find a mistake", text: "We will write to you with the correct fact and where it comes from. We will not ask you to change your opinion, your analysis or your criticism." },
  { head: "Short on time?", text: "A short written comment is usually quicker to arrange than a recorded interview. For breaking news, give us as much notice as you can and tell us the exact deadline." },
  { head: "Podcast hosts", text: "Send us the name of the show, links to two recent episodes, the topic you have in mind and how you record. Shows for business owners, students or Marathi listeners suit him best." },
];

export const meFaqs: Faq[] = [
  { q: "How do I send a media enquiry?", a: "Email contact@sagarbabar.com with “Media:” and the name of your publication or show in the subject. Tell us the topic, the format and your deadline." },
  { q: "How should his name be spelled?", a: "Sagar Babar, with one b in the middle. In Marathi it is सागर बाबर. Some published titles say “Babbar”, which is wrong." },
  { q: "Can I use the photos on this website?", a: "Yes, the press kit photos, with the credit “Photo: Sagar Babar”. Photos from the gallery need permission first, because other people are in them.", link: { label: "Ask for a photo", href: "/contact" } },
  { q: "Do you need to approve the article before it is published?", a: "No. We may ask to check facts and figures about his companies or courses, to avoid errors." },
  { q: "I need a bio of a different length. What should I do?", a: "Ask us and we will write it. Please do not cut the bio in a way that drops important facts, and do not mix in details from older profiles." },
  { q: "I am not sure about a detail. Can you check it?", a: "Yes. Write to us before you publish and we will check it." },
  { q: "Can he speak at our event?", a: "Yes, you can ask. The speaking page has his talks, formats and a request form.", link: { label: "See his talks", href: "/speaking" } },
  { q: "Which bio should I use?", a: "The one line is for anchors who need to introduce him. The short one suits news items, event listings and social posts. Use the long one for a feature, for podcast notes or in a printed programme." },
  { q: "Which numbers need “according to his team”?", a: "The 5,000+ learners, the 200M+ views and the 100+ talks are our own figures, so please say where they come from. The other facts in the first list can be printed as they are." },
  { q: "Can I ask him about something outside this list?", a: "Yes, send it to us. If he does not know the subject well enough to be useful to your readers, we will say so." },
  { q: "Will you send answers in advance?", a: "No. We can look at your questions beforehand so that he comes prepared, but he answers them in the interview itself." },
  { q: "Do you have any newspaper or TV coverage to share?", a: "We are putting that list together. Until then, the interviews on this page are the best way to see how he speaks and what he talks about." },
];
