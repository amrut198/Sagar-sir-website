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
