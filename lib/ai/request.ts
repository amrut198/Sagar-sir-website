export type Job = { id: string; name: string; today: string; ask: string; who: string; details: string; words: string };

/* Jobs and times from content/pages/topics-ai-for-business.md. Every sample business is made up. */
export const jobs: Job[] = [
  { id: "replies", name: "Answer the same questions", today: "Many small pieces of the day", ask: "Write short replies to the questions that my customers send on WhatsApp again and again. Number them, so that I can save each one as a quick reply.", who: "a kirana shop in Kothrud, Pune", details: "Open 8 am to 9.30 pm, closed on Monday afternoon. Home delivery within 3 km for orders above ₹500. UPI and cash accepted. We do not take phone orders after 8 pm.", words: "40" },
  { id: "product", name: "Describe a product", today: "10 to 15 minutes for each product", ask: "Write a clear description of this product for my online listing. Begin with one line that says what it is and who it suits.", who: "a small clothes shop in Baner, Pune", details: "Cotton kurta in 3 colours: white, blue and mustard. Sizes S to XXL. Price ₹650. Machine wash in cold water.", words: "70" },
  { id: "festival", name: "Write a festival offer", today: "A full evening of thinking", ask: "Give me 5 different caption ideas for this festival offer. After that, describe one simple poster layout.", who: "a home sweet maker in Nashik", details: "Diwali faral box with chakli, chivda, ladoo and shankarpali. 1 kg for ₹720. Orders close five days before Diwali. Pickup only.", words: "30" },
  { id: "translate", name: "Translate a message", today: "You ask somebody at home", ask: "Translate the message below. Keep the meaning and the numbers exactly the same, and use words that a customer would use.", who: "a dental clinic in Kolhapur", details: "Please do not eat hot food for two hours. Rinse gently with salt water from tomorrow morning. Call the clinic if the pain does not reduce in two days.", words: "60" },
  { id: "follow", name: "Follow up on a price", today: "Often not done at all", ask: "Write a polite reminder to a customer who asked for a price and did not reply. Do not put pressure on them, and end with one easy question.", who: "a furniture shop in Satara", details: "The customer asked about a six-seat dining table 4 days ago. Price ₹28,500 with delivery. It can be made in 12 days.", words: "50" },
  { id: "faq", name: "Make a list of questions", today: "Never written down", ask: "Turn these notes into a list of 8 questions and answers that I can print or put on my website.", who: "a coaching class for class 10 in Chinchwad", details: "New batch starts on 5 April. Monday to Friday, 5 to 7 pm. One free trial class. Fees can be paid in two parts. Test every second Saturday.", words: "300" },
  { id: "summary", name: "Sum up the week", today: "Done once in a while", ask: "Make a short summary from these sales notes: what sold most, what sold least, which work is pending, and one question I should ask myself on Monday.", who: "a garment workshop in Ichalkaranji", details: "Mon 120 shirts sent, Tue 80 shirts, Wed no dispatch, Thu 150 kurtas, Fri 60 shirts. Pending: 200 kurtas for Customer A. Late payment: Customer B, 20 days.", words: "120" },
];

export const languages = ["Simple Marathi", "English", "Marathi and English", "Hindi"] as const;
export const styles = ["Friendly", "Polite and formal", "Short and direct"] as const;
export type RequestValues = { job: string; who: string; details: string; language: (typeof languages)[number]; style: (typeof styles)[number]; words: string };

export const sampleOf = (id: string): Pick<RequestValues, "job" | "who" | "details" | "words"> => {
  const j = jobs.find((x) => x.id === id)!;
  return { job: j.id, who: j.who, details: j.details, words: j.words };
};

export function checkRequest(v: RequestValues) {
  const errors: Partial<Record<"who" | "details" | "words", string>> = {};
  if (v.who.trim().length < 5) errors.who = "Write a few words, such as “a bakery in Nashik”.";
  if (v.details.trim().length < 15) errors.details = "Add the facts: prices, dates, sizes or timings. Without them the answer will be general.";
  const words = Number(v.words);
  if (!/^\d+$/.test(v.words.trim()) || words < 10 || words > 800) errors.words = "Write a number from 10 to 800.";
  return errors;
}

/** The finished request. `t` turns it into the language of the page. */
export function buildRequest(v: RequestValues, t: (key: string) => string = (key) => key) {
  const j = jobs.find((x) => x.id === v.job)!;
  const language = { "Simple Marathi": "simple spoken Marathi, in Devanagari", English: "simple English", "Marathi and English": "simple spoken Marathi first, and then the same in simple English", Hindi: "simple spoken Hindi" }[v.language];
  const fill = (key: string, values: Record<string, string>) => t(key).replace(/\{(\w+)\}/g, (_, name: string) => values[name]);
  const rule = ["replies", "festival"].includes(v.job) ? "Write in {language}. Style: {style}, under {words} words each, no emojis." : "Write in {language}. Style: {style}, under {words} words, no emojis.";
  return [
    fill("I run {who}.", { who: v.who.trim().replace(/\.$/, "") }),
    t(j.ask),
    fill("Details: {details}", { details: v.details.trim() }),
    fill(rule, { language: t(language), style: t(v.style.toLowerCase()), words: String(Number(v.words)) }),
    t("Use only the facts I have given. If something important is missing, ask me before you write."),
  ].join("\n\n");
}
