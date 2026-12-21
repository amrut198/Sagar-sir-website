import { SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/site-config";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: ["Sagar Babbar", "Babar Sir", "सागर बाबर"],
      url: SITE_URL,
      jobTitle: "Business Coach",
      description: "Marathi business coach helping first-generation founders and small-business owners in Maharashtra.",
      knowsLanguage: ["mr", "en"],
      worksFor: { "@type": "Organization", name: "Comsense Technologies" },
      memberOf: { "@type": "Organization", name: "TiE Pune" },
      sameAs: Object.values(SOCIAL_PROFILES),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: ["en-IN", "mr-IN"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function HomeJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
