import { rupees } from "@/lib/tools/core";
import { LINE, type Block, type Template } from "@/lib/templates/model";
import { rupeesInWords } from "@/lib/templates/words";

const KINDS = { regular: ["Regular", "कायम स्वरूपी"], fixed: ["Fixed term", "ठराविक मुदतीसाठी"], contract: ["Contract", "कंत्राटी"] } as const;
const COVER = { both: ["EPF and ESIC will apply.", "भविष्य निर्वाह निधी (EPF) आणि कर्मचारी विमा (ESIC) लागू असेल."], epf: ["EPF will apply.", "भविष्य निर्वाह निधी (EPF) लागू असेल."], esic: ["ESIC will apply.", "कर्मचारी विमा (ESIC) लागू असेल."], none: ["EPF and ESIC do not apply at present.", "सध्या भविष्य निर्वाह निधी (EPF) आणि कर्मचारी विमा (ESIC) लागू नाही."] } as const;

const T = {
  en: {
    title: "OFFER LETTER", phone: "Phone", date: "Date", to: "To", dear: "Dear",
    subject: (r: string) => `**Subject: Offer for the post of ${r}**`,
    open: (r: string, s: string, p: string, j: string) => `We are happy to offer you the post of **${r}** at ${s}. You will work at ${p}. Your joining date is **${j}**. The terms of this offer are given below.`,
    job: "The job", rows: ["Type of employment", "You will report to", "Main duties", "Working hours", "Weekly off"],
    pay: "Your pay", payHead: ["Part of the pay", "Per month", "Per year"], total: "Total before deductions", words: "Per month, in words",
    paid: (x: string) => `We will pay your salary by the ${x} of the next month. Deductions required by law, if any, will be shown on your salary slip.`,
    terms: "Other terms",
    items: (o: { probation: string; notice: string; leave: string }) => [
      `**Probation:** the first ${o.probation} months. We will tell you in writing when it is complete.`,
      `**Notice:** either side can end this employment by giving ${o.notice} days’ notice in writing.`,
      `**Leave:** ${o.leave}. You will also get the holidays and leave that the law gives you.`,
      "**Trust:** please do not share our customer lists, prices or accounts with anybody outside the business, during the job or after it.",
      "**True information:** this offer depends on the details and papers you have given us being correct.",
    ],
    docs: "Please bring these papers on the first day",
    reply: (x: string) => `If you accept, please sign one copy and return it to us by **${x}**. After that date the offer ends, unless we agree on a new date.`,
    law: "The formal appointment letter will be given to you on or before the joining date. Your rights under the law remain the same, whatever is written in this letter.",
    for: "For", signer: "Name, post and signature",
    acceptTitle: "ACCEPTANCE", accept: (r: string, j: string) => `I have read and understood this letter. I accept the post of ${r} and will join on ${j}.`, candidate: "Signature of the candidate",
    page2: "DETAILS FOR THE APPOINTMENT LETTER", page2Sub: "To be completed on or before the joining date",
    list: ["Full name", "Date of birth", "Father’s or mother’s name", "Labour Identification Number (LIN) of the business", "UAN or ESIC number, if available", "Designation", "Type of employment", "Skill category (unskilled, semi-skilled, skilled, highly skilled)", "Date of joining", "Basic pay and dearness allowance", "Other allowances", "EPF and ESIC", "Main duties", "Maternity benefit, for women employees", "Any other information"],
    maternity: "As the law provides", aadhaar: "Take the Aadhaar number only with the person’s written consent.",
  },
  mr: {
    title: "नोकरीचा प्रस्ताव (ऑफर लेटर)", phone: "फोन", date: "दिनांक", to: "प्रति", dear: "नमस्कार",
    subject: (r: string) => `**विषय: ${r} या पदासाठी नोकरीचा प्रस्ताव**`,
    open: (r: string, s: string, p: string, j: string) => `${s} येथे **${r}** या पदावर काम करण्यासाठी आम्ही तुम्हाला आनंदाने प्रस्ताव देत आहोत. कामाचे ठिकाण ${p} असेल. रुजू होण्याची तारीख **${j}** आहे. या प्रस्तावाच्या अटी खाली दिल्या आहेत.`,
    job: "कामाची माहिती", rows: ["नोकरीचा प्रकार", "कामाचा अहवाल कोणाला द्यायचा", "मुख्य कामे", "कामाची वेळ", "साप्ताहिक सुट्टी"],
    pay: "पगार", payHead: ["पगाराचा भाग", "दरमहा", "दरवर्षी"], total: "कपातीपूर्वी एकूण", words: "दरमहा, अक्षरी",
    paid: (x: string) => `पगार पुढील महिन्याच्या ${x} तारखेपर्यंत दिला जाईल. कायद्यानुसार काही कपात असल्यास ती पगार पावतीवर दाखवली जाईल.`,
    terms: "इतर अटी",
    items: (o: { probation: string; notice: string; leave: string }) => [
      `**परिवीक्षा काळ:** पहिले ${o.probation} महिने. हा काळ पूर्ण झाल्यावर आम्ही लेखी कळवू.`,
      `**पूर्वसूचना:** दोन्हीपैकी कोणीही ${o.notice} दिवसांची लेखी सूचना देऊन ही नोकरी संपवू शकते.`,
      `**रजा:** ${o.leave}. याशिवाय कायद्याने मिळणाऱ्या सुट्ट्या आणि रजा लागू राहतील.`,
      "**गोपनीयता:** ग्राहकांची यादी, दर किंवा हिशोब व्यवसायाबाहेरील कोणालाही देऊ नये. ही अट नोकरी संपल्यानंतरही लागू राहील.",
      "**खरी माहिती:** तुम्ही दिलेली माहिती आणि कागदपत्रे खरी आहेत, या विश्वासावर हा प्रस्ताव दिला आहे.",
    ],
    docs: "पहिल्या दिवशी ही कागदपत्रे आणावीत",
    reply: (x: string) => `प्रस्ताव मान्य असल्यास एका प्रतीवर सही करून ती **${x}** पर्यंत आमच्याकडे द्यावी. नवीन तारीख ठरली नसल्यास त्यानंतर हा प्रस्ताव संपेल.`,
    law: "औपचारिक नियुक्तीपत्र रुजू होण्याच्या तारखेपूर्वी किंवा त्या दिवशी दिले जाईल. या पत्रात काहीही लिहिले असले तरी कायद्याने मिळणारे तुमचे हक्क कायम राहतील.",
    for: "करिता", signer: "नाव, पद आणि सही",
    acceptTitle: "स्वीकृती", accept: (r: string, j: string) => `मी हे पत्र वाचले असून ते मला समजले आहे. ${r} हे पद मला मान्य आहे. मी ${j} रोजी कामावर रुजू होईन.`, candidate: "उमेदवाराची सही",
    page2: "नियुक्तीपत्रासाठी माहिती", page2Sub: "रुजू होण्याच्या तारखेपूर्वी किंवा त्या दिवशी भरावी",
    list: ["पूर्ण नाव", "जन्मतारीख", "वडिलांचे किंवा आईचे नाव", "व्यवसायाचा कामगार ओळख क्रमांक (LIN)", "UAN किंवा ESIC क्रमांक, असल्यास", "पद", "नोकरीचा प्रकार", "कौशल्य गट (अकुशल, अर्धकुशल, कुशल, उच्च कुशल)", "रुजू होण्याची तारीख", "मूळ वेतन आणि महागाई भत्ता", "इतर भत्ते", "भविष्य निर्वाह निधी आणि कर्मचारी विमा", "मुख्य कामे", "महिला कर्मचाऱ्यांसाठी प्रसूती लाभ", "इतर माहिती"],
    maternity: "कायद्यानुसार", aadhaar: "आधार क्रमांक संबंधित व्यक्तीच्या लेखी संमतीनेच घ्यावा.",
  },
};

export const offerLetter: Template = {
  slug: "offer-letter-format",
  langs: ["en", "mr"],
  fields: [
    { key: "shop", label: "Your business name", shop: true, sample: "Sahyadri Home Appliances", sampleMr: "सह्याद्री होम अप्लायन्सेस" },
    { key: "address", label: "Your address", kind: "long", maxLength: 200, sample: "Shop 7, Main Road, Chinchwad, Pune", sampleMr: "दुकान ७, मुख्य रस्ता, चिंचवड, पुणे" },
    { key: "phone", label: "Phone", kind: "phone", half: true, sample: "98765 43210" },
    { key: "date", label: "Date of the letter", kind: "date", half: true, sample: "2026-12-23" },
    { key: "candidate", label: "Candidate’s full name", group: "Candidate", sample: "Rohini Anil Jadhav", sampleMr: "रोहिणी अनिल जाधव" },
    { key: "home", label: "Candidate’s address", kind: "long", maxLength: 200, sample: "Room 12, Sai Chawl, Akurdi, Pune", sampleMr: "खोली १२, साई चाळ, आकुर्डी, पुणे" },
    { key: "role", label: "Post", hint: "The name of the job, such as counter sales or accountant.", group: "The job", sample: "Counter Sales Executive", sampleMr: "काउंटर विक्री प्रतिनिधी" },
    { key: "kind", label: "Type of employment", kind: "select", half: true, sample: "regular", options: [{ value: "regular", label: "Regular" }, { value: "fixed", label: "Fixed term" }, { value: "contract", label: "Contract" }] },
    { key: "joining", label: "Joining date", kind: "date", half: true, sample: "2027-01-11" },
    { key: "place", label: "Place of work", sample: "our Chinchwad shop", sampleMr: "आमचे चिंचवड येथील दुकान" },
    { key: "manager", label: "Reports to", sample: "Sunil More, shop manager", sampleMr: "सुनील मोरे, दुकान व्यवस्थापक" },
    { key: "duties", label: "Main duties", hint: "Three or four duties are enough.", kind: "long", maxLength: 320, sample: "Helping customers at the counter, making bills, calling customers about delivery, and keeping the display clean", sampleMr: "ग्राहकांना माहिती देणे, बिल बनवणे, डिलिव्हरीसाठी ग्राहकांना फोन करणे आणि मांडणी नीट ठेवणे" },
    { key: "hours", label: "Working hours", sample: "10.30 am to 7.30 pm, with one hour for lunch", sampleMr: "सकाळी १०.३० ते सायंकाळी ७.३०, जेवणासाठी एक तास सुट्टी" },
    { key: "off", label: "Weekly off", sample: "Every Thursday", sampleMr: "दर गुरुवारी" },
    { key: "payday", label: "Salary will be paid by", hint: "Day of the next month, such as 7th.", half: true, maxLength: 12, group: "Terms", sample: "7th", sampleMr: "७" },
    { key: "cover", label: "EPF and ESIC", kind: "select", half: true, sample: "none", options: [{ value: "none", label: "Not at present" }, { value: "both", label: "Both apply" }, { value: "epf", label: "Only EPF" }, { value: "esic", label: "Only ESIC" }] },
    { key: "probation", label: "Probation", kind: "number", suffix: "months", max: 12, integer: true, half: true, sample: "3" },
    { key: "notice", label: "Notice", kind: "number", suffix: "days", max: 180, integer: true, half: true, sample: "30" },
    { key: "leave", label: "Leave", sample: "8 days of casual leave in a year", sampleMr: "वर्षाला ८ दिवस नैमित्तिक रजा" },
    { key: "papers", label: "Papers to bring", kind: "long", maxLength: 320, sample: "Identity proof, address proof, education certificates, bank passbook and two photos", sampleMr: "ओळखीचा पुरावा, पत्त्याचा पुरावा, शैक्षणिक प्रमाणपत्रे, बँक पासबुक आणि दोन फोटो" },
    { key: "reply", label: "Last date to accept", kind: "date", half: true, sample: "2026-12-30" },
    { key: "extra", label: "Second page", hint: "Details the appointment letter needs.", kind: "select", half: true, sample: "yes", options: [{ value: "yes", label: "Add it" }, { value: "no", label: "Leave it out" }] },
    { key: "signer", label: "Who will sign for the business?", sample: "Meera Deshmukh, owner", sampleMr: "मीरा देशमुख, मालक" },
  ],
  rows: [
    {
      key: "pay", label: "Pay per month", hint: "Write each part on its own line.", add: "Add a part", max: 8, blankLines: 4,
      columns: [
        { key: "name", label: "Part", half: true, maxLength: 60, sample: "" },
        { key: "amount", label: "Amount", kind: "number", prefix: "₹", max: 5_000_000, half: true, sample: "" },
      ],
      sample: [{ name: "Basic pay", amount: "11000" }, { name: "House rent allowance", amount: "4000" }, { name: "Travel allowance", amount: "2000" }],
      sampleMr: [{ name: "मूळ वेतन", amount: "11000" }, { name: "घरभाडे भत्ता", amount: "4000" }, { name: "प्रवास भत्ता", amount: "2000" }],
    },
  ],
  check: (v) => {
    const { date, reply, joining } = v.fields;
    return {
      reply: reply && date && reply < date ? "This date is before the date of the letter." : reply && joining && reply > joining ? "This date is after the joining date." : undefined,
      joining: joining && date && joining < date ? "The joining date is before the date of the letter." : undefined,
    };
  },
  build: (d, lang) => {
    const w = T[lang];
    const k = lang === "mr" ? 1 : 0;
    const parts = d.rows("pay").map((r) => ({ name: r.raw("name"), amount: r.n("amount") }));
    const sum = parts.reduce((a, p) => a + (p.amount || 0), 0);
    const money = (n: number) => (d.blank || Number.isNaN(n) ? "" : rupees(n));
    const kind = d.blank ? LINE : KINDS[d.raw("kind") as keyof typeof KINDS][k];
    const cover = d.blank ? LINE + LINE : COVER[d.raw("cover") as keyof typeof COVER][k];
    const role = d.v("role");
    const joining = d.date("joining");
    const shop = d.v("shop", LINE + LINE);
    const num = (key: string) => d.v(key, "______");
    const blocks: Block[] = [
      { t: "title", text: shop, sub: `${d.v("address", LINE + LINE)}  |  ${w.phone}: ${d.v("phone")}` },
      { t: "p", text: `**${w.title}**`, align: "center" },
      { t: "p", text: `${w.date}: ${d.date("date")}`, align: "right" },
      { t: "sides", left: [`${w.to},`, `**${d.v("candidate")}**`, d.v("home", LINE + LINE)], right: [] },
      { t: "p", text: w.subject(role) },
      { t: "p", text: `${w.dear} ${d.v("candidate")},` },
      { t: "p", text: w.open(role, shop, d.v("place"), joining) },
      { t: "head", text: w.job },
      { t: "pairs", rows: [[w.rows[0], kind], [w.rows[1], d.v("manager")], [w.rows[2], d.v("duties", LINE + LINE)], [w.rows[3], d.v("hours")], [w.rows[4], d.v("off")]] },
      { t: "head", text: w.pay },
      { t: "table", head: w.payHead, rows: [...parts.map((p) => [p.name, money(p.amount), money(p.amount * 12)]), [w.total, money(sum), money(sum * 12)]], strong: [parts.length], align: ["left", "right", "right"], widths: [3, 2, 2] },
      { t: "p", text: `${w.words}: ${d.blank || !sum ? LINE + LINE : rupeesInWords(sum, lang)}` },
      { t: "p", text: `${w.paid(num("payday"))} ${cover}` },
      { t: "head", text: w.terms },
      { t: "list", ordered: true, items: w.items({ probation: num("probation"), notice: num("notice"), leave: d.v("leave", LINE + LINE) }) },
      { t: "head", text: w.docs },
      { t: "p", text: d.v("papers", LINE + LINE + LINE) },
      { t: "p", text: w.reply(d.date("reply")) },
      { t: "p", text: w.law },
      { t: "sign", right: [`${w.for} ${shop}`, "", "", d.v("signer"), w.signer] },
      { t: "head", text: w.acceptTitle },
      { t: "p", text: w.accept(role, joining) },
      { t: "sign", left: [`${w.date}: ${LINE}`], right: [d.v("candidate"), w.candidate] },
    ];
    if (d.raw("extra") === "yes") {
      const known: Record<number, string> = d.blank ? {} : { 0: d.v("candidate"), 5: role, 6: kind, 8: joining, 11: cover, 12: d.v("duties") };
      blocks.push({ t: "break" }, { t: "title", text: w.page2, sub: w.page2Sub }, { t: "pairs", rows: w.list.map((label, i) => [`${i + 1}. ${label}`, i === 13 ? w.maternity : (known[i] ?? LINE)]) }, { t: "p", text: w.aadhaar, small: true });
    }
    return blocks;
  },
};
