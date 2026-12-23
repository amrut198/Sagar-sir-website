import type { Block, Template } from "@/lib/templates/model";

const T = {
  mr: {
    title: "ना हरकत दाखल्यासाठी अर्ज", date: "दिनांक", to: "प्रति,", officer: "मा. सरपंच / ग्रामसेवक,", gp: (n: string, t: string, z: string) => [`ग्रामपंचायत ${n},`, `ता. ${t}, जि. ${z}`],
    subject: (b: string) => `**विषय:** ${b} हा व्यवसाय सुरू करण्यासाठी ना हरकत दाखला मिळणेबाबत.`, sir: "महोदय,",
    intro: (n: string, a: string) => `मी ${n}, रा. ${a}, आपणांस विनंतीपूर्वक अर्ज करतो/करते की, मला आपल्या ग्रामपंचायत हद्दीत खालील व्यवसाय सुरू करायचा आहे. व्यवसायाची व जागेची माहिती पुढीलप्रमाणे आहे.`,
    about: "व्यवसाय आणि जागेची माहिती", name: "व्यवसायाचे नाव", kind: "व्यवसायाचा प्रकार", work: "प्रत्यक्ष काय काम होणार", property: "मालमत्ता क्र. / घर क्र. / गट क्र.", place: "जागेचे ठिकाण", area: "वापरली जाणारी जागा", feet: "चौ. फूट", owner: "जागा कोणाची", hours: "कामाची वेळ", workers: "काम करणाऱ्यांची संख्या", power: "वीजभार", hp: "एचपी", water: "पाणी कोठून घेणार", waste: "कचरा व सांडपाण्याची व्यवस्था", noise: "आवाज, धूर किंवा वास",
    own: { own: "स्वतःच्या मालकीची", family: "कुटुंबातील सदस्याच्या मालकीची", rent: "भाड्याची" } as Record<string, string>,
    promise: "या व्यवसायासाठी आवश्यक असलेले इतर परवाने मी संबंधित विभागाकडून घेईन. शेजाऱ्यांना त्रास होणार नाही याची काळजी घेईन.",
    request: "तरी वरील व्यवसायासाठी मला ना हरकत दाखला मिळावा, ही विनंती. दाखला देता येत नसल्यास त्याची कारणे लेखी कळवावीत.",
    docs: "सोबत जोडलेली कागदपत्रे", yours: "आपला/आपली विश्वासू,", sign: "सही", mobile: "मोबाईल", consent: "जागामालकाची संमती",
    consentText: (o: string, p: string, n: string) => `मी ${o}, वरील मालमत्ता क्र. ${p} चा/ची मालक असून, ${n} यांनी या जागेत वर दिलेला व्यवसाय करण्यास माझी संमती आहे.`,
    ownerSign: "जागामालकाची सही आणि नाव", receipt: "अर्ज मिळाल्याची पोच (ग्रामपंचायतीसाठी)", inward: "आवक क्रमांक", received: "मिळाल्याचा दिनांक", stamp: "सही व शिक्का",
    decl: "स्वयंघोषणापत्र",
    declText: (n: string, a: string, r: string) => `मी ${n}, वय ${a} वर्षे, रा. ${r}, याद्वारे घोषित करतो/करते की:`,
    points: (b: string, p: string) => [`मी मालमत्ता क्र. ${p} येथे "${b}" या नावाने व्यवसाय करणार आहे.`, "अर्जात दिलेली व्यवसायाची, जागेची आणि मालकीची माहिती खरी आहे.", "जोडलेल्या प्रती मूळ कागदपत्रांच्या सत्य प्रती आहेत.", "कामाचा प्रकार, जागा किंवा यंत्रे बदलल्यास मी ग्रामपंचायतीला लेखी कळवीन.", "कायद्याने आवश्यक असलेले इतर परवाने घेतल्याशिवाय मी त्या परवान्यांची गरज असलेले काम सुरू करणार नाही."],
    truth: "वरील माहिती माझ्या माहितीप्रमाणे खरी आहे. ती खोटी आढळल्यास प्रचलित कायद्यानुसार होणाऱ्या कारवाईस मी जबाबदार राहीन.", spot: "ठिकाण", applicant: "अर्जदाराची सही आणि नाव",
  },
  en: {
    title: "APPLICATION FOR A NO-OBJECTION CERTIFICATE", date: "Date", to: "To,", officer: "The Sarpanch / Gram Sevak,", gp: (n: string, t: string, z: string) => [`Gram Panchayat ${n},`, `Taluka ${t}, District ${z}`],
    subject: (b: string) => `**Subject:** No-objection certificate to start this business: ${b}`, sir: "Respected Sir or Madam,",
    intro: (n: string, a: string) => `I, ${n}, living at ${a}, wish to start the business below within the limits of your gram panchayat. The details of the business and the place are as follows.`,
    about: "The business and the place", name: "Name of the business", kind: "Type of business", work: "What work will be done", property: "Property, house or gat number", place: "Location of the place", area: "Area used", feet: "sq. ft.", owner: "Who owns the place", hours: "Working hours", workers: "Number of workers", power: "Power load", hp: "HP", water: "Source of water", waste: "Waste and waste water", noise: "Noise, smoke or smell",
    own: { own: "The applicant", family: "A member of the applicant’s family", rent: "Taken on rent" } as Record<string, string>,
    promise: "I will take the other licences that this business needs from the departments concerned, and I will take care that the neighbours are not troubled.",
    request: "I request you to give me a no-objection certificate for this business. If it cannot be given, please let me know the reasons in writing.",
    docs: "Papers attached", yours: "Yours faithfully,", sign: "Signature", mobile: "Mobile", consent: "Consent of the owner of the place",
    consentText: (o: string, p: string, n: string) => `I, ${o}, own the property number ${p} given above. I agree that ${n} may run the business described here in this place.`,
    ownerSign: "Signature and name of the owner", receipt: "Acknowledgement (for the gram panchayat)", inward: "Inward number", received: "Received on", stamp: "Signature and stamp",
    decl: "SELF-DECLARATION",
    declText: (n: string, a: string, r: string) => `I, ${n}, aged ${a} years, living at ${r}, declare that:`,
    points: (b: string, p: string) => [`I will run a business named “${b}” at property number ${p}.`, "The details of the business, the place and its ownership in my application are true.", "The copies attached are true copies of the original papers.", "If the type of work, the place or the machines change, I will inform the gram panchayat in writing.", "I will not begin any work that needs another licence by law before I have that licence."],
    truth: "This information is true to the best of my knowledge. If it is found to be false, I will be responsible for action under the law in force.", spot: "Place", applicant: "Signature and name of the applicant",
  },
};

export const panchayatNoc: Template = {
  slug: "gram-panchayat-noc-format",
  langs: ["mr", "en"],
  fields: [
    { key: "panchayat", label: "Gram panchayat", group: "Where you apply", sample: "Wadgaon", sampleMr: "वडगाव" },
    { key: "taluka", label: "Taluka", half: true, sample: "Haveli", sampleMr: "हवेली" },
    { key: "district", label: "District", half: true, sample: "Pune", sampleMr: "पुणे" },
    { key: "date", label: "Date of the application", kind: "date", half: true, sample: "2026-12-23" },
    { key: "name", label: "Applicant’s full name", group: "You", sample: "Sunita Ramesh Jadhav", sampleMr: "सुनीता रमेश जाधव" },
    { key: "age", label: "Age", kind: "number", integer: true, min: 18, max: 100, half: true, sample: "34" },
    { key: "mobile", label: "Mobile", kind: "phone", half: true, sample: "98765 43210" },
    { key: "address", label: "Home address", maxLength: 160, sample: "House 112, Main Road, Wadgaon", sampleMr: "घर क्र. ११२, मुख्य रस्ता, वडगाव" },
    { key: "business", label: "Business name", shop: true, group: "The business", sample: "Sunita Flour Mill", sampleMr: "सुनीता पीठ गिरणी" },
    { key: "type", label: "Type of business", hint: "Use the words people in the village use.", sample: "Flour mill", sampleMr: "पीठ गिरणी" },
    { key: "work", label: "What will you do there?", kind: "long", maxLength: 220, sample: "Grinding wheat, jowar and dal that customers bring, and selling flour in small packs", sampleMr: "ग्राहकांनी आणलेले गहू, ज्वारी व डाळ दळून देणे आणि पिठाची छोटी पाकिटे विकणे" },
    { key: "hours", label: "Working hours", half: true, maxLength: 60, sample: "8 am to 8 pm", sampleMr: "सकाळी ८ ते रात्री ८" },
    { key: "workers", label: "Workers", hint: "Count yourself.", kind: "number", integer: true, max: 5000, half: true, sample: "2" },
    { key: "property", label: "Property, house or gat number", hint: "Copy it from the property tax receipt or the 7/12 extract.", half: true, maxLength: 40, group: "The place", sample: "118" },
    { key: "area", label: "Area used", kind: "number", suffix: "sq. ft.", max: 1_000_000, half: true, sample: "240" },
    { key: "place", label: "Location", hint: "Name something close to it that everybody knows.", maxLength: 140, sample: "Beside the primary school, Main Road", sampleMr: "प्राथमिक शाळेशेजारी, मुख्य रस्ता" },
    { key: "owner", label: "Who owns the place?", kind: "select", sample: "rent", options: [{ value: "own", label: "I own it" }, { value: "family", label: "Somebody in my family" }, { value: "rent", label: "It is on rent" }] },
    { key: "landlord", label: "Owner’s name", hint: "Needed when the place is not in your name.", sample: "Dattatray Shankar More", sampleMr: "दत्तात्रय शंकर मोरे" },
    { key: "power", label: "Power load", hint: "Add the HP of all motors.", kind: "number", suffix: "HP", max: 10000, half: true, group: "Effect on the neighbours", sample: "7.5" },
    { key: "water", label: "Source of water", half: true, maxLength: 60, sample: "Gram panchayat tap", sampleMr: "ग्रामपंचायत नळ" },
    { key: "waste", label: "Waste and waste water", kind: "long", maxLength: 200, sample: "Flour dust is swept daily and bran is given as cattle feed. No waste water.", sampleMr: "पिठाची धूळ रोज झाडली जाईल, कोंडा जनावरांच्या खाद्यासाठी दिला जाईल. सांडपाणी नाही." },
    { key: "noise", label: "Noise, smoke or smell", kind: "long", maxLength: 200, sample: "Motor sound during working hours. The machine stands on rubber pads. No smoke.", sampleMr: "कामाच्या वेळेत मोटारीचा आवाज. यंत्राखाली रबरी पॅड बसवले जातील. धूर नाही." },
  ],
  rows: [
    {
      key: "docs", label: "Papers attached", hint: "Write only the papers you are really attaching.", add: "Add a paper", max: 10, blankLines: 6,
      columns: [{ key: "doc", label: "Paper", sample: "", maxLength: 100 }],
      sample: [{ doc: "Copy of Aadhaar card" }, { doc: "Property tax receipt of the place, paid up to this year" }, { doc: "Rent agreement and the owner’s consent" }, { doc: "Self-declaration" }],
      sampleMr: [{ doc: "आधार कार्डची प्रत" }, { doc: "जागेची चालू वर्षापर्यंत भरलेली घरपट्टी पावती" }, { doc: "भाडेकरार आणि जागामालकाची संमती" }, { doc: "स्वयंघोषणापत्र" }],
    },
  ],
  check: (v) => ({ landlord: v.fields.owner !== "own" && v.fields.name?.trim() && !v.fields.landlord?.trim() ? "Write the owner’s name, or choose “I own it”." : undefined }),
  build: (d, lang) => {
    const w = T[lang];
    const owner = d.raw("owner");
    const unit = (key: string, u: string) => (d.raw(key) ? `${d.raw(key)} ${u}` : `${d.v(key)} ${u}`);
    const docs = d.rows("docs").map((r) => r.v("doc", "______________________________"));
    const needsConsent = d.blank || owner !== "own";
    return [
      { t: "title", text: w.title },
      { t: "sides", left: [w.to, w.officer, ...w.gp(d.v("panchayat"), d.v("taluka"), d.v("district"))], right: [`${w.date}: ${d.date("date")}`], rightAlign: true },
      { t: "p", text: w.subject(d.v("type")) },
      { t: "p", text: w.sir },
      { t: "p", text: w.intro(d.v("name", "______________________________"), d.v("address", "______________________________")) },
      { t: "head", text: w.about },
      {
        t: "pairs",
        rows: [
          [w.name, d.v("business")], [w.kind, d.v("type")], [w.work, d.v("work")], [w.property, `${d.v("property")}, ${d.v("place")}`], [w.area, unit("area", w.feet)],
          [w.owner, d.blank ? Object.values(w.own).join(" / ") : w.own[owner]], [`${w.hours} / ${w.workers}`, `${d.v("hours")} / ${d.v("workers")}`], [w.power, unit("power", w.hp)], [w.water, d.v("water")], [w.waste, d.v("waste")], [w.noise, d.v("noise")],
        ],
      },
      { t: "p", text: w.promise },
      { t: "p", text: w.request },
      { t: "head", text: w.docs },
      { t: "list", ordered: true, items: docs },
      { t: "sign", right: [w.yours, "", `${w.sign}: ${"_".repeat(16)}`, `**${d.v("name")}**`, `${w.mobile}: ${d.v("mobile")}`] },
      { t: "break" },
      { t: "title", text: w.decl },
      { t: "p", text: w.declText(d.v("name", "______________________________"), d.v("age", "____"), d.v("address", "______________________________")) },
      { t: "list", ordered: true, items: w.points(d.v("business"), d.v("property")) },
      { t: "p", text: w.truth },
      { t: "sign", left: [`${w.spot}: ${d.v("panchayat")}`, `${w.date}: ${d.date("date")}`], right: ["", w.applicant, `**${d.v("name")}**`] },
      ...(needsConsent ? ([{ t: "head", text: w.consent }, { t: "p", text: w.consentText(d.v("landlord", "______________________________"), d.v("property"), d.v("name")) }, { t: "sign", right: ["", w.ownerSign, `**${d.v("landlord")}**`] }] satisfies Block[]) : []),
      { t: "head", text: w.receipt },
      { t: "table", head: [w.inward, w.received, w.stamp], rows: [["\n", "", ""]] },
    ] satisfies Block[];
  },
};
