import type { Lang } from "./model";

const EN = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "- - twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const MR =
  "शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एक्काहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंच्याहत्तर शहात्तर सत्त्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्याण्णव".split(" ");
const MR_HUNDREDS = ["", "एकशे", "दोनशे", "तीनशे", "चारशे", "पाचशे", "सहाशे", "सातशे", "आठशे", "नऊशे"];

const under100 = (n: number, lang: Lang) => (lang === "mr" ? MR[n] : n < 20 ? EN[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${EN[n % 10]}` : ""));

function whole(n: number, lang: Lang): string {
  if (n === 0) return lang === "mr" ? MR[0] : EN[0];
  if (lang === "mr" && n === 100) return "शंभर";
  const parts: string[] = [];
  for (const [size, en, mr] of [[10_000_000, "crore", "कोटी"], [100_000, "lakh", "लाख"], [1000, "thousand", "हजार"]] as const) {
    const k = Math.floor(n / size);
    if (k) parts.push(`${whole(k, lang)} ${lang === "mr" ? mr : en}`);
    n %= size;
  }
  const h = Math.floor(n / 100);
  if (h) parts.push(lang === "mr" ? (n === 100 ? "शंभर" : MR_HUNDREDS[h]) : `${EN[h]} hundred`);
  if (n % 100) parts.push(under100(n % 100, lang));
  return parts.join(" ");
}

/** 12500.5 → "Rupees twelve thousand five hundred and fifty paise only". */
export function rupeesInWords(amount: number, lang: Lang = "en") {
  const paise = Math.round(amount * 100);
  const r = Math.floor(paise / 100);
  const p = paise % 100;
  if (lang === "mr") return `${whole(r, lang)} रुपये${p ? ` ${whole(p, lang)} पैसे` : ""} फक्त`;
  return `Rupees ${whole(r, lang)}${p ? ` and ${whole(p, lang)} paise` : ""} only`;
}
