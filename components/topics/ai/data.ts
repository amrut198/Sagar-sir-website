/* Copy from content/pages/topics-ai-for-business.md. Every business on the page is made up and labelled so.
   Left out: the planned guides and videos, which do not exist yet, and any mention of an AI course, which Sagar has not confirmed. */
import type { Faq } from "@/components/course-page/types";

export const aiFaqs: Faq[] = [
  { q: "What is AI, in simple words?", a: "It is software that has read a very large amount of text and can now write, translate and summarise when you ask it to. ChatGPT, Gemini and Claude are examples. It does not think like a person, and it does not know your shop. It is a quick helper whose work you have to check." },
  { q: "Can I use AI for my business in Marathi?", a: "Yes. ChatGPT, Gemini and Claude can read and write Marathi. It is good enough for a first draft. Read the text aloud once, and change the words that your customers would not use." },
  { q: "Do I need to know English or computers?", a: "No. You can type your request in Marathi, the way you would write to a friend. The phone on which you use WhatsApp is enough." },
  { q: "Is AI free to use?", a: "Many tools have a free version with limits, and paid plans with more. Start with the free one, and pay only when you use it every day. The limits change often, so check the tool’s own website." },
  { q: "Is it safe to share my business details with AI?", a: "Share general details, and never private ones. Leave out customer phone numbers, Aadhaar, bank details, passwords and OTPs. Write “Customer A” in place of a name. The check on this page finds numbers and IDs, but it cannot recognise names." },
  { q: "Will AI replace my staff?", a: "For most small shops, no. It saves time on writing and on answering the same questions, so your staff can give more time to customers. Decisions and relationships stay with people." },
  { q: "Can AI tell me the right GST rate or scheme rule?", a: "It can give you a starting point, but the answer may be old or simply invented. Always confirm on the official government website or with your CA." },
  { q: "Which AI tool should I start with?", a: "Take any one well-known assistant and stay with it for a month. Learning to ask well matters more than the tool." },
];

export const limits = [
  { t: "It does not know your customers", d: "It has never met the aunty who buys ghee every Sunday. That relationship is still your work." },
  { t: "It can be wrong and sound sure", d: "It may give you a GST rate, a scheme rule or a licence date that is old or made up. Check such things on the official website or with your CA." },
  { t: "It cannot guess your numbers", d: "If you do not write down your sales, no tool can tell you what is selling. It can only sum up what you give it." },
  { t: "Its Marathi can sound like a textbook", d: "It gets better every year, but it still picks stiff words. Read the message aloud once before you send it." },
  { t: "It will not save a weak offer", d: "If the price is wrong, a better caption will not sell it. Fix the offer first, and then ask for the caption." },
];

export const businesses = [
  { who: "A kirana shop, Kothrud", k: "Five Replies", v: "Timings, delivery, minimum order, UPI, and “is this brand in stock?” He asks for five short replies in Marathi and English, corrects them once, and saves them as quick replies in WhatsApp Business.", chip: "One evening, used every day", img: "course-business-1", pos: "40% 20%" },
  { who: "A sweet maker, Nashik", k: "One Caption", v: "Before Diwali she asks for five caption ideas for her faral box, and one poster layout. She picks one idea, changes two words, and posts it on her status and on Instagram.", chip: "Five ideas in, one post out", img: "course-canvas", pos: "50% 20%" },
  { who: "A digital agency, Mumbai", k: "A First Draft", v: "The founder removes the client’s name from a rough brief and asks for the structure of a one-page proposal. The prices and the dates are his own. He no longer begins with an empty page.", chip: "No client name goes in", img: "sagar-office-team", pos: "36% 25%" },
  { who: "A dental clinic, Kolhapur", k: "Clear Advice", v: "The receptionist turns the doctor’s notes on aftercare into a friendly sheet for patients. The doctor reads every line before it is printed, because medical advice has to be correct.", chip: "The doctor signs it off", img: "course-linkedin", pos: "60% 20%" },
  { who: "A garment workshop, Ichalkaranji", k: "Monday Summary", v: "The owner types the week’s orders without customer names. He gets back what sold most, what is pending and which payments are late. It does not replace accounts. It gives him a clear start on Monday.", chip: "Two minutes to read", img: "course-sales-marketing", pos: "50% 20%" },
];

export const weeks = [
  { word: "Replies", time: "15 minutes a day", what: "Open a free account on one AI tool. Ask it to write replies to the five questions you get most on WhatsApp.", done: "You are done when five replies that you like are saved in your phone.", img: "/images/course-business-1.webp", pos: "40% 25%" },
  { word: "Posts", time: "20 minutes a day", what: "Use it for every product description and every post you write this week. Correct each draft before you use it.", done: "You are done when your corrections are getting shorter.", img: "/images/course-sales-marketing.webp", pos: "50% 20%" },
  { word: "Follow-ups", time: "20 minutes a day", what: "Write one message for people who asked a price and did not buy. Send it to ten of them, one by one.", done: "You are done when you have written down how many replied.", img: "/images/sagar-lounge.webp", pos: "35% 30%" },
  { word: "Summary", time: "30 minutes a day", what: "Type your sales notes for the week without any customer details, and ask for a short summary.", done: "You are done when you have compared it with what you thought was selling.", img: "/images/course-canvas.webp", pos: "50% 20%" },
];

export const mistakes = [
  ["Sending text without reading it.", "Customers notice stiff words at once. A wrong price or date hurts more."],
  ["Asking one loose question and giving up.", "The first answer is a draft. Say “shorter” or “add that pickup is free”, and look at the second."],
  ["Pasting private details of customers.", "Use “Customer A” and leave the number out. The answer will be just as useful."],
  ["Trusting it on law, tax or health.", "Let your CA, lawyer or doctor read it first."],
  ["Waiting for AI to bring customers.", "It helps you write. People still decide by your product, price and service."],
  ["Paying for three tools in one month.", "Learn one properly. Then you will know if you need another."],
];
