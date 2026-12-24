export type Lang = "en" | "mr";

/* The words around the articles. English is in the page; Marathi is used by the pages under /blog-mr, which load when a visitor reads in Marathi. */
export const words = {
  en: {
    home: "Home", blog: "Blog", title: ["The Sagar Babar", "blog"], intro: "A rule changes, a scheme opens, a buyer does not pay. We read the notices and the reports, and tell you what it means for a small business in Maharashtra. Every article lists its sources, so that you can check them yourself.",
    byTopic: "All articles by topic", topics: "Topics", all: "All", read: "Read", search: "Search articles", none: "No articles found", tryAgain: "Try a shorter word, or choose another topic.", showAll: "Show all articles",
    found: (n: number) => `${n} ${n === 1 ? "article" : "articles"} found`, pages: "Pages", previous: "Previous page", next: "Next page", cover: (t: string) => `Cover photo of the article: ${t}`,
    tldr: "TL;DR", contents: "On this page", faqs: "FAQs", aboutAuthor: "About the author", writtenBy: (a: string) => `Written by ${a}`,
    author: ["We are the people behind Sagar Babar’s courses, podcast and mentorship for small business owners in Maharashtra. We link the sources of each article and write the date on which we checked them. If you find a mistake, write to", "and we will correct it."],
    whereNext: "Where to go next", course: "Learn the basics nobody taught you", courseText: "Business 1.0 covers pricing, cash flow, team and sales in simple Marathi. You get 15 modules, worksheets and lifetime access for ₹999.", courseButton: "SEE BUSINESS 1.0",
    related: "Related articles", back: "Back to all articles", breadcrumb: "Breadcrumb",
    copy: "Copy page", copied: "Copied", failed: "Could not copy", view: "View as Markdown", download: "Download as .md", ask: (site: string) => `Open in ${site}`, prompt: "Read this page and help me understand it:",
  },
  mr: {
    home: "मुख्यपृष्ठ", blog: "ब्लॉग", title: ["सागर बाबर", "ब्लॉग"], intro: "एखादा नियम बदलतो, योजना सुरू होते, ग्राहक पैसे देत नाही. आम्ही सूचना आणि अहवाल वाचतो आणि महाराष्ट्रातल्या छोट्या व्यवसायासाठी त्याचा अर्थ काय ते सांगतो. प्रत्येक लेखात माहितीचे स्रोत दिले आहेत, म्हणजे तुम्ही स्वतः तपासू शकता.",
    byTopic: "विषयानुसार सर्व लेख", topics: "विषय", all: "सर्व", read: "वाचा", search: "लेख शोधा", none: "लेख सापडला नाही", tryAgain: "छोटा शब्द वापरून पहा किंवा दुसरा विषय निवडा.", showAll: "सर्व लेख दाखवा",
    found: (n: number) => `${n} लेख सापडले`, pages: "पाने", previous: "मागील पान", next: "पुढील पान", cover: (t: string) => `लेखाचा मुख्य फोटो: ${t}`,
    tldr: "थोडक्यात", contents: "या पानावर", faqs: "नेहमीचे प्रश्न", aboutAuthor: "लेखकाबद्दल", writtenBy: (a: string) => `लेखन: ${a}`,
    author: ["महाराष्ट्रातील छोट्या व्यावसायिकांसाठी सागर बाबर यांचे कोर्स, पॉडकास्ट आणि मेंटरशिप आम्ही चालवतो. प्रत्येक लेखात माहितीच्या स्रोतांच्या लिंक आणि आम्ही ते कधी तपासले ती तारीख देतो. चूक आढळली, तर", "वर लिहा, आम्ही ती दुरुस्त करू."],
    whereNext: "पुढे काय वाचावे", course: "कोणीच न शिकवलेल्या मूलभूत गोष्टी शिका", courseText: "बिझनेस 1.0 मध्ये किंमत, कॅश फ्लो, टीम आणि विक्री सोप्या मराठीत शिकवली आहे. ₹999 मध्ये 15 मॉड्यूल्स, वर्कशीट्स मिळतात आणि कोर्स आयुष्यभर वापरता येतो.", courseButton: "बिझनेस 1.0 पहा",
    related: "संबंधित लेख", back: "सर्व लेखांकडे परत", breadcrumb: "पानाचा मार्ग",
    copy: "लेख कॉपी करा", copied: "कॉपी झाला", failed: "कॉपी झाला नाही", view: "Markdown मध्ये पहा", download: ".md फाइल डाउनलोड करा", ask: (site: string) => `${site} मध्ये उघडा`, prompt: "हे पान वाचा आणि मला सोप्या मराठीत समजावून सांगा:",
  },
};

export const categoryMr: Record<string, string> = { schemes: "योजना आणि कर्ज", money: "पैसा आणि कर", selling: "विक्री आणि मार्केटिंग" };
