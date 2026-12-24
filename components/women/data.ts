/* Copy from content/pages/business-coach-for-women.md. Left out until confirmed: more women learners, exhibitions for bachat gats,
   and links to pages the site does not have yet (schemes, licences, tools).
   Craft photos are from Unsplash (free licence). They show the work, never a face, so nobody is taken for a learner. */
import type { Faq } from "@/components/course-page/types";

const img = (name: string) => `/images/women/${name}.webp`;

export const hero = {
  kickerMr: "घरून सुरू केलेला व्यवसाय, आता पुढे कसा न्यायचा?",
  kickerEn: "You started it at home. How do you take it further?",
  sub: "Learn to price it, keep its records and find the next 50 customers. In simple Marathi, from home, with Sagar Babar.",
  centre: img("tiffin"),
  sides: [
    { img: img("cake"), pos: "35% 50%" },
    { img: img("needle"), pos: "50% 30%" },
    { img: img("mehndi"), pos: "50% 45%" },
    { img: img("masala"), pos: "62% 50%" },
  ],
};

export const reasons = [
  { title: "Priced for friends", says: "I don't want to charge too much, they are my known people.", fix: "Work out your cost first. Then keep one price for everyone.", img: img("thali"), pos: "60% 50%" },
  { title: "One purse", says: "I don't know if I made a profit this month.", fix: "Keep household and business money apart, even if it is only a second bank account.", img: img("spice-box"), pos: "50% 50%" },
  { title: "Only word of mouth", says: "Some weeks are full. Some weeks nobody calls.", fix: "A simple WhatsApp routine and a Google profile bring orders in the quiet weeks too.", img: img("hands"), pos: "50% 40%" },
  { title: "Fear of forms", says: "Licence, GST, loan. I leave it for later.", fix: "In most cases it is one form and a few documents. Take them one at a time.", img: img("needle"), pos: "50% 35%" },
];

/* The calculator opens on a 1 kg home-baked cake with round numbers: an example, not a learner's figures. */
export const cake = { price: 600, material: 390, hours: 2, rate: 150 };

export const advance = {
  en: "We take a 50% advance to confirm the order. The rest at delivery.",
  mr: "ऑर्डर कन्फर्म करण्यासाठी ५०% ॲडव्हान्स घेत आहोत. उरलेली रक्कम डिलिव्हरीच्या वेळी.",
};

export const day = [
  { when: "Morning", title: "Batch days", text: "Masala, papad or pickle on fixed days, not every day.", img: img("spoon"), pos: "35% 50%" },
  { when: "Afternoon", title: "Calling hours", text: "Fixed, and written in your WhatsApp Business profile.", img: img("sewing"), pos: "42% 50%" },
  { when: "Evening", title: "One delivery round", text: "At a fixed time, not a trip for every order.", img: img("tiffin"), pos: "20% 50%" },
];

export const stages = [
  { title: "Home kitchen", text: "You sell to neighbours and nearby societies.", rule: "First know your cost and your price.", img: img("spice-box"), pos: "50% 45%", h: "22rem" },
  { title: "A name of your own", text: "Registration, a name, labels and a WhatsApp catalogue.", rule: "Stay until it is full and profitable for several months.", img: img("masala"), pos: "62% 50%", h: "26.5rem" },
  { title: "A shared workspace", text: "A small rented kitchen or room, with one or two helpers.", rule: "First do the numbers for higher rent and salaries.", img: img("needle"), pos: "50% 40%", h: "31rem" },
  { title: "Your own outlet", text: "A shop, a cloud kitchen, or supply to other shops.", rule: "One busy month is not a reason to jump here.", img: img("thali"), pos: "66% 50%", h: "35rem" },
];

export const months = [
  { n: "3", unit: "numbers", when: "Month 1", text: "Your cost, your price and your profit on each order. Many home businesses never measure them.", steps: ["Write down exactly who buys from you", "Work out the real cost of one order", "Set your price from that cost", "Send past customers one proper offer"] },
  { n: "10", unit: "reviews", when: "Month 2", text: "Ask your ten best customers for a Google review or a WhatsApp line.", steps: ["Register what your business needs", "Open a separate bank account"] },
  { n: "1", unit: "new channel", when: "Month 3", text: "Try it for the full month and count the orders it brings.", steps: ["An office, a society group, reels or a local shop", "Then compare your profit with month one"] },
];

export const judge = {
  good: ["Helps you cost one cake, one blouse or one tiffin", "Lets you watch in parts, between cooking and school pick-up", "Shows you the module list before you pay", "Is fine with you staying home-based"],
  trap: ["Asks for a joining fee before you earn anything", "Pays you for adding people, not for selling", "Promises a fixed monthly income", "Wants you to decide today"],
};

export const woFaqs: Faq[] = [
  { q: "I can give only 30 minutes a day. Is that enough?", a: "Yes. The full Business 1.0 video is about three hours, so 30 minutes a day leaves time for the worksheets and still fits in a month." },
  { q: "My family is not sure about this business. What do I do?", a: "Ask for a three-month trial. Write down what the business earns after costs, and show it at the end of each month. The Excel sheet in Business 1.0 can hold these figures." },
  { q: "Must I rent a shop to grow?", a: "No. Many businesses grow at home first: a name, labels, registration and a WhatsApp catalogue. Think of a rented place only when the present stage has been full and profitable for several months." },
  { q: "I sell food only to people I know. Do I need a licence?", a: "If you sell food regularly, even to neighbours, FSSAI registration is the safe and correct step. Check the official FSSAI portal for what applies to your size.", link: { label: "Check the licences you need", href: "/licences" } },
  { q: "We are a bachat gat. What should we decide first?", a: "Who buys, who makes, who sells and who keeps accounts. Then how profit is shared, and what happens if a member leaves. Write it down where every member can see it." },
  { q: "Is this only for women?", a: "The courses are open to everyone. This page is about running a business around a household, because pricing for neighbours and fixed working hours need separate attention." },
  { q: "Can I join the mentorship later?", a: "Yes. Many owners can start with a course, apply it, and think of mentorship once there are steady orders and a helper or two.", link: { label: "See the mentorship", href: "/mentorship" } },
  { q: "Do I need GST to start?", a: "Many home businesses begin below the GST turnover limit. The rules are different for goods, services and online selling, so check the official GST portal or ask a CA what applies to you." },
  { q: "How do I raise my price without losing old customers?", a: "Tell them early, and give a date. You can keep the old price for orders already placed. Some women add a better version at a higher price first, such as a cake with fresh fruit, so that customers can choose. If a few people leave because of ₹50, check whether you were earning anything from their orders." },
  { q: "Is there a government scheme for women who run a business?", a: "Maharashtra has a scheme for startups led by women, the Punyashlok Ahilyadevi Holkar Mahila Startup Yojana. Mudra loans and CMEGP are also worth reading about. Please check who qualifies on the official portals, because the rules change." },
  { q: "Someone offered me “work from home” with a fixed income. Is it safe?", a: "Be careful. If you must pay a joining fee or buy a starter kit before you earn anything, it is a warning. It is also a warning if your income depends on bringing in your friends and relatives. A real business earns when a customer pays for something useful." },
  { q: "How do I collect money that people already owe me?", a: "Make a list with the name, the amount and the date. Send each person one polite message with the exact amount and your UPI code. From the next order, ask everyone for an advance, so that the list does not grow again." },
  { q: "How do I get customers beyond friends and neighbours?", a: "Start with the people who already like your work. Ask each one to share your number with one more person, and thank them with something small. Set up a Google Business Profile, then try one office or one society group for a full month before you judge it." },
];
