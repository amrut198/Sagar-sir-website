"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { Rich } from "@/components/tools/T";

const mistakes = [
  { paper: "Quotation", href: "/templates/quotation-format", wrong: "Payment: as per discussion", right: "Payment: 50% in advance, the rest on delivery", why: "Without a written term, the customer may take 30 days, and you may expect the money at the door. Neither of you is lying." },
  { paper: "GST invoice", href: "/templates/gst-invoice-format", wrong: "Invoice no. 7, then 12, then A-3", right: "Invoice no. 041, 042, 043 for the whole year", why: "One continuous series for the financial year. A missing number is the first thing your CA will ask about." },
  { paper: "Project report", href: "/templates/pmegp-project-report", wrong: "Sales: 100 kg a day from the first month", right: "Sales: 30 kg a day. Two shops have agreed in writing to buy 20 kg.", why: "The officer has read many reports with a huge first month. A small number with a reason behind it is easier to believe." },
  { paper: "Daily sales report", href: "/templates/daily-sales-report", wrong: "Mr. Jadhav: interested, will call", right: "Mr. Jadhav: wants 40 chairs by 10 January. Call on Friday at 11.", why: "“Will call” means that nobody will call. A name, a need and a date give tomorrow’s work." },
];

/* 3. One wrong line: a strip cut from four papers, with the usual line crossed out and a better one under it. */
export function TPMistakes() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Lines that cost money")} className="py-14 sm:py-20">
      <SectionHeading kicker="Before you fill one" title="The line that costs you money" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("A form does not protect you if one line in it is vague. These four are the ones to get right.")}</p>} />
      <ul className="gutter">
        {mistakes.map((m) => (
          <li key={m.paper} className="grid gap-5 border-t border-veil/15 py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
            <div>
              <h3 className="text-lg font-semibold text-bone"><Link href={m.href} className="underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t(m.paper)}</Link></h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(m.why)}</p>
            </div>
            <div className="paper self-start rounded-lg px-6 py-5 sm:px-8" style={{ fontSize: 17 }}>
              <p><s className="decoration-[#e5132b] decoration-2">{t(m.wrong)}</s><span className="sr-only"> {t("is the usual line. Better:")}</span></p>
              <p style={{ margin: 0 }}><strong>{t(m.right)}</strong></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const officer = [
  { t: "Sales with a reason", d: "“We will sell 40 units a day” needs something behind it: customers you counted, advance orders, or a letter from a shop that will buy." },
  { t: "Costs that match the quotations", d: "The machine costs ₹1,85,000 in the report and ₹1,72,000 in the supplier’s paper. That one difference makes the officer doubt every other figure." },
  { t: "A slow first year", d: "New units take time. A report that begins at 50% of its capacity and grows is easier to trust than one that is full from the first month." },
  { t: "Room for a bad month", d: "If one weak month would make you miss the EMI, the plan is too tight. Ask for a longer loan or a smaller machine before the bank asks you." },
];

/* 4. The bank officer: one wide photo of Sagar by the window, the title on its dark side and four notes in columns under it. */
export function TPBank() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="bank-title" className="py-14 sm:py-20">
      <div className="gutter">
        <div className="relative isolate flex min-h-[24rem] items-end overflow-hidden rounded-2xl sm:min-h-[30rem]">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by an office window" fill sizes="96vw" className="-z-20 object-cover object-[50%_35%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10 lg:bg-gradient-to-l lg:via-black/45 lg:to-transparent" />
          <div className="p-6 sm:p-10 lg:ml-auto lg:w-[54%]">
            <h2 id="bank-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-paper">{t("What a bank officer looks for")}</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/85">{t("A neat report does not get a loan. Figures that you can explain do. The officer will ask you about these four, so check them first.")}</p>
          </div>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {officer.map((o) => <li key={o.t} className="border-b border-veil/15 py-6"><h3 className="text-lg font-semibold text-bone">{t(o.t)}</h3><p className="mt-2 text-base leading-relaxed text-mist">{t(o.d)}</p></li>)}
        </ul>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><Rich text="Banks and DIC offices sometimes have their own form. Prepare your numbers here, then ask the branch which format it wants. To see the subsidy and the EMI first, use the {cmegp} or {pmegp}." parts={{ cmegp: <Link href="/tools/cmegp-subsidy-calculator" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">CMEGP</Link>, pmegp: <Link href="/tools/pmegp-subsidy-calculator" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("PMEGP calculator")}</Link> }} /></p>
      </div>
    </section>
  );
}

const box: Record<string, [string, string]> = {
  partners: ["Key partners", "Her sister for the festival season. A local supplier of boxes."],
  activities: ["Key activities", "Cooking in batches, packing, and delivery on fixed days."],
  resources: ["Key resources", "Her kitchen, her recipes, and a reliable supplier of ghee and dry fruit."],
  value: ["Value proposition", "Homemade taste, a fresh batch every week, small packs, brought to the door."],
  relation: ["Customer relationship", "She knows most buyers by name and takes orders by message."],
  channels: ["Channels", "Society WhatsApp groups, word of mouth, one stall at the Diwali fair."],
  customers: ["Customer segment", "Working families in two nearby societies who want homemade snacks for festivals and guests."],
  cost: ["Cost structure", "Ingredients, packing, gas, delivery, and her own time."],
  revenue: ["Revenue streams", "Weekly orders, bulk festival orders and gift boxes."],
};
const Box = ({ k, className = "" }: { k: keyof typeof box; className?: string }) => {
  const { t } = useLanguage();
  return (
    <div className={`border-b border-r border-veil/20 p-5 ${className}`}><h3 className="text-base font-semibold text-crimson-2">{t(box[k][0])}</h3><p className="mt-1.5 text-base leading-relaxed text-bone">{t(box[k][1])}</p></div>
  );
};

/* 6. One canvas, filled: the real nine boxes across the page, and under them what the owner saw. */
export function TPCanvas() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("A filled Business Model Canvas")} className="py-14 sm:py-20">
      <SectionHeading kicker="A filled example" title="Nine boxes from Kolhapur" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("A made-up home business that sells ladoo and chakli, on one Business Model Canvas. Read it from the right: the customer comes first.")}</p>} />
      <div className="gutter">
        <div className="grid border-l border-t border-veil/20 sm:grid-cols-2 lg:grid-cols-10">
          <Box k="partners" className="lg:col-span-2 lg:row-span-2" />
          <Box k="activities" className="lg:col-span-2" />
          <Box k="value" className="lg:col-span-2 lg:row-span-2" />
          <Box k="relation" className="lg:col-span-2" />
          <Box k="customers" className="lg:col-span-2 lg:row-span-2" />
          <Box k="resources" className="lg:col-span-2" />
          <Box k="channels" className="lg:col-span-2" />
          <Box k="cost" className="sm:col-span-1 lg:col-span-5" />
          <Box k="revenue" className="sm:col-span-2 lg:col-span-5" />
        </div>
        <div className="mt-8 grid gap-6 text-base leading-relaxed text-mist lg:grid-cols-2 lg:gap-14">
          <p>{t("With everything on one page, she saw two things. Her best income came from bulk orders at festivals. And the small weekly orders, which took most of her time, hardly covered their own cost. Both facts were already in her phone, in hundreds of order messages. She had never seen them next to each other.")}</p>
          <p><Rich text="So she kept the weekly orders for only one day, and began to take festival bookings a month early. She did not need a new product or a loan for that. {link} for one kind of customer first. If you write “everybody” in the customer box, the other eight boxes will be vague too." parts={{ link: <Link href="/templates/business-model-canvas" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("Fill your own canvas")}</Link> }} /></p>
        </div>
      </div>
    </section>
  );
}
