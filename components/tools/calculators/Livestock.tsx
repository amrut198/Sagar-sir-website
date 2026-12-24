"use client";

import { useState, type ReactNode } from "react";
import { count, percent, rupees, type ToolLang } from "@/lib/tools/core";
import { SCHEME, calculateDairy, calculateGoats, checkDairy, checkGoats, sampleDairy, sampleGoats } from "@/lib/tools/livestock";
import { Answer, Calculator, ChoiceField, FormTools, NumberField, Rows, useToolForm } from "../ui";
import { SITE_URL } from "@/lib/site-config";

type Kind = "dairy" | "goats";
const link = `${SITE_URL}/tools/goat-dairy-profit-calculator`;

const sayIn = (lang: ToolLang) => (en: string, mr: string) => (lang === "mr" ? mr : en);
const ratesIn = (lang: ToolLang): { value: "0" | "50" | "75"; label: string }[] => {
  const say = sayIn(lang);
  return [{ value: "0", label: say("No subsidy", "अनुदान नाही") }, { value: "50", label: say("50%, general", "50%, सर्वसाधारण") }, { value: "75", label: say("75%, SC or ST", "75%, SC किंवा ST") }];
};

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-5 border-t border-veil/15 pt-5">
      <legend className="float-left mb-5 w-full text-lg font-semibold text-bone">{title}</legend>
      <div className="clear-both space-y-5">{children}</div>
    </fieldset>
  );
}

type MoneyResult = { setup: number; loan: number; ownFirst: number; ownFinal: number; subsidy: number; subsidyMissed: boolean; recover: number | null };

function OwnMoney({ r, unit, lang }: { r: MoneyResult; unit: string; lang: ToolLang }) {
  const say = sayIn(lang);
  const recover = r.recover === null ? say("Not at this profit", "या नफ्यात शक्य नाही") : r.recover === 0 ? say("No own money left in it", "त्यात तुमचे पैसे उरलेले नाहीत") : r.recover < 1 ? say("Less than a month", "एका महिन्यापेक्षा कमी") : say(`About ${count(Math.ceil(r.recover))} ${Math.ceil(r.recover) === 1 ? "month" : say("months", "महिने")}`, `साधारण ${count(Math.ceil(r.recover))} महिने`);
  return (
    <>
      <p className="mt-7 text-base font-semibold text-bone">{say("Your own money", "तुमचे स्वतःचे पैसे")}</p>
      <Rows rows={[
        { label: say("Needed before you start", "सुरू करण्याआधी लागणारे"), value: rupees(r.ownFirst) },
        ...(r.subsidy ? [{ label: say("Subsidy that comes later, in two halves", "नंतर दोन हप्त्यांत येणारे अनुदान"), value: rupees(r.subsidy) }, { label: say("Your share in the end", "शेवटी तुमचा वाटा"), value: rupees(r.ownFinal) }] : []),
        { label: say("Time to earn it back", "ते परत कमवायला लागणारा वेळ"), value: recover, strong: true },
      ]} />
      {r.subsidyMissed && <p className="mt-4 text-sm leading-relaxed text-crimson-2">{say(`No subsidy is counted. The scheme unit is ${unit}, and your numbers are different.`, `अनुदान धरलेले नाही. योजनेचे युनिट ${unit} आहे आणि तुमचे आकडे वेगळे आहेत.`)}</p>}
    </>
  );
}

function Dairy({ choose, lang }: { choose: ReactNode; lang: ToolLang }) {
  const say = sayIn(lang);
  const rates = ratesIn(lang);
  const form = useToolForm(sampleDairy, (v) => checkDairy(v, lang));
  const r = form.valid ? calculateDairy(form.values) : null;
  return (
    <Calculator
      label={say("Dairy farm profit calculator", "दुग्ध व्यवसाय नफा कॅल्क्युलेटर")}
      form={
        <>
          {choose}
          <FormTools form={form} lang={lang} />
          <NumberField {...form.bind("animals")} label={say("Cows or buffaloes", "गाई किंवा म्हशी")} hint={say("All adult animals, dry ones too.", "सर्व मोठी जनावरे, भाकडही धरून.")} suffix={say("animals", "जनावरे")} />
          <NumberField {...form.bind("inMilk")} label={say("Animals in milk on a normal day", "साधारण दिवशी दूध देणारी जनावरे")} suffix={say("animals", "जनावरे")} />
          <NumberField {...form.bind("litres")} label={say("Milk from each, per day", "प्रत्येकीचे रोजचे दूध")} hint={say("The average over some months, not the best day.", "काही महिन्यांची सरासरी, सर्वात चांगल्या दिवसाचे नाही.")} suffix={say("litres", "लिटर")} />
          <NumberField {...form.bind("price")} label={say("Price you receive per litre", "लिटरमागे मिळणारा दर")} hint={say("Look at the last dairy slip.", "डेअरीची शेवटची पावती पहा.")} prefix="₹" />
          <Group title={say("Costs", "खर्च")}>
            <NumberField {...form.bind("feedMilk")} label={say("Feed for one animal in milk, per day", "दूध देणाऱ्या एका जनावराचा रोजचा चारा आणि खाद्य")} hint={say("Green and dry fodder, feed and minerals. Count your own fodder at the market price.", "हिरवा आणि सुका चारा, पशुखाद्य आणि खनिजे. स्वतःचा चारा बाजारभावाने धरा.")} prefix="₹" />
            <NumberField {...form.bind("feedDry")} label={say("Feed for one dry animal, per day", "एका भाकड जनावराचा रोजचा चारा")} prefix="₹" />
            <NumberField {...form.bind("labour")} label={say("Labour per month", "महिन्याची मजुरी")} hint={say("Add a wage for your family’s work, or enter 0.", "घरच्यांच्या कामाचीही मजुरी धरा किंवा 0 लिहा.")} prefix="₹" />
            <NumberField {...form.bind("other")} label={say("Vet, insurance, electricity, water and transport per month", "महिन्याचा डॉक्टर, विमा, वीज, पाणी आणि वाहतूक खर्च")} prefix="₹" />
          </Group>
          <Group title={say("Setup and loan", "सुरुवातीचा खर्च आणि कर्ज")}>
            <NumberField {...form.bind("setup")} label={say("Total setup cost", "सुरुवातीचा एकूण खर्च")} hint={say("Shed, equipment and animals.", "शेड, साधने आणि जनावरे.")} prefix="₹" />
            <NumberField {...form.bind("loan")} label={say("Bank loan", "बँकेचे कर्ज")} hint={say("Enter 0 if you take no loan.", "कर्ज घेत नसाल, तर 0 लिहा.")} prefix="₹" />
            <div className="grid items-end gap-5 sm:grid-cols-2">
              <NumberField {...form.bind("rate")} label={say("Interest rate", "व्याजदर")} suffix={say("% a year", "% दरवर्षी")} />
              <NumberField {...form.bind("years")} label={say("Loan period", "कर्जाची मुदत")} suffix={say("years", "वर्षे")} />
            </div>
            <ChoiceField label={say("Livestock scheme subsidy", "पशुधन योजनेचे अनुदान")} hint={say("Maharashtra’s scheme covers a unit of exactly 5 animals.", "महाराष्ट्राची योजना नेमक्या 5 जनावरांच्या युनिटसाठी आहे.")} value={form.values.subsidy} onChange={(v) => form.set("subsidy", v)} options={rates} />
          </Group>
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={r && r.left < 0 ? say("Monthly loss after the EMI", "EMI नंतर महिन्याचा तोटा") : say("Left every month after the EMI", "EMI नंतर दर महिन्याला उरतात")}
          value={r ? rupees(r.left) : ""}
          note={r && (r.left < 0 ? say(`At these numbers the farm loses money. The milk must bring ${rupees(r.breakEven, 2)} a litre to cover everything.`, `या आकड्यांवर तोटा होतो. सगळे भागवण्यासाठी दुधाला लिटरमागे ${rupees(r.breakEven, 2)} मिळायला हवेत.`) : say(`You break even at ${rupees(r.breakEven, 2)} a litre, EMI included.`, `EMI सह सगळा खर्च लिटरमागे ${rupees(r.breakEven, 2)} ला भागतो.`))}
          share={r ? say(`Dairy farm, one month\nMilk: ${count(r.litres)} litres\nIncome: ${rupees(r.income)}\nCosts: ${rupees(r.costs)}\nEMI: ${rupees(r.emi)}\nLeft: ${rupees(r.left)}\nIn a bad month: ${rupees(r.bad)}\n${link}`, `दुग्ध व्यवसाय, एक महिना\nदूध: ${count(r.litres)} लिटर\nआलेले पैसे: ${rupees(r.income)}\nखर्च: ${rupees(r.costs)}\nEMI: ${rupees(r.emi)}\nउरले: ${rupees(r.left)}\nवाईट महिन्यात: ${rupees(r.bad)}\n${link}`) : ""}
        >
          {r && (
            <>
              <Rows rows={[
                { label: say(`Milk sold, ${count(r.litres)} litres`, `विकलेले दूध, ${count(r.litres)} लिटर`), value: rupees(r.income) },
                { label: say(`Feed${r.income ? `, ${percent((r.feed / r.income) * 100, 0)} of milk money` : ""}`, `चारा आणि खाद्य${r.income ? `, दुधाच्या पैशांच्या ${percent((r.feed / r.income) * 100, 0)}` : ""}`), value: rupees(-r.feed) },
                { label: say("Labour and other costs", "मजुरी आणि इतर खर्च"), value: rupees(r.feed - r.costs) },
                { label: say("Profit before the EMI", "EMI आधीचा नफा"), value: rupees(r.profit), strong: true },
                { label: "EMI", value: rupees(-r.emi) },
                { label: say("Cost to produce one litre", "एक लिटर दुधाचा खर्च"), value: rupees(r.costPerLitre, 2) },
                { label: say("In a bad month", "वाईट महिन्यात"), value: rupees(r.bad), strong: true },
              ]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">{say("A bad month means 10% less for each litre and 20% less milk, with the same costs. We count 30 days in a month. Calves, dung and the value of the animals are not included.", "वाईट महिना म्हणजे लिटरमागे 10% कमी दर आणि 20% कमी दूध, खर्च मात्र तेवढेच. महिना 30 दिवसांचा धरला आहे. वासरे, शेण आणि जनावरांची किंमत यात धरलेली नाही.")}</p>
              <OwnMoney r={r} unit={say("5 cows or buffaloes", "5 गाई किंवा म्हशींचे")} lang={lang} />
            </>
          )}
        </Answer>
      }
    />
  );
}

function Goats({ choose, lang }: { choose: ReactNode; lang: ToolLang }) {
  const say = sayIn(lang);
  const rates = ratesIn(lang);
  const form = useToolForm(sampleGoats, (v) => checkGoats(v, lang));
  const r = form.valid ? calculateGoats(form.values) : null;
  return (
    <Calculator
      label={say("Goat farm profit calculator", "शेळीपालन नफा कॅल्क्युलेटर")}
      form={
        <>
          {choose}
          <FormTools form={form} lang={lang} />
          <div className="grid items-end gap-5 sm:grid-cols-2">
            <NumberField {...form.bind("females")} label={say("Female goats", "शेळ्या")} />
            <NumberField {...form.bind("males")} label={say("Breeding males", "पैदाशीचे बोकड")} />
          </div>
          <NumberField {...form.bind("kids")} label={say("Kids born per female in a year", "एका शेळीला वर्षात होणारी करडे")} hint={say("An average over the whole herd, such as 2.", "पूर्ण कळपाची सरासरी, जसे 2.")} suffix={say("kids", "करडे")} />
          <NumberField {...form.bind("survival")} label={say("Kids that live until sale", "विक्रीपर्यंत जगणारी करडे")} hint={say("Ask farmers near you how many they lose.", "जवळच्या शेतकऱ्यांना त्यांची किती दगावतात ते विचारा.")} suffix={say("% of kids", "% करडे")} />
          <NumberField {...form.bind("keep")} label={say("Kids you keep for the herd", "कळपासाठी ठेवलेली करडे")} hint={say("Young females that replace old ones.", "जुन्या शेळ्यांच्या जागी येणाऱ्या पाटी.")} suffix={say("kids", "करडे")} />
          <div className="grid items-end gap-5 sm:grid-cols-2">
            <NumberField {...form.bind("weight")} label={say("Weight at sale", "विकतानाचे वजन")} suffix={say("kg", "किलो")} />
            <NumberField {...form.bind("price")} label={say("Price per kg, live", "जिवंत वजनाचा किलोमागे दर")} prefix="₹" />
          </div>
          <Group title={say("Costs", "खर्च")}>
            <NumberField {...form.bind("months")} label={say("Months you feed a kid before sale", "विकण्याआधी करडाला किती महिने खायला घालता")} suffix={say("months", "महिने")} />
            <NumberField {...form.bind("feedKid")} label={say("Feed for one kid, per month", "एका करडाचा महिन्याचा चारा")} prefix="₹" />
            <NumberField {...form.bind("feedAdult")} label={say("Feed for one adult, per month", "एका मोठ्या जनावराचा महिन्याचा चारा")} hint={say("Grazing brings this down. A closed shed raises it.", "चरायला सोडल्यास हा कमी होतो. बंदिस्त शेडमध्ये वाढतो.")} prefix="₹" />
            <NumberField {...form.bind("other")} label={say("Labour, vet, insurance and other costs per year", "वर्षाची मजुरी, डॉक्टर, विमा आणि इतर खर्च")} prefix="₹" />
          </Group>
          <Group title={say("Setup and loan", "सुरुवातीचा खर्च आणि कर्ज")}>
            <NumberField {...form.bind("setup")} label={say("Total setup cost", "सुरुवातीचा एकूण खर्च")} hint={say("Shed, equipment and animals.", "शेड, साधने आणि जनावरे.")} prefix="₹" />
            <NumberField {...form.bind("loan")} label={say("Bank loan", "बँकेचे कर्ज")} hint={say("Enter 0 if you take no loan.", "कर्ज घेत नसाल, तर 0 लिहा.")} prefix="₹" />
            <div className="grid items-end gap-5 sm:grid-cols-2">
              <NumberField {...form.bind("rate")} label={say("Interest rate", "व्याजदर")} suffix={say("% a year", "% दरवर्षी")} />
              <NumberField {...form.bind("years")} label={say("Loan period", "कर्जाची मुदत")} suffix={say("years", "वर्षे")} />
            </div>
            <ChoiceField label={say("Livestock scheme subsidy", "पशुधन योजनेचे अनुदान")} hint={say(`Maharashtra’s scheme covers a unit of ${SCHEME.goats.females} females and ${SCHEME.goats.males} males.`, `महाराष्ट्राची योजना ${SCHEME.goats.females} शेळ्या आणि ${SCHEME.goats.males} बोकडांच्या युनिटसाठी आहे.`)} value={form.values.subsidy} onChange={(v) => form.set("subsidy", v)} options={rates} />
          </Group>
        </>
      }
      result={
        <Answer
          valid={!!r}
          lang={lang}
          label={r && r.left < 0 ? say("Yearly loss after the EMI", "EMI नंतर वर्षाचा तोटा") : say("Left in a year after the EMI", "EMI नंतर वर्षाला उरतात")}
          value={r ? rupees(r.left) : ""}
          note={r && (r.left < 0 ? say(`At these numbers the farm loses money. You need ${rupees(r.breakEven)} a kg to cover everything.`, `या आकड्यांवर तोटा होतो. सगळे भागवण्यासाठी किलोमागे ${rupees(r.breakEven)} मिळायला हवेत.`) : say(`That is ${rupees(r.perFemale)} for each female goat, or ${rupees(r.left / 12)} a month on average. You break even at ${rupees(r.breakEven)} a kg.`, `म्हणजे प्रत्येक शेळीमागे ${rupees(r.perFemale)} किंवा महिन्याला सरासरी ${rupees(r.left / 12)}. किलोमागे ${rupees(r.breakEven)} मिळाले की सगळा खर्च भागतो.`))}
          share={r ? say(`Goat farm, one year\nKids sold: ${count(r.sold)}\nIncome: ${rupees(r.income)}\nCosts: ${rupees(r.costs)}\nEMI for the year: ${rupees(r.yearlyEmi)}\nLeft: ${rupees(r.left)}\nIn a bad year: ${rupees(r.bad)}\n${link}`, `शेळीपालन, एक वर्ष\nविकलेली करडे: ${count(r.sold)}\nआलेले पैसे: ${rupees(r.income)}\nखर्च: ${rupees(r.costs)}\nवर्षाचा EMI: ${rupees(r.yearlyEmi)}\nउरले: ${rupees(r.left)}\nवाईट वर्षात: ${rupees(r.bad)}\n${link}`) : ""}
        >
          {r && (
            <>
              <Rows rows={[
                { label: say(`${count(r.sold)} kids sold, ${count(r.kilos)} kg`, `${count(r.sold)} करडे विकली, ${count(r.kilos)} किलो`), value: rupees(r.income) },
                { label: say("Feed for adults and kids", "मोठ्या जनावरांचा आणि करडांचा चारा"), value: rupees(-r.feed) },
                { label: say("Labour, vet and other costs", "मजुरी, डॉक्टर आणि इतर खर्च"), value: rupees(r.feed - r.costs) },
                { label: say("Profit before the EMI", "EMI आधीचा नफा"), value: rupees(r.profit), strong: true },
                { label: say("EMI for 12 months", "12 महिन्यांचा EMI"), value: rupees(-r.yearlyEmi) },
                { label: say("In a bad year", "वाईट वर्षात"), value: rupees(r.bad), strong: true },
              ]} />
              <p className="mt-4 text-sm leading-relaxed text-mist">{say("A bad year means 10% less for each kilo and 20% fewer kids to sell, with the same costs. This is a normal year with a running herd. In the first year you wait for the first kids to grow, so expect much less.", "वाईट वर्ष म्हणजे किलोमागे 10% कमी दर आणि विकायला 20% कमी करडे, खर्च मात्र तेवढेच. हे चालू कळपाचे साधारण वर्ष आहे. पहिल्या वर्षी पहिली करडे मोठी होण्याची वाट पहावी लागते, म्हणून खूप कमी धरा.")}</p>
              <OwnMoney r={r} unit={say("50 females and 5 males", "50 शेळ्या आणि 5 बोकडांचे")} lang={lang} />
            </>
          )}
        </Answer>
      }
    />
  );
}

export default function Livestock({ lang = "en" }: { lang?: ToolLang }) {
  const say = sayIn(lang);
  const kinds: { value: Kind; label: string }[] = [{ value: "dairy", label: say("Cows or buffaloes", "गाई किंवा म्हशी") }, { value: "goats", label: say("Goats", "शेळ्या") }];
  const [kind, setKind] = useState<Kind>("goats");
  const choose = <ChoiceField label={say("What do you want to calculate?", "कशाचा हिशोब करायचा आहे?")} value={kind} onChange={setKind} options={kinds} />;
  return kind === "dairy" ? <Dairy choose={choose} lang={lang} /> : <Goats choose={choose} lang={lang} />;
}
