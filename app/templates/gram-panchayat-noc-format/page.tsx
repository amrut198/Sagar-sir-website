import Link from "@/components/shared/SiteLink";
import PanchayatNocApp from "@/components/templates/apps/PanchayatNocApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "gram-panchayat-noc-format";
const description = "Fill in a gram panchayat NOC format for your business in Marathi or English. Application, self-declaration and owner’s consent, in Word or PDF. Free.";
export const metadata = templateMetadata(slug, "Gram Panchayat NOC Format in Marathi for Business", description);

const faqs = [
  { q: "Is a gram panchayat NOC compulsory for every village business?", a: "Not by one general rule. A 2015 circular of the state’s Rural Development Department says that the Village Panchayats Act has no such provision outside notified PESA areas. But another law, a bank, the electricity company or a scheme office may ask for it. Ask the office that wants the paper to show you the rule." },
  { q: "How long can the gram panchayat take?", a: "The department’s circular gives 30 office days from the day it receives your application, unless another Act fixes a different period. Count from the date on your acknowledgement." },
  { q: "What if there is no reply after 30 days?", a: "Older advice says that the NOC is then treated as given. A newspaper report on the circular of 19 October 2020 says this was changed: you can now appeal to the Block Development Officer within 60 working days. Ask at the Panchayat Samiti office for the present procedure." },
  { q: "Can they refuse without giving a reason?", a: "The circular says that a refusal must have proper reasons in writing. The request for written reasons is already in this application." },
  { q: "Is a self-declaration enough?", a: "Sometimes. A website for digital service centres reports that a government resolution of 13 February 2019 closed the NOC service for jobs and business and accepts a self-declaration instead. We could not confirm this from the resolution itself, so ask your gram panchayat first. The second page of this format is a self-declaration." },
  { q: "What is the fee for the NOC?", a: "We did not find one fixed fee for the whole state. Ask at the office, pay only against a receipt, and keep that receipt with your papers." },
  { q: "My shop is on rent. What do I need?", a: "Usually the owner’s consent and a rent agreement. Choose “It is on rent” in the form, and a consent paragraph for the owner to sign is added to the paper." },
  { q: "Does the NOC replace a food licence or other registrations?", a: "No. It only says that the gram panchayat has no objection. Food registration, Udyam, GST and pollution consent are separate, and you take the ones that apply to your work." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Gram Panchayat NOC Format for a Business"
      description={description}
      intro="Starting a flour mill, a dairy or a small shop in your village? Fill in the details once. You get the application, a self-declaration and the owner’s consent, in Marathi or English."
      app={<PanchayatNocApp />}
      faqs={faqs}
      faqIntro="What people ask before they go to the gram panchayat office."
      checked="23 December 2026"
      sources={[
        { label: "Rural Development Department circular, 11 December 2015, on NOCs for industrial and commercial use", href: "http://maharashtrahousingandbuildinglaws.com/government-circular-dt-11th-december-2015-department-of-rural-development-sub-issue-of-noc-by-village-panchayat-for-industrial-or-commercial-purposes/" },
        { label: "The Hitavada: report on the October 2020 circular and the appeal", href: "https://www.thehitavada.com/Encyc/2020/11/6/NOC-from-Gram-Panchayat-necessary-for-new-industries.html" },
        { label: "MahaEd: gram panchayat forms and the self-declaration in place of an NOC", href: "https://mahaed.com/grampanchayat-dakhale-arj-namune-pdf-word-in-marathi/" },
        { label: "Valke gram panchayat, Ratnagiri: papers for certificates", href: "http://gpvalke.com/required-documents-for-government-certificates/" },
        { label: "Maharashtra Village Panchayats Act (India Code)", href: "https://www.indiacode.nic.in/bitstream/123456789/19645/1/village_panchayat.pdf" },
      ]}
      cta={{ lead: "The permission is one paper.", title: "Plan the rest too.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about starting up", href: "/topics/startup" } }}
    >
      <h2>Before you write, ask one question</h2>
      <p>Go to the gram panchayat office and ask, “Do you have your own form for this?” Many offices do. If they give you one, use theirs and copy your details from this page. If they say, “Write an application”, print this one.</p>
      <p>Ask a second question at the office that sent you. A bank, an electricity office or a scheme department may want particular words in the certificate, such as the power load or the property number. It is easier to add a line now than to come back for a new certificate later.</p>

      <h2>Do you really need an NOC?</h2>
      <p>People often hear that nothing can start in a village without this paper. The state’s own circular is more careful. In December 2015 the Rural Development Department wrote that the Village Panchayats Act does not demand a gram panchayat’s permission for industry outside the notified PESA areas. The NOC is needed where some other law or department asks for it, for example for non-agricultural use of land, a building, pollution consent, water or an electricity connection.</p>
      <p><strong>In PESA areas the rules are different.</strong> These are notified tribal areas, where the gram sabha has a larger role. If your village is one of them, ask for that procedure before you spend money.</p>
      <p>In daily life, many offices still ask for the NOC as proof that the village knows about your business. A good relation with your gram panchayat is also worth more than an argument about sections. So apply, but do not pay anybody extra because of fear.</p>

      <h2>How to fill in each part</h2>
      <Table
        caption="The lines that decide how quickly your application moves"
        head={["Line", "What to write"]}
        rows={[
          ["Type of business", "The simple name: flour mill, tailoring shop, milk collection. Avoid “general business”."],
          ["Property, house or gat number", "Copy it from the property tax receipt or the 7/12 extract. One wrong digit makes it a different property."],
          ["Location", "Name a place that everybody knows, such as the school or the temple."],
          ["Area used", "Only the part you will use for the business, and not the whole house."],
          ["Power load", "Add the horsepower on the plates of all your motors."],
          ["Water", "The gram panchayat tap, a borewell or a tanker."],
          ["Waste and waste water", "What is left at the end of the day, and where it goes."],
          ["Noise, smoke or smell", "Say what there will be, and what you will do about it."],
        ]}
      />
      <p>The last three lines are the ones neighbours care about. If you write “no problem”, nobody will believe you. If you write “the machine stands on rubber pads and runs from 8 to 8”, the members have an answer when a neighbour asks.</p>

      <h2>A sample application, explained</h2>
      <p>The paper on this page belongs to Sunita Jadhav, a made-up applicant. She wants to open a flour mill in a rented room of 240 square feet in Wadgaon.</p>
      <p>She does not own the room. So she chooses “It is on rent” and writes the owner’s name. The format adds a consent paragraph, and she takes the owner’s signature before she goes to the office.</p>
      <p>Her mill has one motor of 7.5 HP. She knows that sound will be the first question, because the room is beside a school. She writes the working hours and the rubber pads in the application itself. She also tells the headmaster about it a day earlier, over a cup of tea. When her application is read in the meeting, nobody hears the news for the first time.</p>
      <p>She prints two copies. One stays at the office. The other comes back with an inward number, a date and a stamp.</p>

      <h2>Papers to carry</h2>
      <p>We did not find one official list for the whole state. These are the papers that offices commonly ask for. Your gram panchayat may want fewer or more.</p>
      <ul>
        <li>A copy of your identity proof, such as Aadhaar</li>
        <li>The property tax receipt of the place, or the 7/12 extract</li>
        <li>The rent agreement and the owner’s consent, if the place is not yours</li>
        <li>A light bill of the place</li>
        <li>A simple sketch of the room, with the machine and the drain marked</li>
        <li>Licences that you already have</li>
      </ul>
      <p>Check the property tax first. If the receipt is old, or tax is still due, the office will probably talk about that before it talks about your business.</p>

      <h2>After you hand it in</h2>
      <ol>
        <li><strong>Get an acknowledgement.</strong> The last box on the paper is for the inward number, the date and the stamp. Do not leave the original without it.</li>
        <li><strong>Mark 30 office days on your calendar.</strong> That is the time given in the department’s circular when no other law fixes one.</li>
        <li><strong>Ask when the next meeting is.</strong> The circular says that the secretary signs the NOC with the gram panchayat’s approval, so your application may wait for a meeting.</li>
        <li><strong>If it is refused, ask for the reasons in writing.</strong> You may be able to solve the problem, for example with shorter hours or a covered drain.</li>
        <li><strong>If there is no answer, go to the Panchayat Samiti.</strong> According to a report on the 2020 circular, you can appeal to the Block Development Officer within 60 working days.</li>
      </ol>
      <p>Check the certificate before you leave the office. Your name, the property number and the type of business must match your other papers exactly.</p>

      <h2>Mistakes that send people back</h2>
      <ul>
        <li><strong>Hiding a machine.</strong> A power load that is smaller than the real one can cause trouble with the electricity office and with the neighbours.</li>
        <li><strong>No signature from the owner.</strong> A rent agreement alone may not say that a business is allowed in the room.</li>
        <li><strong>Buying machines first.</strong> If the village objects or the drain is too small, you will have a loan and no place to work.</li>
        <li><strong>Attaching a list that is not true.</strong> Remove a paper from the list if you are not giving it.</li>
        <li><strong>One paper for everything.</strong> The NOC does not replace the other licences your work needs.</li>
      </ul>

      <h2>What comes next</h2>
      <p>If you will make or sell food, use our <Link href="/tools/fssai-fee-calculator">FSSAI licence and fee finder</Link>. If you are planning a loan with a subsidy, compare the <Link href="/tools/cmegp-subsidy-calculator">CMEGP</Link> and <Link href="/tools/pmegp-subsidy-calculator">PMEGP</Link> calculators, because a bank will ask for proof of the place. If two of you are starting together, write a <Link href="/templates/partnership-deed">partnership deed</Link> before the first rent is paid.</p>
      <p><strong>Please note:</strong> this is a sample, and not a government form. Your gram panchayat can have its own format and may ask for other papers. For a factory, a business with chemicals, or land that is still agricultural, speak to a professional first.</p>
    </TemplatePage>
  );
}
