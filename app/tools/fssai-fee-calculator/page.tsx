import Link from "@/components/shared/SiteLink";
import Fssai from "@/components/tools/calculators/Fssai";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { FSSAI_CHECKED } from "@/lib/tools/fssai";

const slug = "fssai-fee-calculator";
const description = "Check FSSAI registration and license fees for one year or more. See if you need registration, a State or a Central licence, and the papers, by 2026 rules.";
export const metadata = toolMetadata(slug, "FSSAI License Fees Calculator: Registration, State, Central", description);

const faqs = [
  { q: "What is the FSSAI registration fee now?", a: "The government fee is ₹100 a year for the basic registration. It covers most small food businesses with yearly sales up to ₹1.5 crore. A hawker pays nothing." },
  { q: "Is the FSSAI limit ₹12 lakh or ₹1.5 crore?", a: "It is ₹1.5 crore in the official table dated 1 April 2026. ₹12 lakh was the earlier limit, and many websites still show it. Check the date on any page you read." },
  { q: "How much does a State Licence cost?", a: "The official table shows ₹5,000 a year. A Central Licence is ₹7,500 a year, and ₹2,000 for a railway station business with sales above ₹1.5 crore." },
  { q: "Do I need FSSAI to sell homemade cakes or tiffin?", a: "Yes. Food made at home for sale is a food business too. With sales up to ₹1.5 crore a year, the basic registration is enough." },
  { q: "Do I need a Central Licence to sell on Swiggy or Zomato?", a: "The table counts a kitchen that offers only delivery as a restaurant, so your sales decide the level. The Central Licence for e-commerce applies at any sales figure to businesses that sell through their own online platform. If you sell packed food from your own website, ask the FoSCoS helpdesk which kind of business to choose." },
  { q: "Does the FSSAI licence still expire?", a: "Guides on the 2026 rules say that new licences and registrations no longer have an end date. The fee must still be paid every year. If your old certificate has an expiry date printed on it, follow that date until the authority tells you something else." },
  { q: "I have two kitchens. Is one registration enough?", a: "No. Each place where you make, store or sell food needs its own entry and fee. If the places are in two or more states, you also need a Central Licence for the head office." },
  { q: "Why does a small caterer need a State Licence?", a: "The official table has no registration level for caterers. A caterer starts with a State Licence, even with low sales. A tiffin or dabba service is listed separately and can use the registration." },
  { q: "How many days does it take?", a: "Guides speak of about 7 working days for a registration and up to 60 days for a licence. An inspection or a missing paper can add time, so apply before you print labels or fix an opening date." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="FSSAI License Fees Calculator"
      description={description}
      intro="Choose your food business and enter your yearly sales. You will see which FSSAI registration or licence you need, the government fee and the papers to keep ready."
      calculator={<Fssai />}
      faqs={faqs}
      faqIntro="What home cooks, shop owners and caterers ask before they apply."
      checked={FSSAI_CHECKED}
      sources={[
        { label: "FSSAI, FoSCoS: kinds of business, limits and fees, updated on 1 April 2026 (PDF)", href: "https://foscos.fssai.gov.in/assets/docs/Revised_2ndApril2026KindofBusinessEligibility.pdf" },
        { label: "FoSCoS: the official portal to apply", href: "https://foscos.fssai.gov.in" },
        { label: "FoodRaksha: guide to the 2026 rules", href: "https://foodraksha.com/guides/fssai-new-rules-2026/" },
        { label: "ComplyLocal: licences without an expiry date", href: "https://complylocal.com/blog/fssai-license-validity-perpetual/" },
        { label: "FilingBase: licence types, fees and documents", href: "https://filingbase.in/fssai-licence-types-and-fees/" },
      ]}
      cta={{ lead: "The licence takes a week.", title: "The business takes a plan.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Help for women owners", href: "/business-coach-for-women" } }}
    >
      <h2>How to read the answer</h2>
      <p>The large line is the level you need for each place. There are three levels: Registration for small businesses, State Licence for bigger ones, and Central Licence for the largest and for some special kinds of food work.</p>
      <p><strong>The fee is only the government fee.</strong> A consultant’s charge, a water test or changes in your kitchen cost extra. If somebody asks you for ₹3,000 for a basic registration, you now know that ₹100 of it goes to the government for one year.</p>
      <p><strong>If your sales are close to a limit</strong>, look at the next twelve months and not only at the last year. A bakery with sales of ₹1.4 crore and three new shop orders will probably cross ₹1.5 crore. It is better to prepare the licence papers now.</p>
      <p><strong>If you do two kinds of work</strong>, run the calculator for each. A restaurant that also takes wedding orders is a restaurant and a caterer. Mention both when you apply.</p>

      <h2>What changed on 1 April 2026</h2>
      <p>For many years, the basic registration was only for sales up to ₹12 lakh. A small restaurant selling ₹50,000 a week was already above it and needed a State Licence. The new table on the government portal has raised this limit to <strong>₹1.5 crore</strong>.</p>
      <p>The upper limits moved too. A State Licence now covers sales up to ₹50 crore for most businesses, and a Central Licence starts above that. The table no longer sorts dairies and factories by litres or tonnes a day. It looks at yearly sales.</p>
      <p>Many websites, and some agents, still use the old numbers. If you read “₹12 lakh” or “₹20 crore” on a page, it was written before the change.</p>
      <p>One consultancy points out that older capacity rules may still be printed in the regulations, although the portal’s table does not use them. This matters only for large units. If you process thousands of litres or kilos a day, ask the licensing authority before you apply.</p>

      <h2>FSSAI fees and limits in one table</h2>
      <Table
        caption="Government fee for one place, for one year. Official table of 1 April 2026"
        head={["Kind of business", "Registration, ₹100", "State Licence, ₹5,000", "Central Licence, ₹7,500"]}
        rows={[
          ["Restaurant, café, cloud kitchen", "Up to ₹1.5 crore", "Up to ₹50 crore", "Above ₹50 crore"],
          ["Baker, food factory, repacker, dairy", "Up to ₹1.5 crore", "Up to ₹50 crore", "Above ₹50 crore"],
          ["Kirana, wholesaler, godown, transport", "Up to ₹1.5 crore", "Up to ₹50 crore", "Above ₹50 crore"],
          ["Tiffin service, dhaba, stall, canteen, banquet hall", "Up to ₹1.5 crore", "Above ₹1.5 crore", "Not used"],
          ["Flour, rice and dal mills", "Up to ₹1.5 crore", "Above ₹1.5 crore", "Not used"],
          ["Caterer", "Not allowed", "Up to ₹50 crore", "Above ₹50 crore"],
          ["Hotel", "Up to ₹1.5 crore", "Up to 4 stars", "5 stars and above"],
          ["Importer, exporter, e-commerce, supplements", "Not allowed", "Not allowed", "At any sales figure"],
        ]}
      />
      <p>Three fees are different. A hawker pays ₹0. A food business at a railway station pays ₹100 up to ₹1.5 crore and ₹2,000 above it. And a business that works in two or more states needs a Central Licence for its head office, for ₹7,500 a year, besides the entry for each place.</p>

      <h2>Two examples from small kitchens</h2>
      <p>Both are samples with made-up people and numbers.</p>
      <h3>A home baker in Kothrud</h3>
      <p>Snehal bakes cakes and cookies at home. She sells about ₹45,000 a month, which is ₹5.4 lakh a year. In the calculator she chooses “Home baker” and enters 540000. The answer is Registration, at ₹100 a year. For five years that is ₹500.</p>
      <p>Two years later she rents a small kitchen and starts to supply three cafés. Her sales reach ₹22 lakh. Under the old limit she would have needed a State Licence. Under the 2026 table she stays with a registration, but the new kitchen is another place. She has to apply for that address, because the certificate belongs to the place where the food is made.</p>
      <h3>A tiffin service that takes a wedding order</h3>
      <p>Vikas sends 60 tiffins a day in Pimpri and sells ₹18 lakh a year. The table lists “home based canteens and dabbawalas” by name, so a registration is enough.</p>
      <p>Then a customer asks him to cook for 300 guests. That is catering, and a caterer cannot work on a registration. If he wants to take such orders regularly, he needs a State Licence at ₹5,000 a year. He should put this cost into the price of his first order, together with the helpers and the transport.</p>

      <h2>Papers you need</h2>
      <p>For a <strong>registration</strong>, keep a photo, an identity proof and a proof of the address where you make or sell food. That is why it is quick.</p>
      <p>For a <strong>licence</strong>, the list is longer: the papers of your firm, proof that you can use the premises, the food categories you will handle and a food safety plan. A unit that makes food usually also needs a layout plan, a list of machines and a water test report. An importer needs an Import Export Code.</p>
      <p>Before you scan anything, check that the name and address match on all papers. A light bill in your father’s name and a rent agreement in yours will need a short consent letter from him. Sort this out before you start the form.</p>

      <h2>How to apply, step by step</h2>
      <ol>
        <li>Open <a href="https://foscos.fssai.gov.in" target="_blank" rel="noopener noreferrer">foscos.fssai.gov.in</a>. It is the only official portal, and the address ends in gov.in.</li>
        <li>Choose your state and your kind of business. Use the same kind that you chose in this calculator.</li>
        <li>Enter your sales, address and food categories, and upload the papers.</li>
        <li>Pay the fee on the portal and save the receipt.</li>
        <li>Note the application number. Look at the status every few days, because a question from the officer waits there for your reply.</li>
        <li>Download the certificate, print it, and put it where customers can see it.</li>
      </ol>
      <p>You can do the registration yourself on a phone in about an hour if the papers are ready. For a licence, many owners pay a consultant. Agree on the fee in writing, keep the login in your own name, and use your own mobile number for the OTP. Otherwise you may have to search for the agent every year.</p>

      <h2>After you get the number</h2>
      <p>You receive a 14-digit number. Print it on your packets, bills and menu, and add it to your profile on delivery apps. Do not print 5,000 labels before you have the final certificate in hand.</p>
      <p><strong>Pay every year.</strong> Guides on the new rules say that the licence stays valid without a renewal, but only while the yearly fee and the returns are up to date. If you miss them, the licence can be treated as suspended, and there may be no separate notice. We did not find an official date on which the yearly fee is due. Until that is clear, pay before the day on which your certificate was issued, and set a reminder one month earlier.</p>
      <p><strong>File the return if it applies to you.</strong> Manufacturers and importers send a yearly return called Form D-1 by 31 May. Guides mention ₹100 for each day of delay. Check on the portal if it applies to your kind of business.</p>

      <h2>Mistakes that cost money</h2>
      <ul>
        <li><strong>Buying a bigger licence than you need.</strong> An agent who still uses the ₹12 lakh limit may sell a State Licence to a home baker.</li>
        <li><strong>Choosing the wrong kind of business.</strong> “Retailer” is for people who sell food made by others. If you make it, you are a manufacturer or a food service.</li>
        <li><strong>Using a relative’s number.</strong> The number belongs to one business at one address. A delivery app or an officer can check it in a minute.</li>
        <li><strong>Forgetting the second kitchen or the godown.</strong> Each place needs its own entry.</li>
        <li><strong>Entering profit in place of sales.</strong> The limit is on yearly sales. A shop with ₹2 crore sales and ₹8 lakh profit needs a State Licence.</li>
      </ul>

      <h2>Before you open the kitchen</h2>
      <p>The licence is one of the smaller costs of a food business. Rent, gas, packing and wasted food decide if you will earn. Put your numbers into the <Link href="/tools/shop-profit-calculator">shop profit calculator</Link>. If you still need a name, try the <Link href="/tools/business-name-generator">business name generator</Link> before you apply, because the name goes on the certificate. If you plan to buy machines with a loan, look at the <Link href="/tools/cmegp-subsidy-calculator">CMEGP subsidy</Link> first.</p>
      <p>If you cook or bake at home, our page for <Link href="/business-coach-for-women">women who run a business</Link> talks about pricing, orders and family time in more detail.</p>
      <p><strong>Please note:</strong> this tool follows the government table of 1 April 2026. The table does not explain how to divide sales between several places, and special foods have more rules. For a licence, let the officer or the portal confirm the level before you pay.</p>
    </ToolPage>
  );
}
