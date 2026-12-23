import Link from "@/components/shared/SiteLink";
import OfferLetterApp from "@/components/templates/apps/OfferLetterApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "offer-letter-format";
const description = "Fill in an offer letter format in English or Marathi and download it in Word or PDF. Pay, joining date, hours, notice and an appointment details page.";
export const metadata = templateMetadata(slug, "Offer Letter Format in Marathi and English: Word, PDF", description);

const faqs = [
  { q: "Is an offer letter the same as an appointment letter?", a: "No. An offer letter comes first and tells the candidate what you are offering. An appointment letter is given when the person joins, and labour law lists what it must contain. The second page of this format collects those details." },
  { q: "Is an appointment letter compulsory in India?", a: "The labour code on safety and working conditions, in force since 21 November 2025, makes it compulsory for establishments it covers, usually with ten or more workers. For smaller shops the state shop law applies. Giving one to everybody is the safe habit." },
  { q: "Can I give the offer letter in Marathi?", a: "Yes. Choose Marathi above the paper. Give the language that the person reads best. You can also print both copies and sign both, but then check that the figures and dates are the same." },
  { q: "Should I write the take-home pay or the full pay?", a: "Write the parts of the pay and the total before deductions. If EPF, ESIC or professional tax will be deducted, tell the candidate roughly how much will reach the bank account. Many people leave in the first month because this was not explained." },
  { q: "How long should probation be?", a: "Three months is enough for most shop and office jobs, and some owners keep six. Choose a time in which you can really judge the work, and write down the date on which you will talk about it." },
  { q: "Can I take back an offer after the candidate accepts it?", a: "Be careful. The person may have left another job because of your letter, and it can lead to a claim against you. Speak to a lawyer first, and send an offer only when you are sure." },
  { q: "Do I need a company stamp on the letter?", a: "A clear signature with the name and post of the person who signs is the important part. A stamp is a custom in many offices, and you can add it if you have one." },
  { q: "Can I ask for the Aadhaar number?", a: "The appointment letter format in the central rules has a place for it, but only with the person’s consent. Take that consent in writing, and keep copies of identity papers where others cannot see them." },
  { q: "Do you keep the details I type here?", a: "No. The letter is made in your browser and is not sent to us. When you close the page, the candidate’s details are gone, so download your copy first." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Offer Letter Format in Marathi and English"
      description={description}
      intro="You have found the right person. Put the promise on paper before they say yes to somebody else. Change the sample, read the letter beside it, and download it."
      app={<OfferLetterApp />}
      faqs={faqs}
      faqIntro="Questions that small employers ask before they send a first offer letter."
      sources={[
        { label: "Appointment letters under Rule 6: the 16 details", href: "https://www.shiftelio.com/blog/appointment-letter-mandatory-labour-codes-india" },
        { label: "Appointment letter checklist and state rules", href: "https://meraudyog.com/templates/appointment-letter-format" },
        { label: "Maharashtra Ordinance VIII of 2025 on shops and establishments", href: "https://prsindia.org/files/bills_acts/bills_states/maharashtra/2025/Ord8of2025MH.pdf" },
        { label: "Working hours and leave in Maharashtra shops", href: "https://remunance.com/glossary/shops-and-establishments-act/" },
      ]}
      checked="23 December 2026"
      cta={{ lead: "The letter is signed.", title: "Make the first month count.", primary: { label: "Read about building a team", href: "/topics/team" }, secondary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" } }}
    >
      <h2>What the candidate looks for first</h2>
      <p>Imagine the person reading your letter at home, with the family around the table. Somebody asks, “How much will you get? When does it start? What about Sundays?” A good offer letter answers these three questions in the first half of the page.</p>
      <p>So keep the greeting short. The post, the place and the joining date come in the first paragraph. The pay comes in a small table. Everything else follows.</p>

      <h2>Offer letter and appointment letter are two papers</h2>
      <p>People use these words as if they mean the same thing. They do two different jobs.</p>
      <Table
        caption="Which paper to give, and when"
        head={["", "Offer letter", "Appointment letter"]}
        rows={[
          ["When", "After you select the person", "On or before the joining date"],
          ["Purpose", "To make a clear offer and get a yes", "To record the job as the law asks"],
          ["Who writes it", "You choose the format", "The rules give a list of details"],
          ["Contents", "Post, pay, date, main terms", "The same, and birth date, parent’s name, LIN, UAN, skill category, EPF, ESIC and more"],
        ]}
      />
      <p>The labour codes came into force on 21 November 2025. The code on safety, health and working conditions says that a covered employer must give an appointment letter. The central rules of May 2026 list 16 details for it. The usual limit is ten or more workers. The central format is for workplaces under the central government. Private shops and factories mostly follow state rules, and in May 2026 the rules for Maharashtra were still a draft.</p>
      <p>What should a small shop do in the meantime? Send this offer letter now, and complete the second page when the person joins. You will then have the main details ready, whichever format your state finally asks for. Ask your CA or labour consultant which rule applies to you today.</p>

      <h2>The pay table, line by line</h2>
      <p>The sample is a made-up appliance shop in Chinchwad that wants to hire Rohini for the counter.</p>
      <ul>
        <li>Basic pay: ₹11,000</li>
        <li>House rent allowance: ₹4,000</li>
        <li>Travel allowance: ₹2,000</li>
      </ul>
      <p>The total is ₹17,000 a month, or ₹2,04,000 a year. The letter works out both columns and writes the monthly amount in words, so that nobody can argue about a zero later.</p>
      <p>Two checks before you send it. First, the pay must not be below the minimum wage for that work in your area. Second, do not keep the basic pay very low only to save on EPF or gratuity. Under the labour codes, allowances above half of the total pay are counted as wages. A structure made to avoid this may not help you.</p>
      <p>And remember that the pay is not your full cost. There may also be EPF, ESIC, a bonus, a uniform and the weeks in which the new person is learning. Our <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> shows how much more you must sell to cover one more salary.</p>

      <h2>Six terms that prevent most quarrels</h2>
      <h3>Working hours and the weekly off</h3>
      <p>Write the real timing, and not the one you wish for. If the shop closes at 9 pm in the Diwali weeks, say so in the interview. In Maharashtra the shop law allows up to 48 hours of work in a week, and every worker must get one full day off. Longer work means overtime pay.</p>
      <h3>Salary date</h3>
      <p>“In the first week” is not a date. “By the 7th” is. Keep this one promise every month, and people will forgive you many other things.</p>
      <h3>Probation</h3>
      <p>It is a trial for both sides. Tell the person what you will look at: coming on time, correct bills, behaviour with customers. Do not extend it quietly. Meet, talk, and write down the decision.</p>
      <h3>Notice</h3>
      <p>Thirty days is common for small businesses. Ask yourself how long you need to find and train a replacement. The same number should apply to you when you end the job.</p>
      <h3>Leave</h3>
      <p>State the casual leave, and how to ask for it. For Maharashtra shops, guides report eight days of casual leave in a year, and there are also paid festival holidays and earned leave under the law. Your letter can give more than the law. It cannot give less.</p>
      <h3>Trust</h3>
      <p>The letter has one line about customer lists, prices and accounts. Keep it simple. A two-page secrecy clause will only frighten a counter salesperson.</p>

      <h2>From “selected” to the first morning</h2>
      <ol>
        <li><strong>Call first.</strong> Tell the person the post, the pay and the date on the phone. The letter should not contain a surprise.</li>
        <li><strong>Send the letter the same day.</strong> Good candidates often have a second offer. A gap of a week looks like doubt.</li>
        <li><strong>Give a last date.</strong> Five to seven days is fair. The format puts it in the letter and asks for a signed copy.</li>
        <li><strong>Call once before the joining date.</strong> Ask if anything has changed. It is better to know on Friday than on Monday at 10.</li>
        <li><strong>Keep the first day ready.</strong> A name in the register, a place to keep the bag, and one person who will sit with the newcomer.</li>
      </ol>
      <p>From the first month, give a payslip as well. The <Link href="/templates/salary-slip-format">salary slip format</Link> uses the same parts of the pay, so the two papers will match.</p>

      <h2>Mistakes we would avoid</h2>
      <ul>
        <li><strong>A promise that is only spoken.</strong> “After six months I will increase it” is remembered by one side and forgotten by the other. Write it, or do not say it.</li>
        <li><strong>“All types of work” as the duty.</strong> The person will feel cheated when a salesperson is asked to clean the godown every day. Name three or four real duties.</li>
        <li><strong>Keeping original certificates.</strong> Look at them, take a copy and give them back.</li>
        <li><strong>A bond copied from a large company.</strong> Such clauses are often hard to enforce, and they scare good people away. Take a lawyer’s advice if you spend real money on training.</li>
        <li><strong>The old name in a new letter.</strong> Clear the sample first and fill each letter from the beginning.</li>
      </ul>

      <h2>When you need a professional</h2>
      <p>This is a general format for shops, offices and small units. Get it checked by a labour consultant or a lawyer if you employ ten or more people, hire on contract, run night shifts, or do work that can be dangerous. Also check it when you use the format for the first time. After that, one yearly look is enough, because the rules in this area are still changing.</p>
      <p>If you are not sure that you need a person at all, read our page on <Link href="/topics/team">building a team</Link> before you print the letter. It explains how to test a candidate with a small piece of real work, and what to teach in the first 30 days.</p>
    </TemplatePage>
  );
}
