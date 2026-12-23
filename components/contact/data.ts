/* Copy from content/pages/contact.md. Items still marked [TO VALIDATE] there are left out. */

export const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

export const topics = [
  { id: "course", label: "Course support", subject: "Course support: [course name]" },
  { id: "which", label: "Which course to buy", subject: "Which course: [your stage of business]" },
  { id: "mentorship", label: "Mentorship", subject: "Mentorship: question" },
  { id: "institution", label: "Institution Program", subject: "Institution: [your organisation]" },
  { id: "speaking", label: "Speaking", subject: "Speaking: [event name, date, city]" },
  { id: "media", label: "Media", subject: "Media: [publication or show]" },
  { id: "partnership", label: "Partnership", subject: "Partnership: [brand name]" },
  { id: "podcast", label: "Podcast guest", subject: "Podcast guest: [name]" },
  { id: "other", label: "Other", subject: "Short description of the topic" },
] as const;

export type TopicId = (typeof topics)[number]["id"];

export const courseNames = ["Business 1.0", "Sales & Marketing", "Business Canvas", "LinkedIn Playbook", "Ultimate Business Bundle"];

export const routes: { question: string; place: string; href?: string; subject: string }[] = [
  { question: "I paid but cannot open my course", place: "Email", subject: "Course support: [course name]" },
  { question: "I want to know which course to buy", place: "Courses page", href: "/courses", subject: "No email needed" },
  { question: "I want to join the mentorship batch", place: "Email", subject: "Mentorship: question" },
  { question: "I represent a college or organisation", place: "Email", subject: "Institution: [your organisation]" },
  { question: "I want Sagar to speak at an event", place: "Email", subject: "Speaking: [event name, date, city]" },
  { question: "I am a journalist or podcast host", place: "Email", subject: "Media: [publication or show]" },
  { question: "I want to collaborate or sponsor", place: "Email", subject: "Partnership: [brand name]" },
  { question: "I want to suggest a podcast guest", place: "Email", subject: "Podcast guest: [name]" },
  { question: "Something else", place: "Email", subject: "Short description of the topic" },
];

export const answersDirectly = [
  "Course access, login and payment questions for courses on course.sagarbabar.com",
  "Which course suits your stage of business",
  "Mentorship batch dates, the application process and fees",
];

export const goesToSagar = [
  "Speaking invitations, after the team checks the date and the basic details",
  "Institution Program discussions with colleges and organisations",
  "Media interviews and podcast guest requests",
  "Partnership proposals that fit the work he does",
];

export const include: { id: string; label: string; items: string[]; note?: string }[] = [
  {
    id: "course",
    label: "Course or payment",
    items: [
      "Your full name as entered at checkout",
      "The email address and phone number you used to pay",
      "The course name (Business 1.0, Sales & Marketing, Business Canvas, LinkedIn Playbook or the Ultimate Business Bundle)",
      "The date of payment and the amount",
      "The payment reference or UTR number from your bank or UPI app",
      "A screenshot of the error, if you see one",
    ],
  },
  {
    id: "mentorship",
    label: "Mentorship",
    items: [
      "What your business does and where it is based",
      "Roughly how long it has been running",
      "Your approximate yearly turnover band (for example, under ₹10 lakh, ₹10 lakh to ₹1 crore, above ₹1 crore)",
      "The one problem you most want help with",
    ],
    note: "You do not need to share exact financial figures in an email. A band is enough for the team to tell you whether the batch fits.",
  },
  {
    id: "speaking",
    label: "Speaking or institution",
    items: [
      "Organisation name and city",
      "Event date, or the month you are planning for",
      "Audience: students, business owners, employees, or a mix, and the expected number",
      "Language you prefer: Marathi, English or both",
      "The format: keynote, workshop, panel, or a multi-session program",
    ],
  },
  {
    id: "media",
    label: "Media",
    items: ["Publication, channel or podcast name, with a link", "The topic you want to cover", "Your deadline", "Whether it is recorded, live or written"],
  },
];

export const fixes: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "I logged in but see no courses.",
    a: "Log out, then log in again with the exact email you used to pay. If you paid using your business email but logged in with your personal Gmail, the system treats them as two different people.",
  },
  {
    q: "I never received the login message.",
    a: "Check the spam and promotions folders in your email. Search your inbox for \"Sagar Babar\" or \"course.sagarbabar.com\". On WhatsApp, check whether the message came from a number you have not saved.",
  },
  {
    q: "Money was deducted but the course is still locked.",
    a: "Sometimes a payment shows as deducted in your bank app but has not yet reached the merchant. Wait a few hours and check again. If the course is still locked, email the team with the UTR number. Do not pay a second time; that only creates a refund to process later.",
  },
  {
    q: "The video does not play.",
    a: "Try a different browser, or switch from mobile data to Wi-Fi. Old browser versions sometimes fail to play course videos. Clear the browser cache if a page keeps loading.",
  },
  {
    q: "I want the worksheets.",
    a: "Worksheets are part of the course material. Look inside the course for the downloads section. The printed worksheet books are a separate purchase.",
  },
  { q: "Where is my certificate?", a: "Business 1.0 includes a certificate." },
  { q: "Can I change the language?", a: "The business courses are taught in Marathi, and the Business 1.0 worksheets come in Marathi and English." },
];

export const honest: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "Can I speak to Sagar directly on the phone?",
    a: "Usually no. Sagar's time is split between Comsense, his teaching and his ecosystem work at MEDC, TiE Pune and the Global Entrepreneurs Forum. Direct time with him is built into the mentorship batch, where each participant gets one-on-one time in every session.",
  },
  {
    q: "Can Sagar review my business plan over email?",
    a: "Not over email. A plan needs questions and back-and-forth, which an email thread does a poor job of. If you have not built your plan yet, start with Business 1.0 or the Business Canvas course, which come with templates.",
    link: { label: "See the courses", href: "/courses" },
  },
  {
    q: "I want a refund. Who do I write to?",
    a: "Email the team with \"Refund request\" in the subject and your payment details. The LinkedIn Playbook has a 7-day money-back guarantee. For other courses, read the refund policy first.",
    link: { label: "Read the refund policy", href: "/refund-policy" },
  },
  {
    q: "I sent a message on Instagram. Will someone see it?",
    a: "Instagram direct messages get a very high volume, so they may be missed. For anything to do with payments or access, use email so there is a written record.",
  },
  {
    q: "Can you help me get a government loan or subsidy?",
    a: "We do not process loan applications or act as an agent for any scheme. We explain how schemes such as CMEGP, PMEGP and Mudra work so you can apply through the official portals yourself. Be careful of anyone who asks for a fee to \"get your subsidy approved\".",
  },
  {
    q: "My question is not on this page.",
    a: "Each course page answers common questions about language, access and refunds in its own FAQ.",
    link: { label: "See all courses", href: "/courses" },
  },
  { q: "I want to sell my product to Sagar’s audience. Is that possible?", a: "Write to us with “Partnership” in the subject and tell us what the product does for a small business owner. We work only with offers that are useful to Marathi business owners, so please explain that part first." },
  { q: "Can I write in Marathi?", a: "Yes. Write in Marathi, English or a mix of both, the way you would send a WhatsApp message. Please keep the course name, the payment date and the UTR number clear, because those are what we search for." },
  { q: "Which message gets answered first?", a: "Course access and payment problems. Somebody who has paid and cannot open the lessons should not have to wait behind other questions. After that we answer course and mentorship questions, and then event, media and partnership requests." },
];

export const safety = [
  { title: "We sell courses only on course.sagarbabar.com.", text: "If someone asks you to pay for a Sagar Babar course through a personal UPI ID, a random link or a bank transfer to an individual, do not pay." },
  { title: "We never ask for your OTP, UPI PIN, card PIN or net banking password.", text: "Not on a call, not on WhatsApp, not by email. No genuine support person needs them." },
  { title: "We do not charge a fee to get you a government subsidy or loan.", text: "Schemes such as CMEGP and PMEGP are applied for through official portals. Anyone promising approval for money is not working with us." },
  { title: "Official accounts are linked from this website.", text: "The YouTube, Instagram, LinkedIn and Facebook links at the bottom of this page are the real ones. If a profile is not linked here, treat it with care." },
  { title: "Prices are the same as on the course page.", text: "A \"special ₹199 price\" offered in a direct message is a warning sign." },
];

export const afterSteps = [
  { title: "One shared inbox", text: "Your message lands in one shared inbox. The team sorts it by the subject line." },
  { title: "Course and payment first", text: "A learner who has paid and cannot study is the most urgent case." },
  { title: "Replies with links", text: "Mentorship and course-choice questions get a reply with links to the right page, plus an answer to your specific point." },
  { title: "Reviewed, then to Sagar", text: "Speaking, institution, media and partnership messages go to Sagar when the basic details are complete. If the date or fit does not work, we tell you." },
  { title: "One follow-up, not five", text: "If we need more details, we ask once, in a single reply, listing everything we need." },
];
