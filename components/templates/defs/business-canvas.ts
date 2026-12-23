import type { Block, Field, Template } from "@/lib/templates/model";

const T = {
  en: { title: "BUSINESS MODEL CANVAS", business: "Business", date: "Date", partners: "Key partners", activities: "Key activities", resources: "Key resources", value: "Value proposition", relations: "Customer relationships", channels: "Channels", customers: "Customer segment", costs: "Cost structure", revenue: "Revenue streams", next: "Test this first", credit: "The Business Model Canvas was designed by Strategyzer AG (strategyzer.com) and is shared under CC BY-SA 3.0." },
  mr: { title: "बिझनेस मॉडेल कॅनव्हास", business: "व्यवसाय", date: "दिनांक", partners: "महत्त्वाचे भागीदार", activities: "महत्त्वाची कामे", resources: "महत्त्वाची साधने", value: "ग्राहकाला मिळणारा फायदा", relations: "ग्राहकाशी नाते", channels: "ग्राहकापर्यंत पोहोचण्याचे मार्ग", customers: "ग्राहक गट", costs: "खर्च", revenue: "उत्पन्नाचे मार्ग", next: "आधी हे तपासा", credit: "बिझनेस मॉडेल कॅनव्हासची रचना Strategyzer AG (strategyzer.com) यांची असून ती CC BY-SA 3.0 परवान्याखाली आहे." },
};

const boxField = (key: string, label: string, hint: string, sample: string, sampleMr: string): Field => ({ key, label, hint, kind: "long", maxLength: 170, sample, sampleMr });

export const businessCanvas: Template = {
  slug: "business-model-canvas",
  langs: ["en", "mr"],
  landscape: true,
  fields: [
    { key: "shop", label: "Business name", shop: true, maxLength: 60, sample: "Ladoo and chakli from home, Kolhapur", sampleMr: "घरगुती लाडू आणि चकली, कोल्हापूर" },
    { key: "date", label: "Date", hint: "You will change this page. The date tells you which one is new.", kind: "date", half: true, sample: "2026-12-23" },
    boxField("customers", "1. Customer segment", "One group of people, not everyone.", "Working families in two nearby housing societies who want homemade snacks for festivals and guests", "जवळच्या दोन सोसायट्यांमधील नोकरदार कुटुंबे, ज्यांना सण आणि पाहुण्यांसाठी घरगुती फराळ हवा असतो"),
    boxField("value", "2. Value proposition", "Why do they choose you?", "Homemade taste, fresh batches every week, small packs, delivered to the door", "घरची चव, दर आठवड्याला ताजा माल, छोटी पाकिटे, घरपोच"),
    boxField("channels", "3. Channels", "How do they hear of you and get the product?", "Society WhatsApp groups, word of mouth, one stall at the society’s Diwali fair", "सोसायटीचे WhatsApp ग्रुप, ओळखीतून शिफारस, सोसायटीच्या दिवाळी मेळ्यात एक स्टॉल"),
    boxField("relations", "4. Customer relationships", "How do you talk to them, and why do they return?", "Personal. She knows most buyers by name and takes orders by message", "वैयक्तिक. बहुतेक ग्राहकांना ती नावाने ओळखते आणि मेसेजवर ऑर्डर घेते"),
    boxField("revenue", "5. Revenue streams", "What exactly do they pay for?", "Weekly orders, bulk festival orders, gift boxes", "साप्ताहिक ऑर्डर, सणांच्या मोठ्या ऑर्डर, भेट बॉक्स"),
    boxField("resources", "6. Key resources", "What must you have to do this?", "Her kitchen, her recipes, a reliable supplier of ghee and dry fruit", "स्वयंपाकघर, तिच्या पाककृती, तूप आणि सुकामेव्याचा खात्रीचा पुरवठादार"),
    boxField("activities", "7. Key activities", "What must be done well every week?", "Cooking in batches, packing, delivering on fixed days", "ठराविक प्रमाणात बनवणे, पॅकिंग, ठरलेल्या दिवशी पोहोचवणे"),
    boxField("partners", "8. Key partners", "Who do you depend on?", "Her sister for festival-season help, a local packaging supplier", "सणांच्या काळात मदतीला बहीण, जवळचा पॅकेजिंग पुरवठादार"),
    boxField("costs", "9. Cost structure", "Where does the money go? Include your own time.", "Ingredients, packaging, gas, delivery, and her own time", "साहित्य, पॅकेजिंग, गॅस, डिलिव्हरी आणि तिचा स्वतःचा वेळ"),
    { key: "next", label: "What will you test first?", hint: "The box you are least sure about.", maxLength: 130, sample: "Will ten families book Diwali gift boxes and pay half in advance?", sampleMr: "दहा कुटुंबे दिवाळीचे भेट बॉक्स आधी बुक करून अर्धे पैसे देतील का?" },
  ],
  build: (d, lang) => {
    const w = T[lang];
    const box = (label: string, key: string, space: number) => `**${label}**\n${d.raw(key).replace(/\s*\n\s*/g, ", ") || "\n".repeat(d.blank ? space : 2)}`;
    return [
      { t: "title", text: w.title },
      { t: "sides", left: [`${w.business}: **${d.v("shop", "______________________________")}**`], right: [`${w.date}: ${d.date("date")}`], rightAlign: true },
      {
        t: "table",
        rows: [[
          box(w.partners, "partners", 11),
          `${box(w.activities, "activities", 4)}\n\n${box(w.resources, "resources", 4)}`,
          box(w.value, "value", 11),
          `${box(w.relations, "relations", 4)}\n\n${box(w.channels, "channels", 4)}`,
          box(w.customers, "customers", 11),
        ]],
        widths: [1, 1, 1, 1, 1],
      },
      { t: "table", rows: [[box(w.costs, "costs", 3), box(w.revenue, "revenue", 3)]], widths: [1, 1] },
      { t: "p", text: `**${w.next}:** ${d.v("next", "______________________________________________")}` },
      { t: "p", text: w.credit, small: true },
    ] satisfies Block[];
  },
};
