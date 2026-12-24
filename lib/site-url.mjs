/** The address in canonicals, the sitemap, share links and schema: NEXT_PUBLIC_SITE_URL, else the domain Railway gives the build, else the main domain. */
export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || (process.env.RAILWAY_PUBLIC_DOMAIN && `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`) || "https://sagarbabar.com").replace(/\/$/, "");

/** Every address except the real domain is staging: its pages and files ask search engines not to index them. */
export const isStaging = (url) => url !== "https://sagarbabar.com";
