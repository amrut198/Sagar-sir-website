/* When each page was first written and last changed. Pages that are not listed use the default.
   When you change what a page says, put its new date in `modified`. Do not change dates for design or code work: Google stops trusting them. */
const FIRST = "2026-12-23";
const LAST = "2026-12-23";

const published: Record<string, string[]> = {
  "2026-12-19": ["/"],
  "2026-12-21": ["/courses", "/courses/business-1.0", "/courses/sales-marketing", "/contact", "/privacy-policy", "/terms-conditions", "/refund-policy", "/disclaimer", "/ai-policy"],
  "2026-12-22": ["/courses/business-canvas", "/courses/linkedin-growth", "/courses/ultimate-business-bundle", "/courses/which-course", "/courses/worksheet-books", "/mentorship", "/programs", "/growth", "/business-coach", "/business-coach/pune", "/business-coach-for-women", "/case-studies", "/gallery"],
};
const modified: Record<string, string[]> = {
  "2026-12-21": ["/privacy-policy", "/terms-conditions", "/refund-policy", "/disclaimer", "/ai-policy"],
};

const find = (list: Record<string, string[]>, path: string) => Object.keys(list).find((day) => list[day].includes(path));

export const pageDates = (path: string) => ({ published: find(published, path) ?? FIRST, modified: find(modified, path) ?? LAST });
