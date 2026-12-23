import Link from "@/components/shared/SiteLink";
import PartnershipDeedApp from "@/components/templates/apps/PartnershipDeedApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "partnership-deed";
const description = "Fill in a partnership deed format in Marathi or English for 2 to 6 partners. Capital, profit share, exit, death and disputes. Download in Word or PDF.";
export const metadata = templateMetadata(slug, "Partnership Deed Format in Marathi and English: Word, PDF", description);

const faqs = [
  { q: "Is a written partnership deed compulsory?", a: "A partnership can exist without a written deed. But you will need one for the bank account, the PAN, registration and the tax deduction for pay and interest to partners. Without it, you also have no proof of what you agreed." },
  { q: "How much stamp duty does a partnership deed need in Maharashtra?", a: "Guides that mention the 2024 change report ₹500 for cash capital up to ₹50,000 and about 1% above that, up to ₹50,000. Capital in the form of land or buildings is charged differently. Please confirm the amount with the stamp office or your CA before you buy the stamp paper." },
  { q: "Do we have to register the partnership firm?", a: "In Maharashtra the Act gives one year from the start of the firm to apply to the Registrar of Firms, with a late charge after that. An unregistered firm generally cannot go to court to recover money under a contract, so do it early." },
  { q: "Can profit be shared differently from the capital?", a: "Yes. One partner may bring more money and another may do more work. You can agree on any shares that add up to 100%. Write both columns clearly, as this format does." },
  { q: "Can a husband and wife be partners?", a: "Yes, two adults can be partners even if they are married to each other. The tax department may still ask who really works in the business and where the capital came from, so keep proof of both." },
  { q: "What happens to the firm when a partner dies?", a: "If the deed is silent, the firm can come to an end. This format lets the others continue when at least two partners remain. A firm needs at least two people, so with only one left the accounts must be settled." },
  { q: "Can partners take a salary from the firm?", a: "Working partners can, if the deed allows it and states the amount or the method. The income tax law limits how much the firm can deduct for all partners together. Ask your CA to check the figures against your expected profit." },
  { q: "Does the deed need a notary or witnesses?", a: "Two witnesses are the usual practice, and banks and offices often ask for a notarised copy. Ask the Registrar of Firms and your bank what they want before the signing day." },
  { q: "Is this deed ready to sign?", a: "No. It is a sample that helps you to discuss and decide. A lawyer or chartered accountant must read it, correct it for your case and tell you the correct stamp duty." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Partnership Deed Format in Marathi and English"
      description={description}
      intro="Talk about money and exits while you still like each other. Fill in this sample together, read every clause aloud, and take the paper to a lawyer or CA."
      app={<PartnershipDeedApp />}
      faqs={faqs}
      faqIntro="Questions that friends and families ask before they start a firm together."
      sources={[
        { label: "Indian Partnership Act, 1932, as it applies in Maharashtra", href: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2025/02/20250210305301303.pdf" },
        { label: "ComplyKart: stamp duty on partnership deeds, by state", href: "https://www.complykart.com/blog/partnership-deed-stamp-duty-state-wise-guide" },
        { label: "TaxGuru: pay and interest to partners under the Income-tax Act, 2025", href: "https://taxguru.in/income-tax/complete-guide-partners-remuneration-interest-partnership-firms-llps-income-tax-act-2025-section-35e-income-tax-act-2025.html" },
        { label: "BCAS: procedures for partnership firms in Maharashtra", href: "https://www.bcasonline.org/Referencer2016-17/Other%20Laws/partnership_firms_procedures.html" },
      ]}
      checked="23 December 2026"
      cta={{ lead: "You have chosen your partner.", title: "Now plan the business.", primary: { label: "See Business Canvas", href: "/courses/business-canvas" }, secondary: { label: "Get the free canvas", href: "/templates/business-model-canvas" } }}
    >
      <p><strong>Read this first.</strong> This is a sample to help you decide your terms. It is not legal advice. Do not sign it until a lawyer or chartered accountant has checked it.</p>

      <h2>Have this conversation before you type anything</h2>
      <p>Meet once without the laptop. Make tea, switch off the phones and ask each other these seven questions. Write down the answers even when they feel obvious.</p>
      <ol>
        <li>How much money will each of us bring, and on which date?</li>
        <li>Who will work every day, and who will only invest?</li>
        <li>What does each of us need to take home every month?</li>
        <li>Up to what amount can one of us decide alone?</li>
        <li>If we lose money for a year, who will put in more?</li>
        <li>What if one of us wants to leave after two years?</li>
        <li>What will our families get if one of us dies?</li>
      </ol>
      <p>The last two are uncomfortable. They are also the reason for having a deed. If you cannot finish this talk as friends, it is better to learn that now.</p>

      <h2>The sample firm</h2>
      <p>The deed on this page belongs to three made-up partners in Satara who want to make spices and dry snacks.</p>
      <Table
        caption="Sample figures. Put your own in the form"
        head={["Partner", "Capital", "Share", "Pay per month"]}
        rows={[
          ["Sunita", "₹3,00,000", "50%", "₹15,000"],
          ["Vaishali", "₹2,00,000", "30%", "₹12,000"],
          ["Nitin", "₹2,00,000", "20%", "No pay, he has a job"],
        ]}
      />
      <p>Look at Vaishali and Nitin. They bring the same money, but her share is larger because she runs the kitchen every day. This is perfectly normal. It becomes a problem only when nobody has written down the reason.</p>
      <p>The form adds up the shares. If they come to 95% or 105%, it asks you to correct them before you can download the deed.</p>

      <h2>The clauses in plain words</h2>
      <h3>Clauses 1 to 3: name, place and start</h3>
      <p>Describe the business narrowly enough to be clear and widely enough to grow. “Making and selling spices” is better than “food business”. If one partner later wants to open a hotel with the firm’s money, the others can point to this line.</p>
      <h3>Clause 4: capital, shares and pay</h3>
      <p>These are three separate things. Capital is what you bring. The share is how you divide profit and also loss. Pay is for work, and it is taken out before the profit is divided.</p>
      <p>If somebody brings a machine or a vehicle in place of cash, write its agreed value. If somebody brings land or a building, stop and ask a lawyer, because the stamp duty and the tax can be very different.</p>
      <h3>Clause 5: interest on capital</h3>
      <p>Interest is a fair way to thank the partner who has put in more money. Tax guides report that the firm can deduct up to 12% simple interest a year, and only if the deed allows it. The form does not accept a higher figure. Leave the box empty if you do not want any interest.</p>
      <h3>Clause 6: the bank account</h3>
      <p>Two signatures are slower and safer. One signature is faster, and it needs more trust. Many small firms choose any two partners. Whatever you decide, keep the firm’s money out of personal accounts from the first day.</p>
      <h3>Clauses 7 and 8: duties and big decisions</h3>
      <p>In a partnership, a promise made by one partner can bind the others, and each partner can be asked to pay the firm’s debts from personal property. That is why loans, guarantees and large purchases need everybody’s agreement here. Choose a limit that does not stop daily work. For a small unit, it could be a little more than your usual purchase of material.</p>
      <h3>Clause 9: accounts</h3>
      <p>The books must be open to all partners. Decide on one day in a month when you look at sales, expenses and the bank balance together. Most suspicion between partners begins with a figure that somebody “forgot to mention”.</p>
      <h3>Clauses 10 and 11: joining and leaving</h3>
      <p>Nobody joins without the agreement of all. A person who wants to leave gives notice in writing. Three months is the sample. Think about how long the others would need to take over the work.</p>
      <h3>Clause 12: death or long illness</h3>
      <p>Without this clause, the death of one partner can end the firm. With it, the others can continue if at least two of them remain, and the family receives the money due to it. In a firm of two people, the survivor cannot be a partnership alone, so plan for that with your lawyer.</p>
      <h3>Clause 13: how the leaving partner is paid</h3>
      <p>This is the clause that protects a friendship. It says what is counted and by when it is paid. It also says that a chartered accountant chosen by both sides will decide the value if you cannot agree. Do not choose a period so short that paying one partner closes the shop.</p>
      <h3>Clauses 14 to 16: disputes, closing and law</h3>
      <p>First you talk, then one arbitrator decides. Arbitration also costs money and time, so ask your lawyer if it suits the size of your firm.</p>

      <h2>After the lawyer says yes</h2>
      <ol>
        <li><strong>Find out the stamp duty.</strong> For Maharashtra, guides that mention the 2024 amendment report ₹500 for cash capital up to ₹50,000, about 1% above that, and a maximum of ₹50,000. On the sample capital of ₹7,00,000 that would be about ₹7,000. Some websites still show the older maximum of ₹15,000. Confirm before you buy the stamp paper.</li>
        <li><strong>Print and sign.</strong> The duty should be paid before anybody signs. All partners sign every page, with two witnesses who are not partners.</li>
        <li><strong>Get a PAN for the firm</strong> and open the bank account with a copy of the deed.</li>
        <li><strong>Apply to the Registrar of Firms.</strong> The Act for Maharashtra gives one year from the start. It lists a late charge of ₹100 for each year or part of a year. Check the present application fee on the official portal.</li>
        <li><strong>Take the other registrations</strong> that your business needs, such as Udyam, GST or a food licence. The <Link href="/tools/fssai-fee-calculator">FSSAI licence finder</Link> covers the last one.</li>
      </ol>
      <p>Do not leave registration for later. Under section 69 of the Act, an unregistered firm generally cannot sue a customer to recover money under a contract. You may discover this on the day a large buyer stops paying.</p>

      <h2>Where partnerships usually go wrong on paper</h2>
      <ul>
        <li><strong>“50-50, because we are friends.”</strong> Equal shares are fine if the money and the work are equal. If they are not, one person will start counting within a year.</li>
        <li><strong>No rule for the partner who stops coming.</strong> The deed gives pay only to partners who work. Talk about what “work” means: which days, and which tasks.</li>
        <li><strong>Pay without a figure.</strong> The tax law wants the deed to allow the pay. A line such as “as decided from time to time” can cause trouble. Ask your CA for the wording.</li>
        <li><strong>A deed that nobody opens again.</strong> When the capital, the address or a partner changes, the deed must change too. Put a yearly date in your calendar.</li>
        <li><strong>A copy from the internet, signed in one evening.</strong> That includes this one. A few thousand rupees for a professional is cheap compared with a court case between friends.</li>
      </ul>

      <h2>Is a partnership the right form for you?</h2>
      <p>A partnership is easy to start and has less paperwork than a company. The price is that each partner carries the debts of the firm personally. If you plan to take large loans, sign big contracts or bring in investors, ask your CA to compare it with an LLP and a private limited company.</p>
      <p>If you are still at the idea stage, fill in a <Link href="/templates/business-model-canvas">Business Model Canvas</Link> together first. An hour with those nine boxes shows quickly if both of you have the same business in mind. Our page on <Link href="/topics/startup">starting up</Link> explains the steps that come next.</p>
    </TemplatePage>
  );
}
