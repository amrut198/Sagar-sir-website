export type Faq = { q: string; a: string; link?: { label: string; href: string } };

export type Quote = { quote: string; name: string; business: string; avatar: string | null };

export type CoursePage = {
  courseId: string;
  enrolUrl: string;
  hero: {
    kickerMr: string;
    kickerEn: string;
    title: string;
    accent: string;
    sub: string;
    priceNote: string;
    enrolLabel: string;
  };
  teacher: { kicker: string; title: string; paragraphs: string[]; chips: string[] };
  problem: { kicker: string; title: string; intro: string; items: { title: string; text: string }[]; close: string };
  studyPlan: { kicker: string; title: string; intro: string; weeks: { label: string; title: string; text: string }[]; tip: string };
  afterPay: { title: string; text: string; access?: boolean }[];
  quotes: { kicker: string; title: string; items: Quote[]; note?: string };
  notFor: { title: string; text: string; link?: { label: string; href: string } }[];
  faqs: Faq[];
  cta: { title: string; quote?: { text: string; by: string }; line: string; extras: { label: string; text: string; href: string; external?: boolean }[] };
};
