/* Content: content/pages/schemes-dic.md. The 36 district pages it links to are not built, so the office details are here.
   PHONE AND EMAIL: "Telephone list of General Managers, DICs, as on 18-05-2026" (maha-cmegp.gov.in) and the MAITRI list updated 17 June 2026; both agree.
   Both lists print Beed and Jalna with each other's phone code. Beed is 02442 and Jalna is 02482 (Directorate of Industries page), so the two rows are swapped back here.
   ADDRESS: Directorate of Industries contact page, last updated 11 February 2016, and thane.nic.in for Thane. The page tells visitors to call first. PIN codes that looked wrong in the source are left out.
   Not confirmed, so left empty: the street address in Palghar and Mumbai. Officers' names and personal mobile numbers are left out on purpose. RECHECK every few months. */
import type { Faq } from "@/components/course-page/types";

export const PHONES_AS_ON = "18 May 2026";
export const HELPLINE = "022-22023912";

export type Office = { name: string; old?: string; phones: string[]; email: string; address?: string; note?: string };
export type Division = { name: string; offices: Office[] };

const mail = (x: string) => `didic.${x}@maharashtra.gov.in`;
const mumbai = { phones: ["022-25206199", "022-25208182"], email: "didicmumbai@maharashtra.gov.in", note: "One office serves both Mumbai City and Mumbai Suburban." };

export const divisions: Division[] = [
  { name: "Konkan", offices: [
    { name: "Mumbai City", ...mumbai },
    { name: "Mumbai Suburban", ...mumbai },
    { name: "Thane", phones: ["022-25822013", "022-25833565"], email: mail("thane"), address: "MIDC Office Complex, 1st floor, opposite Mulund check post, Thane West 400604" },
    { name: "Palghar", phones: ["02525-252060"], email: mail("palghar") },
    { name: "Raigad", phones: ["02141-222099"], email: mail("raigad"), address: "Near Raigad Bazar, Alibag 402201" },
    { name: "Ratnagiri", phones: ["02352-222254", "02352-224829"], email: mail("ratnagiri"), address: "Jail Road, near the BDO officers’ quarters, Ratnagiri 415612" },
    { name: "Sindhudurg", phones: ["02362-228705", "02362-228662"], email: mail("sindhudurg"), address: "C Block, 2nd floor, Main Administrative Building, Oros, Kudal taluka 416520" },
  ] },
  { name: "Pune", offices: [
    { name: "Pune", phones: ["020-25537541", "020-25539587"], email: mail("pune"), address: "Agriculture College Compound, Shivajinagar, Pune 411005" },
    { name: "Satara", phones: ["02162-244655", "02162-248500"], email: mail("satara"), address: "Plot A-13, MIDC, Satara" },
    { name: "Sangli", phones: ["0233-2672526", "0233-2670762"], email: mail("sangli"), address: "Udyog Bhavan, City Survey 300/2, Vishrambag, Sangli" },
    { name: "Kolhapur", phones: ["0231-2655438", "0231-2667805"], email: mail("kolhapur"), address: "Udyog Bhavan, 1st floor, 254/B Assembly Road, Kolhapur" },
    { name: "Solapur", phones: ["0217-2605232", "0217-2605052"], email: mail("solapur"), address: "Hotgi Road, near Hotel Kinara, Solapur 413003" },
  ] },
  { name: "Nashik", offices: [
    { name: "Nashik", phones: ["0253-2350735"], email: mail("nashik"), address: "Near the Industrial Training Centre, MIDC, Satpur, Nashik 422007" },
    { name: "Ahilyanagar", old: "Ahmednagar", phones: ["0241-2355342", "0241-2326615"], email: mail("ahmednagar"), address: "Near Ahmednagar College, opposite the MSEB office, Ahilyanagar" },
    { name: "Dhule", phones: ["02562-245009", "02562-245008"], email: mail("dhule"), address: "Jamnagiri Road, opposite Tushar Hospital, Dhule 424001" },
    { name: "Nandurbar", phones: ["02564-210048", "02564-210055"], email: mail("nandurbar"), address: "Room 28, Administrative Building, Tokar Talav Road, Nandurbar 425412" },
    { name: "Jalgaon", phones: ["0257-2255260", "0257-2252832"], email: mail("jalgaon"), address: "Near Government Technical College, National Highway, Jalgaon 425001" },
  ] },
  { name: "Chhatrapati Sambhajinagar", offices: [
    { name: "Chhatrapati Sambhajinagar", old: "Aurangabad", phones: ["0240-2330691", "0240-2331136"], email: "didicaurangabad@maharashtra.gov.in", address: "Opposite MTDC, Station Road 431001" },
    { name: "Jalna", phones: ["02482-220985", "02482-220207"], email: "didicjalna@maharashtra.gov.in", address: "Plot P-7, MIDC, Jalna 431203" },
    { name: "Beed", phones: ["02442-222285", "02442-225183"], email: "didicbeed@maharashtra.gov.in", address: "Bashirganj, Beed 431122" },
    { name: "Parbhani", phones: ["02452-223447", "02452-226163"], email: "didicparbhani@maharashtra.gov.in", address: "Near Koregaon octroi post, Parbhani" },
    { name: "Hingoli", phones: ["02456-222218"], email: "didichingoli@maharashtra.gov.in", address: "2nd floor, Central Administrative Building, Collector Office, Hingoli" },
    { name: "Nanded", phones: ["02462-250056", "02462-255696"], email: "didicnanded@maharashtra.gov.in", address: "Udyog Bhavan, Co-operative Industrial Estate, Shivajinagar, Nanded 431602" },
    { name: "Latur", phones: ["02382-220853", "02382-222654"], email: "didiclatur@maharashtra.gov.in", address: "Plot P-5, MIDC, Latur" },
    { name: "Dharashiv", old: "Osmanabad", phones: ["02472-222226", "02472-224872"], email: "didicosmanabad@maharashtra.gov.in", address: "Opposite the Administrative Building, near the District Jail, Dharashiv" },
  ] },
  { name: "Amravati", offices: [
    { name: "Amravati", phones: ["0721-2662644"], email: mail("amravati"), address: "Behind the Collector Office, Camp, Amravati 444602" },
    { name: "Akola", phones: ["0724-2430880"], email: mail("akola"), address: "Old Cotton Market, Akola 444001" },
    { name: "Washim", phones: ["07252-235708"], email: mail("washim"), address: "Near the Collector Office, Washim" },
    { name: "Buldhana", phones: ["07262-242367", "07262-244564"], email: mail("buldhana"), address: "Jatkar Bhavan, Tilakwadi, Bus Stand Road, Buldhana 443001" },
    { name: "Yavatmal", phones: ["07232-244022"], email: mail("yavatmal"), address: "Udyog Bhavan, 3rd floor, Darwha Road, Yavatmal 445001" },
  ] },
  { name: "Nagpur", offices: [
    { name: "Nagpur", phones: ["0712-2564842", "0712-2565974"], email: mail("nagpur"), address: "Udyog Bhavan, 2nd floor, Civil Lines, Nagpur 440001" },
    { name: "Wardha", phones: ["07152-243463"], email: mail("wardha"), address: "Near the Collector Office, Sevagram Road, Wardha" },
    { name: "Bhandara", phones: ["07184-252347"], email: mail("bhandara"), address: "Administrative Building, National Highway, near the RTO, Bhandara 441904" },
    { name: "Gondia", phones: ["07182-251443"], email: mail("gondia"), address: "Maldhakka Road, near the railway station, Gondia 441614" },
    { name: "Chandrapur", phones: ["07172-252208"], email: mail("chandrapur"), address: "Near the ST stand, Chandrapur 442401" },
    { name: "Gadchiroli", phones: ["07132-222717"], email: mail("gadchiroli"), address: "Collector Office Compound, Gadchiroli" },
  ] },
];

export const offices = divisions.flatMap((d) => d.offices);
export const tel = (p: string) => `tel:+91${p.replace(/\D/g, "").replace(/^0/, "")}`;
export const mapLink = (o: Office) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`District Industries Centre ${o.name} Maharashtra`)}`;

export const diFaqs: Faq[] = [
  { q: "Do I have to visit the DIC in person?", a: "You fill the CMEGP form online, on maha-cmegp.gov.in. A visit or a call still helps, because the office can tell you what is usually missing in files from your district." },
  { q: "Can I apply through a district where I do not live?", a: "The application usually belongs to the district where the unit will run. If your home and your unit are in two districts, call the office of the second one and ask before you fill the form." },
  { q: "Does the DIC help with PMEGP too?", a: "PMEGP is run by KVIC together with other agencies, and in many places the DIC is one of them. Ask about both schemes on the same visit.", link: { label: "Compare the schemes", href: "/schemes" } },
  { q: "How long does the whole process take?", a: "It depends on the district, the time of year and how complete your file is. We found no official number of days. People with a clear report and all papers usually move faster." },
  { q: "Can somebody else go to the office for me?", a: "A family member can usually ask questions and follow up. You may have to be there yourself for the interview, the verification and the bank meeting." },
  { q: "Can a self-help group or a few friends apply together?", a: "Ask the office if your structure is allowed under the scheme. Before you go, write down who puts in how much, who runs the unit each day, how income is shared, and what happens when somebody leaves." },
  { q: "The number is not working. What should I do?", a: `Try the second number, then the email. The CMEGP technical help line is ${HELPLINE}. If a number on this page is wrong, write to contact@sagarbabar.com and we will correct it.` },
  { q: "Is this page run by the government?", a: "No. It is an independent guide by the Sagar Babar team. We copied the office numbers from government lists, and we do not process applications." },
];

export const sources = [
  { label: "List of General Managers of all DICs, May 2026 (PDF)", href: "https://maha-cmegp.gov.in/resources/application-doc/CMEGP_ContactList_New.pdf" },
  { label: "MAITRI: General Managers of DICs, June 2026", href: "https://maitri.maharashtra.gov.in/contact-us/general-manager-dics/" },
  { label: "Directorate of Industries: office addresses, 2016", href: "http://di.maharashtra.gov.in/_layouts/15/doistaticsite/English/contact.html" },
];
