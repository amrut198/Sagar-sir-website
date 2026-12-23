/* Captions state only what a photo or its banner shows. The live site's workshop titles were dropped: every one was the same day in Satara. */
import type { Faq } from "@/components/course-page/types";

export type Photo = { id: string; src: string; w: number; h: number; title: string; meta: string; pos?: string };

const photo = (id: string, w: number, h: number, title: string, meta: string, pos?: string): Photo => ({ id, src: `/images/gallery/${id}.webp`, w, h, title, meta, pos });

export const people: Photo[] = [
  photo("people-01", 800, 1129, "Shri Devendra Fadnavis", "World Economic Forum, Davos", "50% 40%"),
  photo("people-02", 1280, 851, "Will Smith", "IBM Amplify, 2017", "50% 30%"),
  photo("people-03", 1280, 1864, "Deepak Parekh", "Banker, HDFC", "50% 30%"),
  photo("people-04", 2000, 1125, "Marc Benioff", "Salesforce, at Dreamforce", "50% 40%"),
  photo("people-05", 1206, 1810, "Himanta Biswa Sarma", "Chief Minister of Assam", "50% 45%"),
  photo("people-09", 800, 1267, "Dr Uday Samant", "Sakal Global Impact Forum, Zurich", "50% 55%"),
  photo("people-08", 800, 1148, "Shrimant Sambhajiraje Chhatrapati", "Kolhapur royal family", "50% 45%"),
  photo("people-10", 1125, 2000, "Anand Deshpande", "Founder, Persistent Systems", "50% 35%"),
  photo("people-11", 2000, 1500, "Kamlesh Patel", "Heartfulness", "50% 40%"),
  photo("people-07", 503, 671, "Frank Islam", "Entrepreneur and philanthropist", "50% 20%"),
  photo("people-06", 800, 450, "Ajit Ranade", "Economist", "50% 40%"),
  photo("people-12", 800, 1184, "Sanjay Puri", "At a Maharashtra trade event", "50% 60%"),
];

const DUBAI = "Global Entrepreneurs Conclave, Dubai, 2025";
export const conclave: Photo[] = [
  photo("conclave-02", 1920, 1079, "A full hall of founders", DUBAI, "50% 60%"),
  photo("conclave-01", 1920, 1079, "A conversation on stage", DUBAI, "50% 30%"),
  photo("conclave-10", 2000, 1152, "A launch on the main stage", DUBAI, "50% 50%"),
  photo("conclave-06", 1920, 1079, "Three guests on one panel", DUBAI, "50% 40%"),
  photo("conclave-09", 2000, 1349, "A talk from the podium", DUBAI, "50% 20%"),
  photo("conclave-05", 1920, 1079, "Meeting between sessions", DUBAI, "50% 20%"),
  photo("conclave-07", 1920, 1079, "Spiritual guests on stage", DUBAI, "50% 30%"),
  photo("conclave-11", 1920, 1079, "Honouring a guest", DUBAI, "50% 20%"),
  photo("conclave-03", 948, 2000, "Hosting from the stage", DUBAI),
  photo("conclave-04", 1920, 1079, "Together on stage", DUBAI, "50% 20%"),
  photo("conclave-08", 1079, 1920, "A speaker makes his point", DUBAI),
];

const NMIET = "NMIET, March 2026";
export const reci = {
  launch: photo("reci-02", 2000, 1333, "The initiative is launched", "Rural Entrepreneur's Connect Initiative", "50% 40%"),
  mou: photo("reci-04", 1280, 853, "Agreements signed on stage", NMIET, "50% 70%"),
  students: photo("reci-08", 1280, 364, "One photo with everyone", NMIET),
  talk: photo("reci-05", 853, 804, "Speaking at the incubation centre", "Nutan Incubation Centre", "50% 20%"),
  lab: photo("reci-06", 960, 700, "Walking through the lab", NMIET, "50% 40%"),
  hall: photo("reci-07", 1280, 853, "Students listen in", NMIET, "50% 70%"),
  joshi: photo("reci-03", 840, 441, "An agreement with the college", "S. M. Joshi College, Hadapsar, Pune"),
  nmiet: photo("reci-01", 1280, 845, "With the college team", NMIET, "50% 80%"),
  pawar: photo("reci-09", 1444, 1017, "With Prataprao Pawar", "Pimpri Chinchwad University", "50% 40%"),
};

const SATARA = "Satara, 17 January 2026";
export const satara: (Photo & { time: string; line: string })[] = [
  { ...photo("satara-15", 1280, 672, "The guests take their seats", SATARA), time: "10:57", line: "The banner reads Inspire Life: Entrepreneurship Mindset." },
  { ...photo("satara-12", 1280, 672, "A welcome with flowers", SATARA), time: "11:00", line: "The college welcomes its guest speakers." },
  { ...photo("satara-09", 1280, 672, "The first words", SATARA), time: "11:02", line: "The day is opened from the podium." },
  { ...photo("satara-02", 1280, 672, "The hall, seen from the stage", SATARA), time: "11:10", line: "Row after row of students, with their teachers in front." },
  { ...photo("satara-04", 1280, 672, "The session begins", SATARA), time: "11:27", line: "One speaker, one screen, and a room that is listening." },
  { ...photo("satara-05", 1280, 672, "A film on the screen", SATARA), time: "11:58", line: "An hour in, and the seats are still full." },
  { ...photo("satara-06", 1280, 672, "The second speaker", SATARA), time: "1:27", line: "The afternoon session, with a new voice on stage." },
];

const MEA = "MEA Expo, the Sagar Babar stand";
export const more: Photo[] = [
  photo("podcast-01", 1024, 576, "Vikram Gaikwad and Ankush Asbe", "Podcast with the MEA leadership"),
  photo("mea-05", 1599, 1371, "Police officers stop by", MEA),
  photo("mea-07", 1401, 702, "The young team", MEA),
  photo("visit-01", 2000, 1500, "Under the Indiana state seal", "Guest visit, USA"),
  photo("mea-04", 1557, 900, "Visitors at the stand", MEA),
  photo("visit-02", 1243, 971, "A gift on stage", "Guest visit"),
  photo("mea-01", 1280, 720, "A busy hour at the expo", MEA),
  photo("mea-06", 1532, 900, "New faces, new businesses", MEA),
  photo("visit-03", 762, 624, "With Dr. Paithankar", "Guest visit"),
  photo("mea-02", 1600, 1299, "Guests at the stand", MEA),
  photo("mea-03", 1600, 720, "Between two conversations", MEA),
  photo("mea-08", 1599, 1238, "The team that ran the stand", MEA),
];

const reciList = [reci.launch, reci.mou, reci.students, reci.talk, reci.lab, reci.hall, reci.joshi, reci.nmiet, reci.pawar];
export const albums: Record<string, Photo[]> = { people, conclave, reci: reciList, satara, more };
export const photoCount = Object.values(albums).reduce((n, a) => n + a.length, 0);

export const menu = [
  { href: "#people", label: "People", count: people.length },
  { href: "#conclave", label: "Dubai", count: conclave.length },
  { href: "#colleges", label: "Colleges", count: reciList.length },
  { href: "#satara", label: "Satara", count: satara.length },
  { href: "#more", label: "Expo and visits", count: more.length },
];

const pick = (list: Photo[], ...ids: string[]) => ids.map((id) => list.find((p) => p.id === id)!);
export const wall: Photo[][] = [
  [...pick(people, "people-02"), ...pick(conclave, "conclave-01"), reci.lab, ...pick(more, "mea-05")],
  [...pick(people, "people-01", "people-11"), ...pick(satara, "satara-02"), ...pick(conclave, "conclave-05")],
  [...pick(people, "people-04"), reci.launch, ...pick(people, "people-03"), ...pick(conclave, "conclave-10")],
  [...pick(conclave, "conclave-02"), ...pick(people, "people-08"), ...pick(more, "visit-01"), reci.hall],
];

export const next = [
  { when: "Before", text: "Write down one problem. Not “I want growth”, but “customers pay me 60 days late”. Bring your last three months of sales." },
  { when: "During", text: "Sit with someone from a different trade. Ask one question, even a small one, and write the answer in your own words." },
  { when: "After", text: "Within 48 hours, pick one action and do it. Then share the result in the community after 30 days." },
];

export const gaFaqs: Faq[] = [
  { q: "How do I hear about the next workshop or meetup?", a: "Join the free WhatsApp Growth Community. Workshops and meetups are shared there first.", link: { label: "Join the community", href: "/growth" } },
  { q: "Can my college or association host a session?", a: "Yes, you can ask. Write to us with your city, the audience and the date you have in mind.", link: { label: "Invite Sagar", href: "/contact" } },
  { q: "Are the events only in Pune?", a: "No. The photos on this page come from Pune, Satara, Dubai, Zurich, Davos and the USA." },
  { q: "Are the sessions in Marathi?", a: "Sagar teaches in simple Marathi. Forums and college events may be in English or a mix, depending on the audience." },
  { q: "I am in a photo. Can I share it?", a: "Yes, go ahead and share it on your own social media. Please credit Sagar Babar so others can find the event." },
  { q: "I am in a photo and want it removed. What do I do?", a: "Email contact@sagarbabar.com with “Photo removal” in the subject, and tell us which photo it is." },
  { q: "Can I use these photos in an article or an advertisement?", a: "Please ask first. For an advertisement or a product you need written permission. For press use, write to us and we will help you with the right photo.", link: { label: "Contact us", href: "/contact" } },
  { q: "Can I bring my business partner or my spouse?", a: "For a workshop, yes, if seats are available. When two people run a business together, it helps if both of them hear the same thing on the same day. You can discuss it on the way home and decide faster." },
  { q: "I am shy. Will I be asked to speak in front of everyone?", a: "You can take part quietly. Most of the work is done on your own sheet or in a small group. If you have a question and do not want to use the mic, ask it during the break." },
  { q: "Do I need a running business to attend?", a: "No. Students and people with jobs attend too. If you have not started yet, bring your idea in one line and the name of one person who would pay for it. That gives you something real to work on." },
  { q: "How do I invite Sagar to my event?", a: "Send us the date, the city, the size of the audience and what you want people to take home. The speaking page explains the formats and lists what the organiser needs to arrange." },
  { q: "I came to an event but cannot find my photo. What can I do?", a: "Not every photo reaches this page. Write to contact@sagarbabar.com with the event, the city and the date, and tell us roughly where you were sitting or standing. If we have the photo, we will send it to you." },
  { q: "What is the difference between a workshop and a meetup?", a: "A workshop has a topic, a plan and exercises that you complete before going home. A meetup is a smaller, open conversation between owners, with a short talk to begin. If you have one clear problem to work on, choose the workshop. If you mainly want to meet other owners, come to a meetup." },
  { q: "What should I carry with me?", a: "A notebook, a pen, a charged phone and your sales figures for the last three months. Bring some visiting cards if you have them. If you have printed worksheets from a course, carry those as well." },
];
