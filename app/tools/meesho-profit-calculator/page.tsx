import Link from "@/components/shared/SiteLink";
import Meesho from "@/components/tools/calculators/Meesho";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";

const slug = "meesho-profit-calculator";
const description = "Free Meesho profit calculator for sellers. Enter your price, shipping, returns and GST to see the real profit per order and the lowest price that is safe.";
export const metadata = toolMetadata(slug, "Meesho Profit Calculator for Sellers (Free, Online)", description);

const faqs = [
  { q: "How much commission does Meesho take?", a: "Meesho’s own pricing page says 0% commission in all categories. Shipping, return charges, ads and GST on these charges still reduce your money. If your payment report shows a commission, type that percentage in the calculator." },
  { q: "Who pays the shipping, the customer or the seller?", a: "Seller guides explain this in different ways. Look at one finished order in your own payment report. If a shipping charge was taken from your price, enter it. If your price is what you receive and shipping was added on top for the customer, enter 0." },
  { q: "What is the difference between an RTO and a customer return?", a: "In an RTO the parcel was never delivered. The customer refused it, or was not at home. In a customer return the parcel was delivered and then sent back. A customer return usually costs you much more, because there is a return shipping charge." },
  { q: "What are TCS and TDS on Meesho?", a: "They are taxes that the platform holds back from your payment. TCS under GST is 0.5% of the taxable value, and income tax TDS is 0.1% of sales. You claim both later, so they block your cash but do not reduce your profit." },
  { q: "Is TDS always deducted?", a: "Not for everybody. An individual or a Hindu undivided family can be free from it up to ₹5 lakh of sales in a year on one platform, if PAN or Aadhaar is given. Companies and firms do not have this limit." },
  { q: "Can I sell on Meesho without a GST number?", a: "Meesho’s supplier site says that sellers without a GST number can use an enrolment ID. Then you cannot claim the 18% GST on shipping and other charges, so choose No in the calculator. Ask a CA which option suits your turnover." },
  { q: "Why is my bank payment different from the profit here?", a: "The payment does not know what the product and the packing cost you. It also includes GST that you must pay to the government. A return can be deducted in a later payment cycle, so compare a full month and not one day." },
  { q: "What is a good return rate?", a: "There is no single number. A light saree and a pair of shoes behave differently. Look at the line “Customer returns you can bear” in your own result. Try to stay at half of that number, so that one bad week does not hurt you." },
  { q: "Is this calculator made by Meesho?", a: "No. We are not connected with Meesho. The calculator uses the charges that you type, and your payment report is always the final word." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="Meesho Profit Calculator for Sellers"
      description={description}
      intro="Orders are coming, but is money left? Enter your price, costs and returns. You will see the real profit on each order you send, and the lowest price that is safe for you."
      calculator={<Meesho />}
      faqs={faqs}
      faqIntro="What Meesho sellers ask about charges, returns and tax."
      checked="23 December 2026"
      sources={[
        { label: "Meesho: pricing and commission for suppliers", href: "https://supplier.meesho.com/pricing" },
        { label: "Meesho: how selling and payment work", href: "https://supplier.meesho.com/how-it-works" },
        { label: "StitchMagic: Meesho charges, with links to Meesho’s pages", href: "https://stitchmagic.in/tools/meesho-commission-calculator" },
        { label: "EcomVanshika: return and RTO charges in 2026", href: "https://www.ecomvanshika.com/blog/meesho-returns-rto-guide" },
        { label: "ComplyLocal: TDS for e-commerce sellers", href: "https://complylocal.com/blog/section-194o-tds-ecommerce-sellers/" },
        { label: "Limpo: GST TCS and income tax TDS for online sellers", href: "https://limpo.in/blog/tcs-tds-ecommerce-sellers-india-section-52-194o" },
      ]}
      cta={{ lead: "More orders will not fix a bad price.", title: "Learn to sell at a profit.", primary: { label: "See Sales & Marketing", href: "/courses/sales-marketing" }, secondary: { label: "Read about pricing and cash", href: "/topics/finance" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is your profit on <strong>each order you send</strong>, not on each order that is delivered. This matters. If you send 100 parcels and 22 come back, the other 78 must pay for all of them.</p>
      <ul>
        <li><strong>One order that the customer keeps</strong> is what most sellers call their profit. It looks good because it ignores returns.</li>
        <li><strong>One customer return</strong> and <strong>One RTO</strong> show what you lose on each parcel that comes back.</li>
        <li><strong>Lowest price</strong> is the price you need for the profit you typed. Below it, you earn less than you wanted.</li>
        <li><strong>Customer returns you can bear</strong> is the point where your profit becomes zero, if your RTO orders stay the same.</li>
      </ul>
      <p>If the result says “Loss”, do not send more orders to make up for it. Each extra order adds to the loss. Change the price, the return rate or the product first.</p>

      <h2>Where to find each number</h2>
      <p>The sample charges in the form are only a starting point. Meesho’s charges depend on the weight, the product and your account, and they change. Open your supplier panel and download the payment report of last month. Then fill in the form like this.</p>
      <Table
        caption="Fields in the calculator and where the number comes from"
        head={["Field", "Where to look"]}
        rows={[
          ["Your price", "The price on which Meesho works out your payment. It may be lower than what the customer sees."],
          ["Shipping charge", "The product details in your panel, or the shipping column in the payment report. Use the amount before GST."],
          ["Customer return charge", "The return line of a returned order in the report. Seller guides from 2026 show about ₹150 to ₹175 for a light parcel, so check yours."],
          ["RTO charge", "Meesho’s pricing page says that an undelivered parcel comes back free. If your report shows a charge, type it."],
          ["Commission", "Meesho’s pricing page says 0%."],
          ["Ads", "Your ad bill for the month, divided by the orders you sent."],
          ["Returns and RTO", "Count them from the same month. Divide each by the orders sent."],
        ]}
      />
      <p>One question confuses many new sellers: who pays the shipping? Some guides say the customer, and others say the seller. Do not guess. Take one delivered order, and compare your price with the money that came to the bank. The difference tells you what was taken from you.</p>

      <h2>A worked example</h2>
      <p>These are sample numbers for a made-up seller. Pooja sells kurtis at ₹399, with 5% GST in the price. She has a GST number and claims input credit. One kurti costs her ₹160 without GST, and packing costs ₹12. The shipping charge is ₹65, a customer return costs ₹150, and ads come to ₹8 for each order.</p>
      <p>Out of 100 orders, 12 are returned by customers and 10 are never delivered. Out of 10 pieces that come back, she can sell 8 again.</p>
      <Table
        caption="What 100 orders give Pooja, with sample numbers"
        head={["Type of order", "Orders", "Result for one", "Total"]}
        rows={[
          ["Kept by the customer", "78", "₹135 profit", "₹10,530"],
          ["Customer return", "12", "₹267 loss", "−₹3,204"],
          ["RTO", "10", "₹52 loss", "−₹520"],
          ["All orders", "100", "₹68.06 profit", "₹6,806"],
        ]}
      />
      <p>Pooja thought she was making ₹135 on every kurti. The real number is ₹68. On 300 orders a month, that is ₹20,418 and not ₹40,500. She can still run the business well, but only if she plans with the right number.</p>
      <p>Now she tries two changes in the calculator:</p>
      <ul>
        <li><strong>Customer returns fall from 12% to 6%.</strong> The profit goes up to ₹92.18 on each order, or about ₹27,654 a month. Her price did not change.</li>
        <li><strong>She cuts the price to ₹349 to get more orders.</strong> The profit falls to ₹30.92. She now needs 661 orders to earn what 300 orders gave her before.</li>
      </ul>
      <p>For a profit of ₹50 on each order, her lowest safe price is ₹375. That is the number to write on a card near the computer before the next sale.</p>

      <h2>How the calculator treats GST, TCS and TDS</h2>
      <p><strong>GST in your price is not your income.</strong> With 5% GST, a price of ₹399 has ₹380 for you and ₹19 for the government. The calculator takes this out first.</p>
      <p><strong>GST on charges can come back.</strong> Shipping and other services carry 18% GST. If you have a GST number, you can normally claim this as input credit, so it is not a cost. Without a GST number, you cannot claim it. The calculator then adds it to your costs.</p>
      <p><strong>TCS and TDS are your own money, held for some time.</strong> TCS under GST is 0.5% of the value before GST. TDS under income tax is 0.1%. You get the credit when you file your returns. Many sellers forget to claim it, so ask your CA to check both every month.</p>
      <p>GST on goods that you throw away has its own rules, and you may have to give back the input credit on them. The calculator does not include this. If many pieces are damaged, speak to your CA.</p>

      <h2>How to bring returns down</h2>
      <p>In Pooja’s example, six fewer customer returns out of 100 added ₹24 to the profit on every order. Few price changes can do that. Start with the product that comes back the most, and work through this list.</p>
      <ol>
        <li><strong>Read the reasons.</strong> Take the last 20 returns and write down why each came back. Usually two reasons cover most of them.</li>
        <li><strong>Fix the size chart.</strong> Measure five pieces with a tape, in centimetres. Do not copy the chart from another seller.</li>
        <li><strong>Show the real colour.</strong> Add one photo taken in daylight on a phone, next to the studio photo.</li>
        <li><strong>Say what the fabric is.</strong> Write if it is thin, if it needs a lining, and if the colour can run in the first wash.</li>
        <li><strong>Check before you pack.</strong> One person checks the size, the colour and the stitching against the label. It takes less than a minute.</li>
        <li><strong>Pack for rain and rough hands.</strong> A torn bag turns a good product into a return.</li>
        <li><strong>Send on the same day.</strong> People who wait for a week often refuse the parcel, and that becomes an RTO.</li>
      </ol>
      <p>If a product still has high returns after two months, stop selling it. One bad product can eat the profit of three good ones. Our page on <Link href="/topics/operations">business systems</Link> shows how to write a simple checking step that a helper can follow.</p>

      <h2>Raising the price before a sale will not work from January</h2>
      <p>From 1 January 2027, an online discount must be compared with your lowest price of the last 30 days. So you cannot raise the price to ₹599 for a week and then show a big cut to ₹399.</p>
      <p>This makes your lowest safe price more important. If you sell below it for one weekend, that low price becomes the “old price” for the next 30 days. Your next offer will then look small, even if it is generous. We explain this with examples in our guide to the <Link href="/blogs/ecommerce-rules-january-2027-small-online-sellers">new e-commerce rules</Link>.</p>

      <h2>Mistakes that hide a loss</h2>
      <ul>
        <li><strong>Looking only at the bank payment.</strong> It does not know your product cost, your packing or your GST on sales.</li>
        <li><strong>Copying the lowest price in the category.</strong> That seller may buy cheaper than you, or may be losing money too.</li>
        <li><strong>Counting all returned pieces as good stock.</strong> Some come back used, dirty or in the wrong box. Count honestly for one month.</li>
        <li><strong>Forgetting your own time.</strong> If you pack for four hours a day, that work has a price. Add it to the packing cost if you want to hire somebody later.</li>
        <li><strong>One average for all products.</strong> Do this calculation for each of your top five products. You may find that one of them earns most of your money.</li>
        <li><strong>Doing it once.</strong> Charges and return rates move. Repeat it in the first week of every month.</li>
      </ul>

      <h2>What to do with the result this week</h2>
      <p>Write down the real profit of your five best-selling products. Raise the price of one that is below your lowest safe price, and watch the orders for two weeks. Fix the photos and the size chart of the one with the most returns. Leave the others alone, so that you can see what worked.</p>
      <p>The monthly figure here is before rent, salaries, phone bills and income tax. To see the full picture of a shop, use the <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> as well.</p>
      <p><strong>Please note:</strong> we are not connected with Meesho, and this page is not advice from Meesho. The answer is an estimate from the numbers you type. Check the charges in your own panel before you change your prices.</p>
    </ToolPage>
  );
}
