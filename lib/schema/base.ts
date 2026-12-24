import sizes from "@/lib/image-widths.json";
import { sizedPath, usualWidth } from "@/lib/image-sizes.mjs";
import { pageDates } from "@/lib/page-dates";
import { photoAlt } from "@/lib/photo-alt";
import { CONTACT_EMAIL, SHARE_IMAGE, SITE_NAME, SITE_URL, SOCIAL_PROFILES, absoluteUrl } from "@/lib/site-config";
import { pageImages } from "./page-images";

export type Node = Record<string, unknown>;
export const PERSON = { "@id": `${SITE_URL}/#person` };
export const ORG = { "@id": `${SITE_URL}/#organization` };
const SITE = { "@id": `${SITE_URL}/#website` };
const COMSENSE = { "@type": "Organization", name: "Comsense Technologies", foundingDate: "2014" };
const logo = { "@type": "ImageObject", "@id": `${SITE_URL}/#logo`, url: absoluteUrl("/logo-black.png"), contentUrl: absoluteUrl("/logo-black.png"), width: 793, height: 315, caption: "Sagar Babar logo" };

/** The public address of a photo in public/images. The build keeps only its resized copies. */
export const photoUrl = (name: string) => absoluteUrl(sizedPath(`/images/${name}.webp`, (sizes as Record<string, number>)[`${name}.webp`] ?? usualWidth));

export const datesOf = (path: string) => {
  const day = pageDates(path);
  if (!day) throw new Error(`Add ${path} to lib/page-dates.ts`);
  return { datePublished: day.published, dateModified: day.modified };
};
export const languageOf = (path: string) => (path.startsWith("/mr/") ? "mr-IN" : "en-IN");

/** The website, the organization and the person: the same three on every page. */
export const siteNodes: Node[] = [
  { "@type": "WebSite", ...SITE, name: SITE_NAME, alternateName: "सागर बाबर", url: SITE_URL, inLanguage: ["en-IN", "mr-IN"], publisher: ORG },
  {
    "@type": "Organization",
    ...ORG,
    name: SITE_NAME,
    url: SITE_URL,
    description: "Business courses, mentorship and free tools in simple Marathi for small business owners.",
    logo,
    image: { "@id": logo["@id"] },
    email: CONTACT_EMAIL,
    founder: PERSON,
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, url: absoluteUrl("/contact"), availableLanguage: ["Marathi", "English"] },
    sameAs: Object.values(SOCIAL_PROFILES),
  },
  {
    "@type": "Person",
    ...PERSON,
    name: SITE_NAME,
    alternateName: ["Sagar Babbar", "Babar Sir", "सागर बाबर"],
    url: absoluteUrl("/about"),
    image: photoUrl("sagar-blazer"),
    jobTitle: ["Business Coach", "President and Chief AI Officer"],
    description: "Marathi business coach helping first-generation founders and small-business owners in Maharashtra.",
    knowsLanguage: ["mr", "en"],
    knowsAbout: ["Starting a business", "Sales", "Marketing", "Business finance", "Team management", "AI for small business"],
    alumniOf: [{ "@type": "CollegeOrUniversity", name: "Pune University" }, { "@type": "CollegeOrUniversity", name: "Steinbeis" }],
    worksFor: COMSENSE,
    memberOf: { "@type": "Organization", name: "TiE Pune" },
    sameAs: Object.values(SOCIAL_PROFILES),
  },
];

/** The page itself, its main image and the other photos on it. */
export function pageNodes(path: string, name: string, description: string, type = "WebPage"): Node[] {
  const url = absoluteUrl(path);
  const [photo, ...others] = pageImages[path] ?? [];
  const image = { "@id": `${url}#primaryimage` };
  const link = photo ? photoUrl(photo) : SHARE_IMAGE.url;
  const more = others.map((name) => ({ "@type": "ImageObject", "@id": `${url}#image-${name.replaceAll("/", "-")}`, url: photoUrl(name), contentUrl: photoUrl(name), caption: photoAlt(`/images/${name}.webp`) }));
  return [
    {
      "@type": type === "WebPage" ? type : ["WebPage", type],
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: languageOf(path),
      isPartOf: SITE,
      publisher: ORG,
      primaryImageOfPage: image,
      image: more.length ? [image, ...more.map((m) => ({ "@id": m["@id"] }))] : image,
      ...datesOf(path),
      ...(type === "ProfilePage" ? { mainEntity: PERSON } : { author: PERSON }),
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    { "@type": "ImageObject", ...image, url: link, contentUrl: link, caption: photo ? photoAlt(`/images/${photo}.webp`) : SHARE_IMAGE.alt, ...(!photo && { width: SHARE_IMAGE.width, height: SHARE_IMAGE.height }) },
    ...more,
  ];
}
