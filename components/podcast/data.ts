/* Copy from content/pages/podcast.md. The episode list, months and lengths are from the show's YouTube playlist on 22 December 2026, with titles
   translated from Marathi. One solo tip video in that playlist is not listed.
   Left out until confirmed: the Spotify link (no show page found), the release schedule, how guests are chosen, subtitles, sponsorship and the interview questions. */
import type { Faq } from "@/components/course-page/types";

export const themes = ["Started small", "Left a job", "Women founders", "Growing big", "Abroad", "Mindset"] as const;
export type Theme = (typeof themes)[number];
export type Episode = { id: string; name: string; title: string; len: string; when: string; themes: Theme[] };

const e = (id: string, name: string, title: string, len: string, when: string, ...t: Theme[]): Episode => ({ id, name, title, len, when, themes: t });

export const episodes: Episode[] = [
  e("oiziuHopi3A", "Vilas Shinde", "Turning farming into a ₹2,600 crore company", "1:33:11", "December 2026", "Growing big", "Started small"),
  e("ZXw4juB06Bg", "Sunandan Lele", "What Dhoni, Tendulkar and Yuvraj teach about becoming a legend", "1:11:11", "October 2026", "Mindset"),
  e("sC8y8o9B9YY", "Ajay Bhagwat", "Back from America to build a global product company", "1:39:37", "September 2026", "Abroad", "Growing big"),
  e("kRtvjvVbM9U", "Pankajj Ghode", "Why you must let go of ego to grow in business", "1:16:36", "September 2026", "Mindset"),
  e("kCdxwQZtofs", "Pravin Tarde", "From film to a ₹100 crore business", "1:19:53", "August 2026", "Growing big"),
  e("N8uEJzJ8r84", "Samir Palnitkar", "How to build a startup: mindset, profit, sales and AI", "1:24:40", "August 2026", "Abroad", "Growing big"),
  e("-FGWPiigDKA", "Rohit Kulkarni", "Starting a business with friends? Hear this first", "1:14:44", "July 2026", "Mindset"),
  e("HAWqseDSg8A", "Ganesh Nibe", "From selling sugarcane juice to a ₹1,000 crore company", "1:14:12", "July 2026", "Started small", "Growing big"),
  e("kV7jvXH8E94", "Dhananjay Powar", "How Bigg Boss changed his life", "1:28:30", "June 2026", "Mindset"),
  e("5JEsw-XUdOQ", "Shubham Rode", "From roadside watermelons to an export business", "1:10:50", "June 2026", "Started small", "Abroad"),
  e("ZWZjkUVPbu0", "Sachin Itkar", "War, business and the power of networking", "1:20:32", "May 2026", "Mindset", "Abroad"),
  e("IEqMT4k15o4", "Vishnu Mane", "He left his job with a ₹27 lakh loan", "57:31", "May 2026", "Left a job"),
  e("GsJCCjTZhZg", "Rahul Papal", "Ladachi Kulfi: no MBA, no money, 650+ outlets", "42:57", "April 2026", "Started small", "Growing big"),
  e("myxqk0iUkFc", "Sarika Babar", "Leaving an IT job to build a school business", "47:42", "April 2026", "Left a job", "Women founders"),
  e("2zbhQ0ndwXE", "Ankush Asbe and Vikram Gaikwad", "Are Marathi people really behind in business?", "1:11:31", "February 2026", "Mindset"),
  e("uFNkrKRKEYM", "Prakash Bhalerao", "The journey of a Marathi billionaire in America", "1:29:57", "January 2026", "Abroad", "Growing big"),
  e("ab2rj_SV4BY", "Saurabh Tapkir", "A poultry company that began in a small shed", "1:17:11", "December 2025", "Started small"),
  e("ySklC6yId7M", "Yunus Shaikh", "The one mistake that can ruin your business", "52:31", "December 2025", "Mindset"),
  e("KwCvfOkY_FI", "Mangesh Shinde", "Can you build a business from YouTube?", "1:10:33", "November 2025", "Started small"),
  e("9LM7rcaGHq8", "Ujjwala Haware", "A woman builder making homes in Mumbai", "1:05:41", "November 2025", "Women founders"),
  e("E6qTsCmDUIw", "Kiran Deshpande", "The business strategy of Shivaji Maharaj", "47:39", "October 2025", "Mindset"),
  e("qG7ntVek8ko", "Durgesh Shimpi", "At 17, he built his own name and brand", "53:16", "October 2025", "Started small"),
  e("Um6tHghkE5w", "Dr. Harish Patankar", "Why do we overthink the future?", "1:08:34", "September 2025", "Mindset"),
  e("bGPWeFagpu4", "Bharat Gite", "From a village in Beed to a large business", "58:46", "September 2025", "Started small", "Growing big"),
  e("ZvB8WxHMbLI", "Anand Deshpande and Satyajeet Tambe", "Building a big business from a village", "37:22", "August 2025", "Growing big"),
  e("Zuq5dkrJHpQ", "Devdatta Photography School", "He left a Class One government job for photography", "1:23:05", "July 2025", "Left a job"),
  e("D07tsoRSsX4", "Sarita Padman", "Sarita’s Kitchen: building it while running a home", "1:10:19", "June 2025", "Women founders", "Started small"),
  e("7XcADXeHQEc", "Dr. Makarand Jawadekar", "Want to grow your business? Value your time", "1:29:38", "June 2025", "Mindset"),
  e("WWqDrADNlZE", "Vinod Jadhav", "13 years in a job, then a brand in Dubai", "1:04:12", "May 2025", "Left a job", "Abroad"),
  e("CBUc-c9EX9Y", "Anand Ganu", "Do Marathi people help each other in business?", "44:22", "May 2025", "Mindset", "Abroad"),
  e("lZsqHtsHaMw", "Sudhir Puranik", "From zero to $350 million", "44:00", "April 2025", "Growing big", "Abroad"),
  e("KmK1s3d32Gc", "Dr. Prasad Pradhaan", "Taking a company from ₹1 crore to ₹1,000 crore", "45:21", "April 2025", "Growing big"),
  e("c_7NsnEfHLU", "Sundeep Waslekar", "From Maharashtra to global influence", "51:20", "March 2025", "Abroad", "Mindset"),
  e("Th8L-mwMXKM", "Sunil Kulkarni", "He listed his company on the share market", "29:23", "February 2025", "Growing big", "Abroad"),
  e("MNBSxvriNJg", "Atul Shirodkar", "Born in a slum, now in real estate", "41:40", "February 2025", "Started small"),
  e("N7OJhneW2BA", "Ashish Achlerkar", "From Nagar to a business in America", "57:26", "February 2025", "Abroad"),
  e("C-20CxAVJwI", "Prathmesh Rane", "Business lessons from Shivaji Maharaj’s forts", "43:57", "December 2024", "Mindset"),
];

export const byId = (id: string) => episodes.find((x) => x.id === id);

/* Guests whose cover photo crops cleanly to a portrait (public/images/podcast-guests). Desktop shows the first seven, phones show all ten. */
export const faces = [
  { id: "kRtvjvVbM9U", pos: "42% 20%" },
  { id: "9LM7rcaGHq8", pos: "28% 20%" },
  { id: "HAWqseDSg8A", pos: "52% 20%" },
  { id: "D07tsoRSsX4", pos: "38% 20%" },
  { id: "WWqDrADNlZE", pos: "45% 20%" },
  { id: "myxqk0iUkFc", pos: "38% 20%" },
  { id: "c_7NsnEfHLU", pos: "42% 20%" },
  { id: "qG7ntVek8ko", pos: "40% 20%" },
  { id: "GsJCCjTZhZg", pos: "25% 20%" },
  { id: "ab2rj_SV4BY", pos: "30% 20%" },
];

export const situations = [
  { when: "I want to leave my job", id: "WWqDrADNlZE", think: "What must be true, in savings and in your test business, before you resign?" },
  { when: "My background holds me back", id: "MNBSxvriNJg", think: "What advantage does your background give you that others do not have?" },
  { when: "I have crossed ₹1 crore", id: "KmK1s3d32Gc", think: "Which decisions still come only to you? Which one could someone else take tomorrow?" },
  { when: "I run a service or IT business", id: "Th8L-mwMXKM", think: "What must change before a very demanding client would trust you?" },
  { when: "I want to build abroad", id: "N7OJhneW2BA", think: "Which habits from home would help you in a new market?" },
  { when: "I want to plan better", id: "C-20CxAVJwI", think: "What would a “fort” look like in your business?" },
  { when: "I want the bigger picture", id: "c_7NsnEfHLU", think: "Which decision this year will still matter in ten years?" },
];

export const team = [
  { head: "Play twenty minutes", text: "That is enough for one meeting. Choose the part that fits a problem your team has right now." },
  { head: "Ask for one takeaway", text: "Each person writes down one thing that applies to their own work. Go around the table so that the quiet ones also speak." },
  { head: "Agree on one change", text: "By now the talk should have moved from the guest’s company to yours. Pick one change everybody accepts, and give it to one person." },
  { head: "Check it next time", text: "Begin the next meeting by asking what happened. If nobody asks, nobody will do it the second time." },
];

export const wanted = [
  { id: "GsJCCjTZhZg", text: "A first-generation founder" },
  { id: "D07tsoRSsX4", text: "A woman who built a business from her kitchen" },
  { id: "bGPWeFagpu4", text: "Someone from a village who reached new markets" },
];

export const playlist = "https://www.youtube.com/playlist?list=PLLTgUL2MJpm9dPcacFJIR0eF2ooLR082Q";
export const jiosaavn = "https://www.jiosaavn.com/shows/conversations-that-matter-with-sagar-babar/1/dU2Ux3mknKE_";

export const poFaqs: Faq[] = [
  { q: "Is the Sagar Babar podcast in Marathi?", a: "Yes. All the conversations are in Marathi." },
  { q: "Where can I listen?", a: "You can play every conversation on this page or on YouTube. The first season is also on JioSaavn." },
  { q: "I do not have an hour. How do I listen?", a: "Split an episode over two or three days: the morning drive, the slow hour after lunch, the evening walk. You can also speed up the playback." },
  { q: "How do I use an episode in my business?", a: "Listen once for the story. Go back to the part that struck you and write one idea in your own words. Turn it into one small action this week, and check after a week whether you did it." },
  { q: "Can I come on the podcast as a guest?", a: "You can suggest yourself. Tell us what you built and what other owners can learn from it.", link: { label: "Write to us", href: "/contact" } },
  { q: "Can I share an episode in my WhatsApp group?", a: "Yes, please do." },
  { q: "Has Sagar been a guest on other shows?", a: "Yes, including the American Bhau Podcast and the Saurabh Bhosale Show.", link: { label: "Watch those interviews", href: "/media#interviews" } },
  { q: "Who is this podcast for?", a: "It is for people who run a small or medium business in Maharashtra and want to hear how others handled the same situations. People in a job who are thinking about starting something will find a lot in it too, and so will students who want to hear from those who have done it." },
  { q: "I am not good at Marathi. Can I still follow it?", a: "The conversations are in Marathi, with business words in English where people normally use them. The notes on this page are in English, so you can read what an episode is about before you play it." },
  { q: "Which episode should I send to a friend who is afraid to start?", a: "Send Atul Shirodkar’s. He was born in a slum and is now in real estate. If your friend has a job and a family to look after, Vinod Jadhav’s story may be closer to their own life." },
  { q: "Are the guests only from big companies?", a: "No. Some guests have built very large companies, and others run a kulfi brand, a poultry business, a school or a YouTube channel. What they share is that they built it themselves and are willing to say how." },
  { q: "Do I need to listen in order?", a: "No. Every conversation stands on its own. Begin with the situation closest to yours, and use the search on this page if you are looking for a name." },
];
