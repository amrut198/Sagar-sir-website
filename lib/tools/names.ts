import { onlyErrors, type Errors, type ToolLang } from "./core";

export const TRADES = [
  { id: "kirana", en: "Kirana or grocery shop", mr: "किराणा दुकान" },
  { id: "clothes", en: "Clothes shop", mr: "कपड्यांचे दुकान" },
  { id: "sarees", en: "Saree shop", mr: "साडीचे दुकान" },
  { id: "jewellery", en: "Jewellery shop", mr: "दागिन्यांचे दुकान" },
  { id: "tea", en: "Tea and snacks", mr: "चहा आणि नाश्ता" },
  { id: "restaurant", en: "Restaurant", mr: "रेस्टॉरंट किंवा खानावळ" },
  { id: "tiffin", en: "Tiffin service", mr: "डबा सेवा" },
  { id: "bakery", en: "Bakery and cakes", mr: "बेकरी आणि केक" },
  { id: "beauty", en: "Beauty parlour or salon", mr: "ब्युटी पार्लर" },
  { id: "tailoring", en: "Tailoring or boutique", mr: "शिवणकाम किंवा बुटीक" },
  { id: "dairy", en: "Milk and dairy", mr: "दूध आणि डेअरी" },
  { id: "farm", en: "Farm produce", mr: "शेतमाल विक्री" },
  { id: "hardware", en: "Hardware shop", mr: "हार्डवेअर दुकान" },
  { id: "electronics", en: "Mobile and electronics", mr: "मोबाईल आणि इलेक्ट्रॉनिक्स" },
  { id: "coaching", en: "Coaching class", mr: "शिकवणी वर्ग" },
  { id: "clinic", en: "Clinic or medical shop", mr: "क्लिनिक किंवा मेडिकल" },
  { id: "construction", en: "Construction", mr: "बांधकाम व्यवसाय" },
  { id: "services", en: "Consulting or services", mr: "सल्ला किंवा सेवा व्यवसाय" },
] as const;
export type Trade = (typeof TRADES)[number]["id"];

export const FEELINGS = [
  { id: "traditional", en: "Traditional", mr: "पारंपरिक" },
  { id: "modern", en: "Modern", mr: "आधुनिक" },
  { id: "family", en: "Family warmth", mr: "आपुलकी" },
  { id: "nature", en: "Place and nature", mr: "निसर्ग" },
  { id: "prosperity", en: "Prosperity", mr: "भरभराट" },
] as const;
export type Feeling = (typeof FEELINGS)[number]["id"];

/** `skip` lists trades where the word sounds odd or is already a well-known name. */
type Word = { dev: string; rom: string; en: string; mr: string; skip?: Trade[] };
const w = (dev: string, rom: string, en: string, mr: string, skip?: Trade[]): Word => ({ dev, rom, en, mr, skip });

export const WORDS: Record<Feeling, Word[]> = {
  traditional: [
    w("परंपरा", "Parampara", "tradition", "पिढ्यानपिढ्या चालत आलेली पद्धत"),
    w("वारसा", "Varsa", "heritage", "पूर्वजांकडून मिळालेला ठेवा", ["clinic"]),
    w("श्रद्धा", "Shraddha", "faith", "मनापासूनचा विश्वास"),
    w("प्रसाद", "Prasad", "a blessing from the temple", "देवाचा आशीर्वाद म्हणून मिळालेले"),
    w("मंगल", "Mangal", "auspicious", "शुभ"),
    w("शुभारंभ", "Shubharambh", "a good beginning", "चांगली सुरुवात"),
    w("ओंकार", "Omkar", "the sacred sound Om", "ॐ हा पवित्र ध्वनी"),
    w("माउली", "Mauli", "mother, a loving name for Sant Dnyaneshwar", "आई; संत ज्ञानेश्वरांना प्रेमाने दिलेले नाव"),
    w("दीपमाळ", "Deepmal", "the tower of lamps outside a temple", "देवळासमोरचा दिव्यांचा स्तंभ"),
    w("तोरण", "Toran", "a garland over the door for good luck", "शुभप्रसंगी दारावर बांधतात ती माळ", ["clinic"]),
    w("रांगोळी", "Rangoli", "patterns drawn at the doorstep", "दारासमोर काढलेली नक्षी", ["clinic", "hardware", "construction"]),
    w("संस्कृती", "Sanskruti", "culture", "समाजाची जीवनपद्धती आणि मूल्ये"),
    w("कीर्ती", "Kirti", "a good reputation", "चांगला नावलौकिक"),
    w("पालखी", "Palkhi", "the palanquin of the pilgrimage", "वारीत पादुका नेण्याचे वाहन", ["clinic", "electronics"]),
  ],
  modern: [
    w("आरंभ", "Aarambh", "a beginning", "सुरुवात"),
    w("उमेद", "Umed", "hope and drive", "आशा आणि काम करण्याची इच्छा"),
    w("झेप", "Zep", "a leap", "मोठी उडी", ["beauty", "clinic"]),
    w("दिशा", "Disha", "direction", "जाण्याचा मार्ग"),
    w("प्रगती", "Pragati", "progress", "पुढे जाणे"),
    w("कल्पक", "Kalpak", "imaginative", "नवीन कल्पना सुचणारा"),
    w("ऊर्जा", "Urja", "energy", "काम करण्याची शक्ती"),
    w("प्रेरणा", "Prerana", "inspiration", "काही करण्याची स्फूर्ती"),
    w("उन्नती", "Unnati", "rising to a better level", "वरच्या पातळीवर जाणे"),
    w("नवयुग", "Navyug", "a new age", "नवा काळ"),
    w("क्षितिज", "Kshitij", "the horizon", "आकाश जमिनीला टेकल्यासारखे दिसते ती रेषा"),
    w("नवदृष्टी", "Navdrushti", "a new way of seeing", "पाहण्याची नवी पद्धत"),
    w("चैतन्य", "Chaitanya", "liveliness", "उत्साह आणि जिवंतपणा"),
  ],
  family: [
    w("घरकुल", "Gharkul", "a small, loved home", "छोटेसे आवडते घर", ["construction"]),
    w("आपुलकी", "Aapulki", "warmth, as between one’s own people", "आपलेपणाची भावना"),
    w("जिव्हाळा", "Jivhala", "deep affection", "मनापासूनचे प्रेम"),
    w("आई", "Aai", "mother", "माता", ["hardware", "electronics", "construction", "services"]),
    w("ऋणानुबंध", "Runanubandh", "a bond that lasts", "कायम टिकणारे नाते"),
    w("स्नेह", "Sneh", "affection", "प्रेम आणि माया"),
    w("सोबती", "Sobati", "a companion", "नेहमी साथ देणारा"),
    w("कुटुंब", "Kutumb", "family", "घरातील सर्व माणसे"),
    w("मैत्री", "Maitri", "friendship", "मित्रांमधील नाते"),
    w("आजोळ", "Aajol", "the home of your mother’s parents", "आईच्या आईवडिलांचे घर", ["clinic", "hardware", "electronics", "construction", "services"]),
    w("अंगण", "Angan", "the courtyard of a home", "घरासमोरची मोकळी जागा"),
    w("माहेर", "Maher", "a married woman’s parental home", "लग्न झालेल्या स्त्रीच्या आईवडिलांचे घर", ["clinic", "hardware", "electronics", "construction", "services", "coaching"]),
    w("सुसंवाद", "Susamvad", "good understanding between people", "एकमेकांशी चांगला संवाद", ["dairy", "farm", "bakery", "tiffin"]),
    w("आधार", "Aadhar", "support", "अडचणीत मिळणारी मदत", ["bakery", "jewellery", "beauty", "electronics", "services"]),
  ],
  nature: [
    w("सह्याद्री", "Sahyadri", "the mountain range of Maharashtra", "महाराष्ट्राची डोंगररांग", ["farm", "clinic"]),
    w("इंद्रायणी", "Indrayani", "the river that flows past Alandi and Dehu", "आळंदी आणि देहूजवळून वाहणारी नदी"),
    w("कृष्णाई", "Krishnai", "the river Krishna, called a mother", "कृष्णा नदी, आईसारखी"),
    w("निसर्ग", "Nisarg", "nature", "डोंगर, नद्या, झाडे अशी सृष्टी"),
    w("हिरवळ", "Hirval", "fresh green grass", "हिरवेगार गवत", ["jewellery"]),
    w("पळस", "Palas", "the flame tree with orange flowers", "केशरी फुलांचे झाड"),
    w("चाफा", "Chafa", "the champak flower", "सुवासिक फुलाचे नाव"),
    w("मोगरा", "Mogra", "jasmine", "पांढरे सुवासिक फूल", ["hardware", "construction"]),
    w("बकुळ", "Bakul", "a small flower that stays fragrant when dry", "सुकल्यावरही सुगंध देणारे फूल"),
    w("पारिजात", "Parijat", "the night-flowering jasmine", "रात्री फुलणारे सुवासिक फूल"),
    w("वसुंधरा", "Vasundhara", "the earth", "पृथ्वी"),
    w("रानवारा", "Ranvara", "the breeze of the open country", "रानातला मोकळा वारा", ["clinic", "jewellery"]),
    w("शिवार", "Shivar", "the farmland around a village", "गावाभोवतीची शेतजमीन", ["clinic", "jewellery", "beauty", "electronics"]),
    w("श्रावणी", "Shravani", "of the rainy month of Shravan", "श्रावण महिन्याशी संबंधित"),
  ],
  prosperity: [
    w("समृद्धी", "Samruddhi", "prosperity", "सगळ्या गोष्टींची भरभराट"),
    w("भरभराट", "Bharbharat", "flourishing growth", "सतत होणारी वाढ", ["clinic", "beauty"]),
    w("वैभव", "Vaibhav", "splendour", "संपन्नता आणि थाट", ["jewellery"]),
    w("सुवर्ण", "Suvarna", "gold", "सोने", ["clinic", "dairy"]),
    w("लक्ष्मी", "Lakshmi", "the goddess of wealth", "धनाची देवी"),
    w("ऐश्वर्य", "Aishwarya", "wealth and dignity", "श्रीमंती आणि मान"),
    w("यश", "Yash", "success", "ठरवलेले काम पूर्ण होणे"),
    w("विजय", "Vijay", "victory", "जिंकणे", ["electronics"]),
    w("बरकत", "Barkat", "steady increase", "हळूहळू होणारी वाढ", ["clinic", "coaching"]),
    w("संपदा", "Sampada", "wealth", "धन आणि ठेवा", ["clinic"]),
    w("सिद्धी", "Siddhi", "accomplishment", "प्रयत्नाला मिळालेले फळ"),
    w("अक्षय", "Akshay", "never-ending", "कधीही न संपणारे"),
    w("सौभाग्य", "Saubhagya", "good fortune", "चांगले नशीब"),
    w("कुबेर", "Kuber", "the god of riches", "धनाचा देव", ["clinic", "coaching", "beauty"]),
  ],
};

type Ending = [dev: string, rom: string];
/** The words after the name. The first list is for every feeling except "modern". */
const ENDINGS: Record<Trade, { classic: Ending[]; modern: Ending[] }> = {
  kirana: { classic: [["किराणा स्टोअर्स", "Kirana Stores"], ["किराणा भांडार", "Kirana Bhandar"], ["प्रोव्हिजन्स", "Provisions"]], modern: [["मार्ट", "Mart"], ["सुपर मार्केट", "Super Market"], ["डेली नीड्स", "Daily Needs"]] },
  clothes: { classic: [["वस्त्रालय", "Vastralay"], ["कलेक्शन", "Collection"], ["ड्रेसेस", "Dresses"]], modern: [["फॅशन्स", "Fashions"], ["क्लोदिंग", "Clothing"], ["कलेक्शन", "Collection"]] },
  sarees: { classic: [["सारीज", "Sarees"], ["साडी सेंटर", "Saree Centre"], ["वस्त्रालय", "Vastralay"]], modern: [["साडी स्टुडिओ", "Saree Studio"], ["सिल्क्स", "Silks"], ["कलेक्शन", "Collection"]] },
  jewellery: { classic: [["ज्वेलर्स", "Jewellers"], ["अलंकार", "Alankar"], ["ऑर्नामेंट्स", "Ornaments"]], modern: [["ज्वेल्स", "Jewels"], ["ज्वेलरी", "Jewellery"], ["ऑर्नामेंट्स", "Ornaments"]] },
  tea: { classic: [["टी हाउस", "Tea House"], ["चहा", "Chaha"], ["स्नॅक्स सेंटर", "Snacks Centre"]], modern: [["कॅफे", "Cafe"], ["टी स्टुडिओ", "Tea Studio"], ["स्नॅक्स", "Snacks"]] },
  restaurant: { classic: [["भोजनालय", "Bhojanalay"], ["खानावळ", "Khanaval"], ["रेस्टॉरंट", "Restaurant"]], modern: [["किचन", "Kitchen"], ["रेस्टॉरंट", "Restaurant"], ["डायनिंग", "Dining"]] },
  tiffin: { classic: [["टिफिन सर्व्हिस", "Tiffin Service"], ["घरगुती जेवण", "Gharguti Jevan"], ["टिफिन सेंटर", "Tiffin Centre"]], modern: [["टिफिन्स", "Tiffins"], ["मील्स", "Meals"], ["किचन", "Kitchen"]] },
  bakery: { classic: [["बेकरी", "Bakery"], ["केक्स", "Cakes"], ["केक शॉप", "Cake Shop"]], modern: [["बेक्स", "Bakes"], ["केक स्टुडिओ", "Cake Studio"], ["बेक हाउस", "Bake House"]] },
  beauty: { classic: [["ब्युटी पार्लर", "Beauty Parlour"], ["ब्युटी केअर", "Beauty Care"], ["ब्युटी सेंटर", "Beauty Centre"]], modern: [["ब्युटी स्टुडिओ", "Beauty Studio"], ["सलॉन", "Salon"], ["मेकओव्हर्स", "Makeovers"]] },
  tailoring: { classic: [["टेलर्स", "Tailors"], ["बुटीक", "Boutique"], ["टेलरिंग सेंटर", "Tailoring Centre"]], modern: [["बुटीक", "Boutique"], ["फॅशन स्टुडिओ", "Fashion Studio"], ["डिझाइन्स", "Designs"]] },
  dairy: { classic: [["दुग्धालय", "Dugdhalay"], ["डेअरी", "Dairy"], ["डेअरी फार्म", "Dairy Farm"]], modern: [["डेअरी", "Dairy"], ["मिल्क", "Milk"], ["डेअरी प्रॉडक्ट्स", "Dairy Products"]] },
  farm: { classic: [["शेतमाल", "Shetmal"], ["कृषी उत्पादने", "Krushi Utpadane"], ["फार्म्स", "Farms"]], modern: [["फार्म्स", "Farms"], ["फ्रेश", "Fresh"], ["ॲग्रो", "Agro"]] },
  hardware: { classic: [["हार्डवेअर", "Hardware"], ["हार्डवेअर स्टोअर्स", "Hardware Stores"], ["ट्रेडर्स", "Traders"]], modern: [["हार्डवेअर", "Hardware"], ["टूल्स", "Tools"], ["हार्डवेअर मार्ट", "Hardware Mart"]] },
  electronics: { classic: [["इलेक्ट्रॉनिक्स", "Electronics"], ["मोबाईल शॉपी", "Mobile Shoppee"], ["मोबाईल्स", "Mobiles"]], modern: [["डिजिटल", "Digital"], ["मोबाईल्स", "Mobiles"], ["इलेक्ट्रॉनिक्स", "Electronics"]] },
  coaching: { classic: [["क्लासेस", "Classes"], ["शिकवणी वर्ग", "Shikavani Varg"], ["अभ्यासवर्ग", "Abhyasvarg"]], modern: [["ॲकॅडमी", "Academy"], ["क्लासेस", "Classes"], ["लर्निंग सेंटर", "Learning Centre"]] },
  clinic: { classic: [["क्लिनिक", "Clinic"], ["मेडिकल", "Medical"], ["मेडिकल स्टोअर्स", "Medical Stores"]], modern: [["क्लिनिक", "Clinic"], ["फार्मसी", "Pharmacy"], ["हेल्थ केअर", "Health Care"]] },
  construction: { classic: [["कन्स्ट्रक्शन्स", "Constructions"], ["बिल्डर्स", "Builders"], ["असोसिएट्स", "Associates"]], modern: [["इन्फ्रा", "Infra"], ["प्रोजेक्ट्स", "Projects"], ["कन्स्ट्रक्शन्स", "Constructions"]] },
  services: { classic: [["सर्व्हिसेस", "Services"], ["एंटरप्रायझेस", "Enterprises"], ["असोसिएट्स", "Associates"]], modern: [["कन्सल्टिंग", "Consulting"], ["सोल्यूशन्स", "Solutions"], ["कन्सल्टन्सी", "Consultancy"]] },
};

export type NameValues = { trade: Trade; feeling: Feeling; own: string; place: string };
/** A name has no Devanagari form when the owner typed their own word in English letters, and the other way round. */
export type BusinessName = { id: string; dev?: string; rom?: string; en: string; mr: string };

const DEVANAGARI = /^[\u0900-\u0963\u0970-\u097f\u200c\u200d ]+$/;
const LATIN = /^[A-Za-z ]+$/;
const clean = (raw: string) => raw.trim().replace(/\s+/g, " ");

export function wordError(raw: string, lang: ToolLang = "en") {
  const text = clean(raw);
  const mr = lang === "mr";
  if (!text) return undefined;
  if (!DEVANAGARI.test(text) && !LATIN.test(text)) return mr ? "फक्त अक्षरे लिहा, एका वेळी एकाच लिपीत." : "Use letters only, in one script at a time.";
  if ([...text].length < 2) return mr ? "किमान 2 अक्षरे लिहा." : "Use at least 2 letters.";
  if ([...text].length > 20) return mr ? "जास्तीत जास्त 20 अक्षरे लिहा." : "Use 20 letters or fewer.";
}

export const checkNames = (v: NameValues, lang: ToolLang = "en"): Errors<NameValues> => onlyErrors<NameValues>({ own: wordError(v.own, lang), place: wordError(v.place, lang) });

/** The same trade and feeling always give the same order, on the server and in the browser. */
function shuffled<T>(list: T[], key: string) {
  let seed = 2166136261;
  for (const c of key) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    const j = (seed >>> 8) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Every name for these answers. Names from the owner's own word come first. */
export function allNames(v: NameValues): BusinessName[] {
  const own = clean(v.own);
  const place = clean(v.place);
  const devPlace = place && DEVANAGARI.test(place) ? `, ${place}` : "";
  const romPlace = place && LATIN.test(place) ? `, ${place}` : "";
  const { classic, modern } = ENDINGS[v.trade];
  const endings = v.feeling === "modern" ? modern : classic;
  const names: BusinessName[] = [];

  if (own) {
    const dev = DEVANAGARI.test(own);
    for (const [d, r] of new Map([...endings, ...classic, ...modern].map((e) => [e[1], e])).values()) {
      const name = dev ? { dev: `${own} ${d}${devPlace}` } : { rom: `${own} ${r}${romPlace}` };
      names.push({ id: `own ${own} ${r}`, ...name, en: "Built from your own word", mr: "तुम्ही दिलेल्या शब्दावरून" });
    }
  }
  const words = shuffled(WORDS[v.feeling].filter((x) => !x.skip?.includes(v.trade)), `${v.trade}-${v.feeling}`);
  for (let round = 0; round < endings.length; round++) {
    words.forEach((x, i) => {
      const [d, r] = endings[(i + round) % endings.length];
      names.push({ id: `${x.rom} ${r}`, dev: `${x.dev} ${d}${devPlace}`, rom: `${x.rom} ${r}${romPlace}`, en: `${x.rom}: ${x.en}`, mr: `${x.dev}: ${x.mr}` });
    });
  }
  return names;
}

export const PAGE = 8;
/** One page of names; the pages start again after the last one. */
export function namesOnPage(v: NameValues, page: number) {
  const all = allNames(v);
  const pages = Math.ceil(all.length / PAGE);
  const at = page % pages;
  return { names: all.slice(at * PAGE, (at + 1) * PAGE), page: at + 1, pages, total: all.length };
}
