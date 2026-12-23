import { count, rupees } from "@/lib/tools/core";
import { LINE, type Block, type Template } from "@/lib/templates/model";

const BANK = { one: ["any one partner", "कोणताही एक भागीदार"], two: ["any two partners together", "कोणतेही दोन भागीदार एकत्र"], all: ["all the partners together", "सर्व भागीदार एकत्र"] } as const;
type W = { place: string; date: string; firm: string; business: string; address: string; start: string; bank: string; how: string; limit: string; interest: string; notice: string; pay: string; city: string; none: boolean };

const T = {
  en: {
    title: "DEED OF PARTNERSHIP", made: (o: W) => `This deed of partnership is made at **${o.place}** on **${o.date}** between the partners named below.`,
    head: ["No.", "Name", "Age", "Address"], call: "In this deed they are together called “the partners”.",
    why: "The partners have agreed to run a business together. They sign this deed so that each of them knows the terms.",
    money: ["No.", "Partner", "Capital", "Share in profit and loss", "Pay per month"], total: "Total", noPay: "No pay",
    clauses: (o: W): [string, string[]][] => [
      ["1. Name and business", [`The business will run under the name **${o.firm}**. Its work will be: ${o.business}. The partners can add another business only if all of them agree in writing.`]],
      ["2. Place", [`The main place of business is ${o.address}. The partners can open a branch or move the business if all of them agree.`]],
      ["3. Start and duration", [`The partnership starts on ${o.start}. It continues until it is ended under this deed. A partner may leave only in the way given in clause 11.`]],
      ["4. Capital, shares and pay", ["The capital, the share in profit and loss, and the monthly pay of each partner are given in the table under this heading.", "No partner may take back capital without the written agreement of all the partners. If the firm needs more money, the partners will decide in writing who brings it and if it counts as capital or as a loan.", "Pay is for partners who work in the business. It is counted within the limit that the income tax law allows to the firm. All partners must agree in writing before the pay is changed."]],
      ["5. Interest on capital", [o.none ? "The firm will not pay interest on capital." : `The firm will pay simple interest of ${o.interest}% a year on the capital of each partner, and never more than the rate that the income tax law allows to the firm. No interest is paid for a year in which the firm makes a loss.`]],
      ["6. Bank account", [`The firm will have an account at ${o.bank} or at another bank that all the partners choose. ${o.how[0].toUpperCase()}${o.how.slice(1)} can sign cheques and approve payments. All money of the firm goes into this account. No partner will use it for personal expenses.`]],
      ["7. Duties of the partners", ["Every partner will work honestly for the firm, give true accounts to the others and share all information about the business.", "No partner will run a competing business without the written agreement of the others."]],
      ["8. Decisions that need everybody", [`One partner alone cannot take a loan, give a guarantee, sell or buy property, or make any single promise or purchase above ${o.limit} for the firm. These steps need the written agreement of all the partners. Daily decisions can be taken by the partner who looks after that work.`]],
      ["9. Accounts", ["The firm will keep proper books at its main place. Every partner can see them and copy them at any reasonable time.", "The accounts close on 31 March every year. The profit or loss, after all expenses, interest and pay, is divided in the shares given in clause 4. All partners sign the final accounts."]],
      ["10. New partner", ["A new partner can join only if all the existing partners agree in writing. A new or changed deed will be signed before the new partner starts."]],
      ["11. When a partner wants to leave", [`A partner who wants to leave must give ${o.notice} months’ notice in writing to all the others. The other partners can continue the business under the same name.`, "The firm will tell its customers, suppliers, bank and the authorities about the change without delay."]],
      ["12. Death or long illness of a partner", ["The firm does not end when a partner dies, if at least two partners remain and want to continue. If only one remains, the partnership ends and the accounts are settled. The legal heirs get the partner’s share as given in clause 13. They become partners only if they and all the other partners agree in writing.", "If a partner cannot work for more than six months because of illness, the partners will meet and decide the pay and the duties for that time."]],
      ["13. Payment to a partner who leaves", [`Accounts will be made up to the last day of the partner. The amount is the partner’s capital, plus or minus the share in profit or loss up to that day, plus loans given to the firm, minus money due to the firm. If the partners do not agree on the value of the business or its goodwill, a chartered accountant chosen by both sides will decide it. The firm will pay the amount within ${o.pay} months.`]],
      ["14. Disputes", [`The partners will first meet and try to settle any dispute. If it is not settled in 30 days, one arbitrator accepted by all sides will decide it under the Arbitration and Conciliation Act, 1996. The arbitration will take place in ${o.city}.`]],
      ["15. End of the firm", ["The partners can end the firm if all of them agree in writing. The property will be used in this order: debts to outsiders, loans given by partners, capital of the partners. What remains is divided in the shares given in clause 4."]],
      ["16. Law and changes", ["For anything that is not written here, the Indian Partnership Act, 1932 applies. This deed can be changed only in writing, with the signature of all the partners."]],
    ],
    signed: "The partners have read this deed, understood it and signed it on the date given above.", partners: "Partners", witness: "Witnesses", signHead: ["Name", "Signature"], witHead: ["Name and address", "Signature"],
    note: "Sample only. Show this deed to a lawyer or chartered accountant before you sign it, and print the final deed on stamp paper of the correct value.",
  },
  mr: {
    title: "भागीदारी करारनामा", made: (o: W) => `हा भागीदारी करारनामा **${o.place}** येथे दिनांक **${o.date}** रोजी खालील भागीदारांमध्ये करण्यात येत आहे.`,
    head: ["क्र.", "नाव", "वय", "पत्ता"], call: "या करारनाम्यात वरील सर्वांचा उल्लेख एकत्रितपणे “भागीदार” असा केला आहे.",
    why: "भागीदारांनी एकत्र व्यवसाय करण्याचे ठरवले आहे. प्रत्येकाला अटी स्पष्टपणे माहीत असाव्यात म्हणून हा करारनामा लिहून ठेवत आहोत.",
    money: ["क्र.", "भागीदार", "भांडवल", "नफा व तोट्यातील हिस्सा", "दरमहा मोबदला"], total: "एकूण", noPay: "मोबदला नाही",
    clauses: (o: W): [string, string[]][] => [
      ["१. नाव आणि व्यवसाय", [`हा व्यवसाय **${o.firm}** या नावाने चालवला जाईल. व्यवसायाचे स्वरूप: ${o.business}. सर्व भागीदारांची लेखी संमती असेल तरच दुसरा व्यवसाय सुरू करता येईल.`]],
      ["२. व्यवसायाचे ठिकाण", [`व्यवसायाचे मुख्य ठिकाण ${o.address} हे आहे. सर्व भागीदारांच्या संमतीने शाखा सुरू करता येईल किंवा ठिकाण बदलता येईल.`]],
      ["३. सुरुवात आणि कालावधी", [`ही भागीदारी दिनांक ${o.start} पासून सुरू होईल. या करारनाम्यानुसार ती संपवली जाईपर्यंत चालू राहील. भागीदाराला कलम ११ मध्ये दिलेल्या पद्धतीनेच बाहेर पडता येईल.`]],
      ["४. भांडवल, हिस्सा आणि मोबदला", ["प्रत्येक भागीदाराचे भांडवल, नफा व तोट्यातील हिस्सा आणि दरमहा मोबदला या कलमाखालील तक्त्यात दिला आहे.", "सर्व भागीदारांच्या लेखी संमतीशिवाय कोणीही भांडवल परत घेणार नाही. व्यवसायाला अधिक पैशांची गरज पडल्यास ते कोण देणार आणि ते भांडवल मानायचे की कर्ज, हे सर्व भागीदार लेखी ठरवतील.", "व्यवसायात प्रत्यक्ष काम करणाऱ्या भागीदारांनाच मोबदला मिळेल. आयकर कायद्याने फर्मला दिलेल्या मर्यादेतच हा मोबदला राहील. तो बदलण्यासाठी सर्व भागीदारांची लेखी संमती लागेल."]],
      ["५. भांडवलावरील व्याज", [o.none ? "भांडवलावर व्याज दिले जाणार नाही." : `प्रत्येक भागीदाराच्या भांडवलावर दरसाल ${o.interest}% सरळ व्याज दिले जाईल. आयकर कायद्याने फर्मला परवानगी दिलेल्या दरापेक्षा जास्त व्याज दिले जाणार नाही. ज्या वर्षी तोटा होईल त्या वर्षी व्याज दिले जाणार नाही.`]],
      ["६. बँक खाते", [`फर्मचे खाते ${o.bank} येथे किंवा सर्व भागीदारांनी निवडलेल्या दुसऱ्या बँकेत असेल. धनादेशावर सही करण्याचा आणि पैसे देण्यास मंजुरी देण्याचा अधिकार असा असेल: ${o.how}. फर्मचे सर्व पैसे याच खात्यात जमा होतील. कोणताही भागीदार हे खाते वैयक्तिक खर्चासाठी वापरणार नाही.`]],
      ["७. भागीदारांची कर्तव्ये", ["प्रत्येक भागीदार फर्मसाठी प्रामाणिकपणे काम करेल, इतरांना खरा हिशोब देईल आणि व्यवसायाची सर्व माहिती सांगेल.", "इतर भागीदारांच्या लेखी संमतीशिवाय कोणीही स्पर्धक व्यवसाय करणार नाही."]],
      ["८. सर्वांच्या संमतीने घ्यायचे निर्णय", [`कर्ज घेणे, हमी देणे, मालमत्ता विकणे किंवा खरेदी करणे, तसेच ${o.limit} पेक्षा जास्त रकमेचा कोणताही एक व्यवहार करणे, यासाठी सर्व भागीदारांची लेखी संमती लागेल. रोजचे निर्णय ते काम पाहणारा भागीदार घेऊ शकेल.`]],
      ["९. हिशोब", ["फर्मच्या हिशोबाची पुस्तके मुख्य ठिकाणी ठेवली जातील. प्रत्येक भागीदाराला ती योग्य वेळी पाहता येतील आणि त्यांची प्रत घेता येईल.", "दरवर्षी ३१ मार्चला हिशोब पूर्ण केला जाईल. सर्व खर्च, व्याज आणि मोबदला वजा केल्यानंतरचा नफा किंवा तोटा कलम ४ मधील हिश्श्याप्रमाणे वाटला जाईल. अंतिम हिशोबावर सर्व भागीदार सही करतील."]],
      ["१०. नवीन भागीदार", ["सर्व विद्यमान भागीदारांची लेखी संमती असेल तरच नवीन भागीदार घेता येईल. त्यापूर्वी नवीन किंवा सुधारित करारनामा केला जाईल."]],
      ["११. भागीदाराला बाहेर पडायचे असल्यास", [`बाहेर पडणाऱ्या भागीदाराने इतर सर्व भागीदारांना ${o.notice} महिने आधी लेखी सूचना द्यावी. इतर भागीदार त्याच नावाने व्यवसाय चालू ठेवू शकतील.`, "हा बदल फर्म विलंब न करता ग्राहक, पुरवठादार, बँक आणि संबंधित कार्यालयांना कळवेल."]],
      ["१२. भागीदाराचा मृत्यू किंवा दीर्घ आजार", ["भागीदाराचा मृत्यू झाल्यास, किमान दोन भागीदार उरले असतील आणि त्यांना व्यवसाय चालू ठेवायचा असेल, तर फर्म संपणार नाही. एकच भागीदार उरल्यास भागीदारी संपेल आणि हिशोब पूर्ण केला जाईल. मृत भागीदाराच्या कायदेशीर वारसांना कलम १३ प्रमाणे रक्कम मिळेल. वारस आणि इतर सर्व भागीदार यांची लेखी संमती असेल तरच वारस भागीदार होतील.", "आजारपणामुळे भागीदार सहा महिन्यांपेक्षा जास्त काळ काम करू शकला नाही, तर त्या काळातील मोबदला आणि कामाची वाटणी सर्व भागीदार बैठकीत ठरवतील."]],
      ["१३. बाहेर पडणाऱ्या भागीदाराला द्यायची रक्कम", [`भागीदाराच्या शेवटच्या दिवसापर्यंतचा हिशोब केला जाईल. त्याचे भांडवल, त्या दिवसापर्यंतच्या नफ्यातील किंवा तोट्यातील हिस्सा आणि त्याने फर्मला दिलेले कर्ज यांतून त्याच्याकडून येणे असलेली रक्कम वजा केली जाईल. व्यवसायाची किंवा नावलौकिकाची (गुडविल) किंमत मान्य न झाल्यास दोन्ही बाजूंनी निवडलेला सनदी लेखापाल ती ठरवेल. फर्म ही रक्कम ${o.pay} महिन्यांच्या आत देईल.`]],
      ["१४. वाद", [`वाद झाल्यास भागीदार प्रथम एकत्र बसून तो सोडवण्याचा प्रयत्न करतील. ३० दिवसांत तो सुटला नाही, तर सर्वांना मान्य असलेला एक लवाद, लवाद आणि सलोखा अधिनियम, १९९६ नुसार निर्णय देईल. लवादाचे ठिकाण ${o.city} असेल.`]],
      ["१५. फर्म संपवणे", ["सर्व भागीदारांच्या लेखी संमतीने फर्म संपवता येईल. फर्मच्या मालमत्तेतून प्रथम बाहेरील देणी, नंतर भागीदारांनी दिलेली कर्जे आणि त्यानंतर भागीदारांचे भांडवल दिले जाईल. उरलेली रक्कम कलम ४ मधील हिश्श्याप्रमाणे वाटली जाईल."]],
      ["१६. कायदा आणि बदल", ["या करारनाम्यात न लिहिलेल्या बाबींसाठी भारतीय भागीदारी अधिनियम, १९३२ लागू राहील. सर्व भागीदारांच्या सहीने, लेखी स्वरूपातच या करारनाम्यात बदल करता येईल."]],
    ],
    signed: "सर्व भागीदारांनी हा करारनामा वाचून, समजून घेऊन वरील तारखेला त्यावर सही केली आहे.", partners: "भागीदार", witness: "साक्षीदार", signHead: ["नाव", "सही"], witHead: ["नाव आणि पत्ता", "सही"],
    note: "हा केवळ नमुना आहे. सही करण्यापूर्वी तो वकील किंवा सनदी लेखापालांना दाखवावा. अंतिम करारनामा योग्य किमतीच्या मुद्रांक कागदावर छापावा.",
  },
};

export const partnershipDeed: Template = {
  slug: "partnership-deed",
  langs: ["en", "mr"],
  fields: [
    { key: "shop", label: "Name of the firm", shop: true, sample: "Shree Krushna Masale", sampleMr: "श्री कृष्ण मसाले" },
    { key: "business", label: "What will the firm do?", kind: "long", maxLength: 240, sample: "making, packing and selling spices and dry snacks", sampleMr: "मसाले आणि कोरडे खाद्यपदार्थ तयार करणे, त्यांचे पॅकिंग आणि विक्री करणे" },
    { key: "address", label: "Main place of business", kind: "long", maxLength: 200, sample: "Shed 3, Market Yard Road, Satara", sampleMr: "शेड ३, मार्केट यार्ड रस्ता, सातारा" },
    { key: "date", label: "Date of the deed", kind: "date", half: true, sample: "2027-01-04" },
    { key: "start", label: "Partnership starts on", kind: "date", half: true, sample: "2027-01-15" },
    { key: "place", label: "Town where you sign", maxLength: 60, sample: "Satara", sampleMr: "सातारा" },
    { key: "bank", label: "Bank and branch", group: "Money", sample: "Sample Bank, Powai Naka branch", sampleMr: "नमुना बँक, पोवई नाका शाखा" },
    { key: "how", label: "Who can sign for payments?", kind: "select", sample: "two", options: [{ value: "one", label: "Any one partner" }, { value: "two", label: "Any two partners together" }, { value: "all", label: "All partners together" }] },
    { key: "limit", label: "All must agree above", hint: "For one purchase or promise.", kind: "number", prefix: "₹", half: true, sample: "50000" },
    { key: "interest", label: "Interest on capital", hint: "Leave it empty for none.", kind: "number", suffix: "% a year", max: 12, half: true, sample: "9" },
    { key: "notice", label: "Notice to leave", kind: "number", suffix: "months", min: 1, max: 24, integer: true, half: true, group: "If somebody leaves", sample: "3" },
    { key: "pay", label: "Pay the partner within", kind: "number", suffix: "months", min: 1, max: 60, integer: true, half: true, sample: "12" },
    { key: "city", label: "City for arbitration", maxLength: 60, sample: "Satara", sampleMr: "सातारा" },
  ],
  rows: [
    {
      key: "partners", label: "Partners", hint: "Two to six people. The shares must add up to 100.", add: "Add a partner", max: 6, blankLines: 3,
      columns: [
        { key: "name", label: "Full name", sample: "" },
        { key: "age", label: "Age", kind: "number", min: 18, max: 100, integer: true, half: true, sample: "" },
        { key: "share", label: "Share", kind: "number", suffix: "%", max: 100, half: true, sample: "" },
        { key: "home", label: "Address", maxLength: 160, sample: "" },
        { key: "capital", label: "Capital", kind: "number", prefix: "₹", half: true, sample: "" },
        { key: "salary", label: "Pay per month", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "" },
      ],
      sample: [
        { name: "Sunita Ramesh Pawar", age: "38", home: "Karad Road, Satara", capital: "300000", share: "50", salary: "15000" },
        { name: "Vaishali Nitin Shinde", age: "35", home: "Sadar Bazar, Satara", capital: "200000", share: "30", salary: "12000" },
        { name: "Nitin Dattatray Shinde", age: "41", home: "Sadar Bazar, Satara", capital: "200000", share: "20", salary: "" },
      ],
      sampleMr: [
        { name: "सुनीता रमेश पवार", age: "38", home: "कराड रस्ता, सातारा", capital: "300000", share: "50", salary: "15000" },
        { name: "वैशाली नितीन शिंदे", age: "35", home: "सदर बझार, सातारा", capital: "200000", share: "30", salary: "12000" },
        { name: "नितीन दत्तात्रय शिंदे", age: "41", home: "सदर बझार, सातारा", capital: "200000", share: "20", salary: "" },
      ],
    },
  ],
  check: (v) => {
    const list = v.rows.partners;
    const errors: Record<string, string | undefined> = {};
    if (list.length === 1 && list[0].name.trim()) errors["partners.0.name"] = "A partnership needs at least two partners. Add one more.";
    if (list.length > 1 && list.some((p) => p.share.trim())) {
      const sum = list.reduce((a, p) => a + (Number(p.share.replace(/,/g, "")) || 0), 0);
      if (Math.abs(sum - 100) > 0.01) errors[`partners.${list.length - 1}.share`] = `The shares add up to ${count(sum)}%. They must make 100%.`;
    }
    return errors;
  },
  build: (d, lang) => {
    const w = T[lang];
    const people = d.rows("partners");
    const money = (n: number) => (Number.isNaN(n) ? "" : rupees(n));
    const capital = people.reduce((a, p) => a + (p.n("capital") || 0), 0);
    const share = people.reduce((a, p) => a + (p.n("share") || 0), 0);
    const long = LINE + LINE;
    const limit = d.n("limit");
    const clauses = w.clauses({
      place: d.v("place"), date: d.date("date"), firm: d.v("shop", long), business: d.v("business", long + LINE), address: d.v("address", long), start: d.date("start"), bank: d.v("bank", long),
      how: d.blank ? long : BANK[d.raw("how") as keyof typeof BANK][lang === "mr" ? 1 : 0], limit: Number.isNaN(limit) ? `₹${LINE}` : rupees(limit), interest: d.v("interest", "______"), none: !d.blank && !d.raw("interest"),
      notice: d.v("notice", "______"), pay: d.v("pay", "______"), city: d.v("city"),
    });
    const table: Block = {
      t: "table", head: w.money, align: ["left", "left", "right", "right", "right"], widths: [0.8, 3.4, 2, 2, 2], strong: [people.length],
      rows: [
        ...people.map((p, i) => [String(i + 1), p.raw("name"), money(p.n("capital")), p.raw("share") && `${p.raw("share")}%`, d.blank ? "" : p.raw("salary") ? money(p.n("salary")) : w.noPay]),
        ["", w.total, d.blank || !capital ? "" : rupees(capital), d.blank || !share ? "" : `${count(share)}%`, ""],
      ],
    };
    return [
      { t: "title", text: w.title, sub: `**${d.v("shop", long)}**` },
      { t: "p", text: w.made({ place: d.v("place"), date: d.date("date") } as W) },
      { t: "table", head: w.head, rows: people.map((p, i) => [String(i + 1), p.raw("name"), p.raw("age"), p.raw("home")]), widths: [0.8, 3.6, 1, 4.6] },
      { t: "p", text: w.call },
      { t: "p", text: w.why },
      ...clauses.flatMap(([title, text], i): Block[] => [{ t: "head", text: title }, ...text.map((x): Block => ({ t: "p", text: x })), ...(i === 3 ? [table] : [])]),
      { t: "gap" },
      { t: "p", text: w.signed },
      { t: "head", text: w.partners },
      { t: "table", head: w.signHead, rows: people.map((p) => [`${p.raw("name")}\n\n`, ""]), widths: [1, 1] },
      { t: "head", text: w.witness },
      { t: "table", head: w.witHead, rows: [["1.\n\n", ""], ["2.\n\n", ""]], widths: [1, 1] },
      { t: "p", text: w.note, small: true },
    ];
  },
};
