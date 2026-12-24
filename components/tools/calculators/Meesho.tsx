"use client";

import { count, percent, rupees, type ToolLang } from "@/lib/tools/core";
import { calculateMeesho, checkMeesho, type MeeshoValues } from "@/lib/tools/meesho";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, SelectField, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

const sample: MeeshoValues = { registered: "yes", gstRate: "r5", price: "399", cost: "160", packing: "12", shipping: "65", returnFee: "150", rtoFee: "0", commission: "0", ads: "8", returns: "12", rto: "10", resale: "80", orders: "300", target: "50" };

export default function Meesho({ lang = "en" }: { lang?: ToolLang }) {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const form = useToolForm(sample, (v) => checkMeesho(v, lang));
  const r = form.valid ? calculateMeesho(form.values) : null;
  const loss = !!r && r.perOrder < 0;
  const safe = r?.safePrice == null ? say("Not possible with this commission", "या कमिशनमध्ये शक्य नाही") : rupees(Math.ceil(r.safePrice - 1e-9));
  const limit = !r ? "" : r.highestReturns === null ? say("None at this price", "या किमतीला एकही नाही") : percent(r.highestReturns * 100);
  const noCredit = form.values.registered === "no";

  return (
    <Calculator
      label={say("Meesho profit calculator", "Meesho नफा कॅल्क्युलेटर")}
      form={
        <>
          <FormTools form={form} lang={lang} />
          <ChoiceField label={say("Do you sell with a GST number?", "तुम्ही GST नंबरसह विकता का?")} hint={say("Choose Yes if you also claim input credit. Choose No if you sell with an enrolment ID.", "इनपुट क्रेडिटही घेत असाल, तर हो निवडा. एनरोलमेंट ID वर विकत असाल, तर नाही निवडा.")} value={form.values.registered} onChange={(x) => form.set("registered", x)} options={[{ value: "yes", label: say("Yes", "हो") }, { value: "no", label: say("No", "नाही") }]} />
          <NumberField {...form.bind("price")} label={say("Your price for one piece", "एका नगाची तुमची किंमत")} hint={noCredit ? say("The price on which Meesho works out your payment.", "Meesho ज्या किमतीवर तुमचे पैसे काढते ती.") : say("The price on which Meesho works out your payment, with GST.", "Meesho ज्या किमतीवर तुमचे पैसे काढते ती, GST सह.")} prefix="₹" />
          {!noCredit && <SelectField label={say("GST rate on the product", "वस्तूवरचा GST दर")} value={form.values.gstRate} onChange={(x) => form.set("gstRate", x)} options={[{ value: "r0", label: "0%" }, { value: "r3", label: "3%" }, { value: "r5", label: "5%" }, { value: "r18", label: "18%" }, { value: "r40", label: "40%" }]} />}
          <NumberField {...form.bind("cost")} label={say("Product cost", "वस्तूचा खर्च")} hint={noCredit ? say("What you paid for one piece, with GST.", "एका नगासाठी तुम्ही दिलेले पैसे, GST सह.") : say("What you paid for one piece, without GST.", "एका नगासाठी तुम्ही दिलेले पैसे, GST शिवाय.")} prefix="₹" />
          <NumberField {...form.bind("packing")} label={say("Packing for one order", "एका ऑर्डरचे पॅकिंग")} hint={say("Bag, label, tape and thank-you card.", "पिशवी, लेबल, टेप आणि आभाराचे कार्ड.")} prefix="₹" />
          <NumberField {...form.bind("shipping")} label={say("Shipping charge for a sent order", "पाठवलेल्या ऑर्डरचे शिपिंग शुल्क")} hint={say("From your panel or payment report, without GST. Write 0 if it is not taken from your price.", "तुमच्या पॅनलमधून किंवा पेमेंट रिपोर्टमधून, GST शिवाय. तुमच्या किमतीतून कापत नसतील, तर 0 लिहा.")} prefix="₹" />
          <NumberField {...form.bind("returnFee")} label={say("Charge for one customer return", "एका ग्राहक रिटर्नचे शुल्क")} hint={say("Return shipping without GST. It depends on the weight.", "रिटर्न शिपिंग, GST शिवाय. ते वजनावर अवलंबून असते.")} prefix="₹" />
          <NumberField {...form.bind("rtoFee")} label={say("Charge for one RTO", "एका RTO चे शुल्क")} hint={say("A parcel that was never delivered. Meesho’s pricing page says ₹0.", "कधीच पोहोचले नाही असे पार्सल. Meesho चे किंमतींचे पान ₹0 सांगते.")} prefix="₹" />
          <NumberField {...form.bind("commission")} label={say("Commission", "कमिशन")} hint={say("Meesho’s pricing page says 0%.", "Meesho चे किंमतींचे पान 0% सांगते.")} suffix="%" />
          <NumberField {...form.bind("ads")} label={say("Ad cost for each order sent", "पाठवलेल्या प्रत्येक ऑर्डरमागे जाहिरात खर्च")} hint={say("Last month’s ad bill without GST, divided by the orders you sent.", "मागच्या महिन्याचे जाहिरातीचे बिल GST शिवाय, भागिले पाठवलेल्या ऑर्डर.")} prefix="₹" />
          <NumberField {...form.bind("returns")} label={say("Customer returns", "ग्राहकांचे रिटर्न")} hint={say("Out of 100 orders sent, how many come back after delivery?", "पाठवलेल्या 100 ऑर्डरपैकी डिलिव्हरीनंतर किती परत येतात?")} suffix="%" />
          <NumberField {...form.bind("rto")} label={say("RTO orders", "RTO ऑर्डर")} hint={say("Out of 100 orders sent, how many are never delivered?", "पाठवलेल्या 100 ऑर्डरपैकी किती पोहोचतच नाहीत?")} suffix="%" />
          <NumberField {...form.bind("resale")} label={say("Returned pieces you can sell again", "पुन्हा विकता येणारे परत आलेले नग")} hint={say("Out of 100 pieces that come back.", "परत आलेल्या 100 नगांपैकी.")} suffix="%" />
          <NumberField {...form.bind("orders")} label={say("Orders sent in a month", "महिन्यात पाठवलेल्या ऑर्डर")} suffix={say("orders", "ऑर्डर")} />
          <NumberField {...form.bind("target")} label={say("Profit you want on each order sent", "पाठवलेल्या प्रत्येक ऑर्डरवर हवा असलेला नफा")} prefix="₹" />
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={loss ? say("Loss on each order you send", "पाठवलेल्या प्रत्येक ऑर्डरवर तोटा") : say("Real profit on each order you send", "पाठवलेल्या प्रत्येक ऑर्डरवर खरा नफा")}
          value={r ? rupees(Math.abs(r.perOrder), 2) : ""}
          note={r && (loss ? say(`At this price you lose about ${rupees(-r.monthly)} a month on ${count(r.orders)} orders.`, `या किमतीला ${count(r.orders)} ऑर्डरवर महिन्याला साधारण ${rupees(-r.monthly)} तोटा होतो.`) : say(`That is about ${rupees(r.monthly)} a month on ${count(r.orders)} orders, before rent, salaries and income tax.`, `${count(r.orders)} ऑर्डरवर महिन्याला साधारण ${rupees(r.monthly)}. यातून भाडे, पगार आणि आयकर अजून जायचे आहेत.`))}
          share={r ? say(`Meesho profit\nPrice: ${rupees(r.price)}\n${loss ? "Loss" : "Profit"} per order sent: ${rupees(Math.abs(r.perOrder), 2)}\n${loss ? "Loss" : "Profit"} in a month: ${rupees(Math.abs(r.monthly))}\nLowest price for ${rupees(r.target)} profit: ${safe}\nHighest customer returns before a loss: ${limit}\n${SITE_URL}/tools/meesho-profit-calculator`, `Meesho वरील नफा\nकिंमत: ${rupees(r.price)}\nपाठवलेल्या प्रत्येक ऑर्डरवर ${loss ? "तोटा" : "नफा"}: ${rupees(Math.abs(r.perOrder), 2)}\nमहिन्याचा ${loss ? "तोटा" : "नफा"}: ${rupees(Math.abs(r.monthly))}\n${rupees(r.target)} नफ्यासाठी सर्वात कमी किंमत: ${safe}\nतोटा होण्याआधी झेपणारे ग्राहक रिटर्न: ${limit}\n${SITE_URL}/tools/meesho-profit-calculator`) : ""}
        >
          {r && (
            <>
              <Rows
                rows={[
                  { label: say("One order that the customer keeps", "ग्राहकाने ठेवलेली एक ऑर्डर"), value: rupees(r.delivered, 2) },
                  { label: say("One customer return", "एक ग्राहक रिटर्न"), value: rupees(-r.returnLoss, 2) },
                  { label: say("One RTO", "एक RTO"), value: rupees(-r.rtoLoss, 2) },
                  { label: say("Orders that customers keep", "ग्राहक ठेवतात त्या ऑर्डर"), value: percent(r.kept * 100) },
                  { label: say(`Lowest price for ${rupees(r.target)} profit`, `${rupees(r.target)} नफ्यासाठी सर्वात कमी किंमत`), value: safe, strong: true },
                  { label: say("Customer returns you can bear", "झेपतील इतके ग्राहक रिटर्न"), value: limit, strong: true },
                ]}
              />
              <h2 className="mt-7 text-base font-semibold text-bone">{say("What reaches your bank for one delivered order", "पोहोचलेल्या एका ऑर्डरचे बँकेत किती येतात")}</h2>
              <Rows
                rows={[
                  { label: say("Your price", "तुमची किंमत"), value: rupees(r.price, 2) },
                  { label: say("Shipping and commission, with 18% GST", "शिपिंग आणि कमिशन, 18% GST सह"), value: rupees(-r.charges, 2) },
                  { label: r.registered ? say("TCS and TDS held back", "रोखून ठेवलेला TCS आणि TDS") : say("TDS held back", "रोखून ठेवलेला TDS"), value: rupees(-r.heldBack, 2) },
                  { label: say("Payout before ads", "जाहिरात खर्चाआधी मिळणारी रक्कम"), value: rupees(r.payout, 2), strong: true },
                ]}
              />
              <p className="mt-4 text-sm leading-relaxed text-mist">
                {r.registered && r.outputGst > 0 && <>{say(`From this payout you still pay ${rupees(r.outputGst, 2)} of GST on the sale, less your input credit.`, `या रकमेतून विक्रीवरचा ${rupees(r.outputGst, 2)} GST अजून भरायचा असतो, इनपुट क्रेडिट वजा करून.`)} </>}
                {say("The tax held back is not a cost. You claim it in your returns, so it is not in the profit above.", "रोखून ठेवलेला कर हा खर्च नाही. तो तुम्ही रिटर्न भरताना परत मागता, म्हणून वरच्या नफ्यात धरलेला नाही.")}
              </p>
            </>
          )}
        </Answer>
      }
    />
  );
}
