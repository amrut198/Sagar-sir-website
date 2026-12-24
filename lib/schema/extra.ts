import { divisions } from "@/components/dic/data";
import { albums } from "@/components/gallery/data";
import { slug as termSlug, terms } from "@/components/glossary/data";
import { ideas } from "@/components/ideas/data";
import { books } from "@/components/course-page/worksheet-books";
import { episodes } from "@/components/podcast/data";
import { groups } from "@/components/sectors/data";
import { schemes } from "@/components/schemes/data";
import { templates } from "@/components/templates/registry";
import { photoAlt } from "@/lib/photo-alt";
import { absoluteUrl } from "@/lib/site-config";
import { ORG, PERSON, type Node, datesOf, languageOf, photoUrl } from "./base";
import { pageVideos } from "./page-videos";
import { youtube } from "./youtube";

const list = (url: string, name: string, items: Node[]): Node => ({ "@type": "ItemList", "@id": `${url}#list`, name, numberOfItems: items.length, itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })) });
const long = (sec: number) => `PT${sec >= 3600 ? `${Math.floor(sec / 3600)}H` : ""}${Math.floor((sec % 3600) / 60)}M${sec % 60}S`;

const titleOf = (id: string) => {
  const e = episodes.find((x) => x.id === id);
  if (e) return { name: e.title, about: `${e.name} talks to Sagar Babar on the Marathi podcast Conversations That Matter: ${e.title}.` };
  const t = photoAlt(`/images/videos/${id}.webp`).replace(/^Video cover: /, "");
  const { channel } = youtube[id];
  return { name: t, about: channel ? `${t}. Published on the YouTube channel ${channel}.` : `${/[.?!]$/.test(t) ? t : `${t}.`} A video in Marathi by Sagar Babar for small business owners.` };
};

function video(id: string, page: string): Node {
  const y = youtube[id];
  const t = titleOf(id);
  return {
    "@type": "VideoObject",
    "@id": `${page}#video-${id}`,
    name: t.name,
    description: t.about,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: y.up,
    duration: long(y.sec),
    embedUrl: `https://www.youtube.com/embed/${id}`,
    url: `https://www.youtube.com/watch?v=${id}`,
    ...(!y.channel && { inLanguage: "mr" }),
    publisher: y.channel ? { "@type": "Organization", name: y.channel } : ORG,
  };
}

const guides = /^\/(topics|stages)\/|^\/(start-here|schemes|licences|business-ideas|problems|sectors|glossary)$/;

const services: Record<string, { type: string; name?: string; area: string }> = {
  "/mentorship": { type: "Business mentorship", area: "Maharashtra" },
  "/business-coach": { type: "Business coaching", area: "Maharashtra" },
  "/business-coach/pune": { type: "Business coaching", area: "Pune" },
  "/business-coach-for-msme": { type: "Business coaching for MSMEs", area: "Maharashtra" },
  "/business-coach-for-women": { type: "Business coaching for women", area: "Maharashtra" },
  "/business-coach-for-startups": { type: "Startup mentoring", area: "Maharashtra" },
  "/programs": { type: "Business coaching programs", area: "Maharashtra" },
  "/speaking": { type: "Business speaking", area: "India" },
};
const place = (name: string) => ({ "@type": name === "Pune" ? "City" : name === "India" ? "Country" : "State", name });
const mime = { Word: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", Excel: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", PDF: "application/pdf" };

/** The schema that only some pages have, taken from the same data the page shows. */
export function extraNodes(path: string, name: string, description: string): Node[] {
  const url = absoluteUrl(path);
  const image = { "@id": `${url}#primaryimage` };
  const out: Node[] = [];

  if (guides.test(path)) out.push({ "@type": "Article", "@id": `${url}#article`, headline: name, description, image, inLanguage: languageOf(path), author: { ...PERSON, "@type": "Person", name: "Sagar Babar", url: absoluteUrl("/about") }, publisher: ORG, mainEntityOfPage: { "@id": `${url}#webpage` }, ...datesOf(path) });
  const service = services[path];
  if (service) out.push({ "@type": "Service", "@id": `${url}#service`, name, serviceType: service.type, description, url, image, provider: PERSON, brand: ORG, areaServed: place(service.area), availableChannel: { "@type": "ServiceChannel", serviceUrl: url, availableLanguage: ["Marathi", "English"] } });

  const paper = templates.find((t) => path === `/templates/${t.slug}`);
  if (paper) out.push({ "@type": "DigitalDocument", "@id": `${url}#document`, name, description, url, image, isAccessibleForFree: true, inLanguage: paper.marathi ? ["en-IN", "mr-IN"] : "en-IN", encodingFormat: paper.formats.map((f) => mime[f]), publisher: ORG, offers: { "@type": "Offer", price: 0, priceCurrency: "INR" } });

  // Book, not Product: Google needs a photo of each product, and the site has none yet.
  if (path === "/courses/worksheet-books") for (const b of books) out.push({ "@type": "Book", "@id": `${url}#book-${b.id}`, name: `${b.title} printed worksheet book`, description: `${b.text} For people who have bought the matching course.`, bookFormat: "https://schema.org/Paperback", genre: "Business workbook", author: PERSON, publisher: ORG, url, offers: { "@type": "Offer", price: Number(b.price.replace(/\D/g, "")), priceCurrency: "INR", url: b.url, seller: ORG } });
  if (path === "/glossary") out.push({ "@type": "DefinedTermSet", "@id": `${url}#terms`, name, description, url, inLanguage: "en-IN", hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.k, description: t.short, url: `${url}#${termSlug(t.k)}` })) });
  if (path === "/schemes") out.push(list(url, "Business loan schemes in Maharashtra", schemes.map((s) => ({ item: { "@type": "GovernmentService", name: s.name, description: `${s.forWhom}. ${s.amount}.`, url: `https://${s.portal}`, serviceType: "Business loan scheme", areaServed: { "@type": "State", name: "Maharashtra" } } }))));
  if (path === "/business-ideas") out.push(list(url, "Business ideas", ideas.map((x) => ({ name: x.k, description: x.v }))));
  if (path === "/sectors") out.push(list(url, "Trades covered in this guide", groups.flatMap((g) => g.trades.map((t) => ({ name: t.k, description: t.v })))));
  if (path === "/schemes/dic") out.push(...divisions.flatMap((d) => d.offices.map((o) => ({ "@type": "GovernmentOffice", name: `District Industries Centre, ${o.name}`, telephone: o.phones, email: o.email, areaServed: `${o.name}, Maharashtra`, address: { "@type": "PostalAddress", ...(o.address && { streetAddress: o.address }), ...(/\b\d{6}\b/.test(o.address ?? "") && { postalCode: o.address!.match(/\b\d{6}\b/)![0] }), addressLocality: o.name, addressRegion: "Maharashtra", addressCountry: "IN" } }))));
  if (path === "/gallery") out.push({ "@type": "ImageGallery", "@id": `${url}#gallery`, name, url, image: Object.values(albums).flat().map((p) => ({ "@type": "ImageObject", contentUrl: photoUrl(p.src.replace(/^\/images\/|\.webp$/g, "")), name: p.title, caption: photoAlt(p.src) })) });

  if (path === "/podcast") {
    const series = { "@id": `${url}#series` };
    out.push({ "@type": "PodcastSeries", ...series, name: "Conversations That Matter with Sagar Babar", description, url, inLanguage: "mr", image, author: PERSON, publisher: ORG, sameAs: ["https://www.youtube.com/playlist?list=PLLTgUL2MJpm9dPcacFJIR0eF2ooLR082Q", "https://www.jiosaavn.com/shows/conversations-that-matter-with-sagar-babar/1/dU2Ux3mknKE_"] });
    out.push(...episodes.map((e) => ({ "@type": "PodcastEpisode", name: `${e.name}: ${e.title}`, url: `${url}#ep-${e.id}`, datePublished: youtube[e.id].up, duration: long(youtube[e.id].sec), inLanguage: "mr", partOfSeries: series, actor: { "@type": "Person", name: e.name }, associatedMedia: { "@id": `${url}#video-${e.id}` } })));
    out.push(...episodes.map((e) => video(e.id, url)));
  }
  out.push(...(pageVideos[path] ?? []).map((id) => video(id, url)));
  return out;
}
