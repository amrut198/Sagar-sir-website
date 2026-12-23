import QuotationApp from "@/components/templates/apps/QuotationApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import Link from "@/components/shared/SiteLink";

const slug = "quotation-format";
const description = "Fill in a quotation format in Marathi or English and download it in Word, Excel or PDF. Items, GST, validity, payment terms and total in words. Free.";
export const metadata = templateMetadata(slug, "Quotation Format in Marathi and English: Word, Excel, PDF", description);

const faqs = [
  { q: "Is this quotation format free?", a: "Yes. You can fill it in and download it in Word, Excel or PDF as many times as you need. There is no sign-up." },
  { q: "Can I get the quotation in Marathi?", a: "Yes. Choose Marathi above the paper, and all the headings change. Type the names and items in Marathi too, if your customer prefers it." },
  { q: "Is a quotation the same as a bill?", a: "No. A quotation is your offer before the work begins. The bill, or tax invoice, comes when you supply the goods or finish the work." },
  { q: "Should I add GST to a quotation?", a: "If you are registered under GST, show the tax on its own line so that the customer is not surprised by the bill. If you are not registered, choose No GST. You cannot collect GST without a registration." },
  { q: "How many days should a quotation stay valid?", a: "There is no fixed rule. Fifteen days is common in small businesses. If your material price changes every week, use seven days." },
  { q: "Can I change the quotation after the customer accepts it?", a: "Not on your own. Once the customer has accepted, a new price needs a new agreement. If the work grows, send a second quotation for the extra part and get a yes for it." },
  { q: "Does the customer have to sign it?", a: "A signature helps if there is a dispute later. A clear reply on WhatsApp or email, such as “Quotation Q-27 is accepted”, is also useful proof. Keep it." },
  { q: "Do you see what I type here?", a: "No. The paper is made in your browser. Only your business name is remembered on this device if you typed it on the templates page." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Quotation Format in Marathi and English"
      description={description}
      intro="A customer wants a price by this evening? Change the sample below, look at the finished paper beside it, and download it in Word, Excel or PDF."
      app={<QuotationApp />}
      faqs={faqs}
      faqIntro="What owners ask before they send their first written quotation."
      checked="23 December 2026"
      cta={{ lead: "The price is written.", title: "Now close the sale.", primary: { label: "See Sales & Marketing", href: "/courses/sales-marketing" }, secondary: { label: "Read about sales", href: "/topics/sales" } }}
    >
      <h2>How to fill it in</h2>
      <p>Start with the items. Write each one so that a stranger could understand it. “Safety door” can mean many things. “Safety door, mild steel, 7 × 3 feet, painted” can mean only one, and nobody can say later that they expected stainless steel.</p>
      <ol>
        <li><strong>Your name and phone.</strong> The customer may compare three papers on the same table. Yours should say clearly who sent it.</li>
        <li><strong>A number and a date.</strong> Use one series, such as Q-27, Q-28. When the customer calls, you will find the paper in ten seconds.</li>
        <li><strong>Items, quantity and rate.</strong> Put fitting and transport on their own lines if you charge for them.</li>
        <li><strong>Tax.</strong> Choose your GST rate, or No GST if you are not registered.</li>
        <li><strong>The three terms.</strong> When it will be ready, how the customer pays, and what is not included.</li>
      </ol>
      <p>Then switch to the blank paper and print a few copies. They are useful at a customer’s house, where you measure and write by hand.</p>

      <h2>The line people forget</h2>
      <p>Most quotations have a price. Many do not say when that price has to be paid. If the paper is silent, the customer may think that he has 30 days, and you may think that he will pay at the door.</p>
      <p>Write it in one plain line: “50% in advance, the rest on the day of fitting.” If you give credit, write the number of days. A micro or small manufacturer or service provider with Udyam registration also has the law on its side after that date. Our <Link href="/tools/msme-interest-calculator">MSME interest calculator</Link> shows how much a late buyer owes.</p>

      <h2>What to write under “not included”</h2>
      <p>This box saves more arguments than any other part of the paper. Think of the last three jobs that ended with a phone call and a raised voice. What did the customer expect for free? Write those things here.</p>
      <ul>
        <li>A carpenter: polish, electrical work, moving old furniture</li>
        <li>A caterer: serving staff, extra guests, disposal of waste</li>
        <li>A printer: design changes after approval, urgent delivery</li>
        <li>A repair shop: spare parts that are found faulty after opening the machine</li>
      </ul>
      <p>You are not being difficult. You are telling the customer the full cost while he can still decide calmly.</p>

      <h2>A worked example</h2>
      <p>The sample on this page is a made-up fabrication shop in Bhosari. Mrs. Kulkarni needs one safety door and three window grills.</p>
      <ul>
        <li>One door at ₹9,500</li>
        <li>Three grills at ₹2,400 each, which makes ₹7,200</li>
        <li>Fitting at ₹1,200</li>
      </ul>
      <p>The total is ₹17,900. If the shop were registered and the rate were 18%, the paper would add ₹3,222 and show ₹21,122. Choose 18% in the form and watch the last three lines change.</p>
      <p>Before you send your own, check that the price covers your costs and leaves a profit. A low quotation that wins the job can still lose you money. The <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> helps you see the difference between margin and markup.</p>

      <h2>Word, Excel or PDF?</h2>
      <p><strong>PDF</strong> is best for sending. It looks the same on every phone, and the customer cannot change a figure by mistake. Press Print and choose “Save as PDF” in the list of printers.</p>
      <p><strong>Word</strong> is best when you want to add your logo, a photo of the design or a longer note.</p>
      <p><strong>Excel</strong> is best when you quote often. The yellow cells are yours to fill, and the amounts and the total work themselves out. There is room for 15 items.</p>

      <h2>After you send it</h2>
      <p>Many good quotations die in silence. The customer was busy, and nobody called him. Send it the same day if you can, and write down two dates: one to call after two days, and one a day before the price ends.</p>
      <p>When you call, do not ask, “What did you decide?” Ask, “Did you find anything in the quotation that is not clear?” People answer that question, and you will hear the real doubt.</p>
      <p>If the answer is “too expensive”, do not cut the price at once. Offer a smaller job, a different material or a longer delivery time. Then the lower price has a reason. There is more on this in our guide to <Link href="/topics/sales">sales</Link>.</p>
      <p>When the customer says yes, keep the accepted copy with the order. And when the work is done, make the bill with the <Link href="/templates/gst-invoice-format">GST invoice format</Link>, using the same item names and rates.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li><strong>No last date.</strong> A customer comes back after four months and wants the old price. With a date on the paper, you can say no politely.</li>
        <li><strong>Only a total.</strong> “All work, ₹17,900” leaves nothing to discuss except the total. Separate lines let the customer drop one item and not the whole order.</li>
        <li><strong>GST in small letters.</strong> “Taxes extra” at the bottom feels like a trick when the bill comes. Show the full amount.</li>
        <li><strong>Copying an old file.</strong> The previous customer’s name stays in one corner. Clear the sample and begin again each time.</li>
      </ul>
      <p><strong>Please note:</strong> this is a general format for small businesses. For a large contract or government work, use the format that the buyer gives you, and show it to your CA.</p>
    </TemplatePage>
  );
}
