export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "note"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDoc = {
  slug: string;
  badge: string;
  title: string;
  seoTitle: string;
  description: string;
  lastUpdated: string;
  intro: string[];
  sections: LegalSection[];
  ctas: { label: string; href: string }[];
};

/* The translated text of a policy. Search titles and descriptions stay in English. */
export type LegalText = Omit<LegalDoc, "seoTitle" | "description">;
