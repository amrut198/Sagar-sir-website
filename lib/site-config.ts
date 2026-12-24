import { isStaging } from "./site-url.mjs";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sagarbabar.com").replace(/\/$/, "");
export const SITE_NAME = "Sagar Babar";
export const COURSE_PLATFORM_URL = "https://course.sagarbabar.com";
export const CONTACT_EMAIL = "contact@sagarbabar.com";

export const SOCIAL_PROFILES = {
  youtube: "https://www.youtube.com/@Sagarbabar_",
  instagram: "https://www.instagram.com/sagarbabar/",
  linkedin: "https://www.linkedin.com/in/sagarbabar/",
  facebook: "https://www.facebook.com/sagarbabar2040/",
  threads: "https://www.threads.com/@sagarbabar",
} as const;

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SHARE_IMAGE = { url: absoluteUrl("/og-sagar-babar.jpg"), width: 1200, height: 630, alt: "Sagar Babar with his team" };
/** Canonical and hreflang tags. A page with a Marathi version passes that path too. */
export const alternatesFor = (path: string, marathi?: string, en = path) => ({
  canonical: absoluteUrl(path),
  languages: { en: absoluteUrl(en), ...(marathi && { mr: absoluteUrl(marathi) }), "x-default": absoluteUrl(en) },
});

/** The home page, and any page without its own. */
export const HOME = { title: "Sagar Babar | Marathi Business Coach and Courses", description: "Learn to start and grow a business in simple Marathi with Sagar Babar. Courses from ₹499, six-month mentorship and a free WhatsApp community." };

/** Sagar's X (Twitter) username, such as "@name", for the twitter:site and twitter:creator tags. Empty means both tags are left out. */
export const X_HANDLE: string = "@sagarsbabar";

export const STAGING = isStaging(SITE_URL);
export const ROBOTS = STAGING ? { index: false, follow: false } : { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large" as const, "max-snippet": -1 };

/** Next replaces the whole openGraph object of the layout, so every page adds these itself. */
export const OPEN_GRAPH = { type: "website" as const, locale: "en_IN", siteName: SITE_NAME, images: [SHARE_IMAGE] };
