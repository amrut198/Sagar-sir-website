import type { Faq } from "@/components/course-page/types";

export const joinAnchor = "#join";
export const inviteLink = "https://chat.whatsapp.com/DBRu8KblPCMIShprHpGI0o";
export const leadEndpoint = "https://script.google.com/macros/s/AKfycbyx67qPA-cjGu9vPhb4okE5ZjJa6yD5Ng9rNu_GCTBAEwkiuSncDBPGN9DKRhqPTBZe/exec";

export const hero = {
  kickerMr: "धंद्याच्या गप्पा, मराठीत.",
  kickerEn: "Business talk, in Marathi.",
  sub: "Practical ideas you can use this week, new free resources, and early news about sessions, batches and podcast episodes. On the app you already open fifty times a day.",
  promise: ["Free", "Mostly Marathi", "Leave any time"],
  bubbles: [
    { tag: "Follow-ups", text: "Three people asked your price and went quiet. Send each of them one short message today." },
    { tag: "Cash", text: "Anyone past 60 days? Call them yourself this week." },
    { tag: "Pricing", text: "Before you give a discount, ask what the customer is really worried about." },
  ],
};

export const noise = [
  { tag: "Forwarded video", front: "Earn from home. No work needed.", back: "One idea at a time on sales, cash flow, pricing, hiring or marketing.", get: "Useful posts" },
  { tag: "Unknown number", front: "Your loan is approved. Reply now.", back: "Nobody in the community will process a loan application for a fee.", get: "No loan agents" },
  { tag: "Fake scheme link", front: "Govt scheme. Apply on this site.", back: "Learn how to tell an official portal from a private agent before you pay anyone.", get: "Scam sense" },
  { tag: "Group chat", front: "Buy one, get one. Forward to all.", back: "Fewer messages, each one worth reading. It is not a place to sell to members.", get: "Less noise" },
];

export const posts = [
  { tag: "On follow-ups", title: "Break the silence", text: "Three people asked your price this week and went quiet. Send each of them one short message today: thank them, answer one likely question, and offer a time to talk.", line: "Most owners lose more sales to silence than to price." },
  { tag: "On cash", title: "Call the late payers", text: "List everyone who owes you money and since when. If anyone is past 60 days, call them yourself this week.", line: "Money in a customer's account is not money in yours." },
  { tag: "On pricing", title: "Ask before you discount", text: "Ask what the customer is really worried about. Often it is the delivery date or the quality, not the price.", line: "Fix the worry, and keep your margin." },
];

export const why = {
  title: "A Place to Stay Close to Practical Business Thinking",
  quote: "Running a small business can be lonely. Family members worry, employees don't see the full picture, and friends in salaried jobs don't understand why you can't take a Sunday off before Diwali.",
  text: "The community is a steady, low-effort way to stay connected to practical business thinking in your own language, whether you are in Pune or Mumbai, Buldhana or Junnar. Sagar teaches through courses, a podcast and YouTube. This is where all of it reaches you first.",
  facts: [
    { big: "10 yrs", small: "with IBM in the USA and UK" },
    { big: "100+", small: "clients at Comsense Technologies" },
    { big: "मराठी", small: "courses, podcast and videos" },
  ],
};

export type ScamCard = { topic: string; from: string; text: string; scam: boolean; why: string };

export const scamCards: ScamCard[] = [
  { topic: "Scheme", from: "Scheme Help Desk", text: "Your CMEGP application is selected. Pay ₹1,499 on this link to process it.", scam: true, why: "Government schemes are applied for through official portals or banks. A site that charges to process your application is often a private agent or a scam." },
  { topic: "Pricing", from: "A business community", text: "Before you give a discount, ask what the customer is really worried about. Often it is the delivery date, not the price.", scam: false, why: "It asks for nothing: no link, no fee, no personal details. Just an idea you can try today." },
  { topic: "Loan", from: "Bank Loan Officer", text: "₹5 lakh business loan approved. Send ₹2,000 processing charge to release the amount.", scam: true, why: "Genuine banks don't ask for advance processing charges on WhatsApp before a loan is sanctioned." },
  { topic: "Income", from: "Investment Group", text: "Put in ₹10,000 and get a fixed income every month. Guaranteed.", scam: true, why: "A fixed monthly income from a small investment is a warning sign, not an opportunity." },
  { topic: "OTP", from: "Sagar Sir's Team", text: "Your course seat is booked. Share the OTP you just received to confirm it.", scam: true, why: "No genuine admin or course provider will ask for your OTP, card number or UPI PIN. Payments for Sagar's courses happen only on course.sagarbabar.com." },
];

export const firstWeek = [
  { title: "Pick one resource", chip: "Step 1", text: "Choose one free resource shared in the community and use it on your own business.", points: ["One, not five", "Your own numbers"], photo: "/images/course-s4.webp", position: "70% 30%" },
  { title: "Hear one episode", chip: "Step 2", text: "Listen to one podcast episode that matches your stage, on the way to the shop or the market.", points: ["In Marathi", "From people a few steps ahead"], photo: "/images/course-s1.webp", position: "20% 35%" },
  { title: "Write one change", chip: "Step 3", text: "Write down one change you will try before the end of the week, however small.", points: ["A follow-up message", "A price check", "A cash list"], photo: "/images/sagar-lounge.webp", position: "35% 40%" },
];

export const members = [
  { title: "Shop owners and makers", glyph: "SHOP", text: "Shop owners, service providers and small manufacturers with five minutes between customers.", chips: ["Sales", "Cash flow", "Pricing"], next: { label: "Go deeper with Business 1.0", href: "/courses/business-1.0" } },
  { title: "Running it from home", glyph: "HOME", text: "Food, crafts, tuition or tailoring. A home kitchen is a real business with real customers, and it belongs here as much as any shop or factory.", chips: ["Food", "Crafts", "Tuition", "Tailoring"], next: { label: "See Sales & Marketing", href: "/courses/sales-marketing" } },
  { title: "Planning to start", glyph: "START", text: "Students and job holders. Learn how owners actually think before you put money in.", chips: ["Students", "Job holders", "Returning home"], next: { label: "Plan it on a Business Canvas", href: "/courses/business-canvas" } },
  { title: "Already a learner", glyph: "GROW", text: "You have taken one of Sagar's courses and want to stay connected to the thinking behind it.", chips: ["New resources", "Batches", "Sessions"], next: { label: "Look at Mentorship", href: "/mentorship" } },
];

export const guests = [
  { laurel: "Real estate", name: "Atul Shirodkar", line: "From a slum to real estate." },
  { laurel: "Technology", name: "Sunil Kulkarni", line: "Running a listed technology company that works with Japan." },
  { laurel: "Scale", name: "Dr. Prasad Pradhaan", line: "Scaling a company from ₹1 crore to ₹1,000 crore." },
];

export const habits = [
  { title: "Act on one post a week", text: "Don't save every tip for later. Pick one and try it." },
  { title: "Keep a notebook", text: "Note what you changed and what happened." },
  { title: "Mute it, don't leave it", text: "Read in the evening if the day is busy." },
  { title: "Share with your team", text: "A staff member may apply it faster than you can." },
  { title: "Use the resources too", text: "That is where the deeper work happens." },
];

export const vanita = {
  quote: "I run a home food business. Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided clear mentorship and direction for growing my business. Heartfelt thanks!",
  name: "Vanita Kanade",
  business: "Home Food Business",
  avatar: "/images/avatar-vanita.webp",
};

export const steps = [
  { tag: "Start here", title: "The community", price: "Free", text: "Short posts, new resources and early news. Some members will never buy a course, and that is fine.", cta: { label: "Join free", href: joinAnchor } },
  { tag: "If you want structure", title: "The courses", price: "Self-paced", text: "When you want one subject from start to finish, in simple Marathi. Business 1.0 is ₹999.", cta: { label: "Help me choose", href: "/courses/which-course" } },
  { tag: "If you want someone beside you", title: "Mentorship", price: "6 months", text: "When you want your own numbers looked at every week, in a small batch with Sagar and his team.", cta: { label: "See mentorship", href: "/mentorship" } },
];

export const growthFaqs: Faq[] = [
  { q: "Is it really free?", a: "Yes. No fee, no hidden charge." },
  { q: "Will I get spam or constant sales messages?", a: "No. Course and program announcements are shared occasionally, but most posts are meant to be useful on their own. You can leave at any time." },
  { q: "What language is it in?", a: "Mostly Marathi." },
  { q: "I don't have a business yet. Can I join?", a: "Yes. Students and job holders planning to start are welcome. Each time a post mentions a problem, ask yourself how your planned business would handle it." },
  { q: "Can I promote my business in the community?", a: "No, it is not a place to sell to members. It is for learning and practical ideas." },
  { q: "Can I get advice on my own numbers, tax or a loan?", a: "Posts share general information. Tax, legal and loan decisions need your CA, lawyer or bank. For guidance on your own business, mentorship is the right place.", link: { label: "See mentorship", href: "/mentorship" } },
  { q: "Can I invite my friends or staff?", a: "Yes, if they are interested in business. Share this page rather than adding people directly, so everyone joins by choice." },
  { q: "I joined, but the messages are too many for me.", a: "Mute the community and read it once a day. If it is still too much, you can leave and rejoin later from this page." },
  { q: "I'm not on WhatsApp much. Is there another way to stay updated?", a: "Yes. Follow @sagarbabar on Instagram, or subscribe to @Sagarbabar_ on YouTube." },
  { q: "What should I do in the first week after I join?", a: "Pick one post and try it in your business the same day. Listen to one podcast episode that is close to your situation. Before Sunday, write down one small change you will make next week, such as calling a customer who owes you money." },
  { q: "Is it a channel, a group or a community?", a: "A channel only sends you updates. In a group everybody can post. A WhatsApp community can hold announcements along with smaller groups. Ours is a community, and you can mute it at any time." },
  { q: "Will the posts help a very small business?", a: "Yes. They are written for owners who handle most of the work themselves. If you sell from a stall or from home, change the example to suit your own product." },
];
