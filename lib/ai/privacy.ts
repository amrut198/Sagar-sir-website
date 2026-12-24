export type FindKind = "phone" | "aadhaar" | "pan" | "gstin" | "card" | "account" | "ifsc" | "upi" | "email" | "secret";
export type Find = { kind: FindKind; start: number; end: number; text: string };

export const kinds: Record<FindKind, { label: string; put: string }> = {
  phone: { label: "Phone number", put: "[phone number]" },
  aadhaar: { label: "Aadhaar number", put: "[Aadhaar number]" },
  pan: { label: "PAN", put: "[PAN]" },
  gstin: { label: "GST number", put: "[GST number]" },
  card: { label: "Card number", put: "[card number]" },
  account: { label: "Bank account number", put: "[account number]" },
  ifsc: { label: "IFSC code", put: "[IFSC code]" },
  upi: { label: "UPI ID", put: "[UPI ID]" },
  email: { label: "Email address", put: "[email address]" },
  secret: { label: "OTP, PIN or password", put: "[code removed]" },
};

const luhn = (digits: string) => [...digits].reverse().reduce((sum, d, i) => {
  const n = Number(d) * (i % 2 ? 2 : 1);
  return sum + (n > 9 ? n - 9 : n);
}, 0) % 10 === 0;

/* Earlier rules win when two match the same letters. A rule with a group marks only that group. */
const rules: { kind: FindKind; re: RegExp; ok?: (digits: string) => boolean }[] = [
  { kind: "secret", re: /(?<![\p{L}\p{M}])(?:otp|pin(?![\s-]*code)|password|passcode|cvv|ओटीपी|पासवर्ड|पिन)\s*(?:code|number|no\.?|is|नंबर|क्रमांक|हा|आहे)?\s*[:=-]?\s*((?=\S*\d)[^\s,;]{3,20})/giu },
  { kind: "email", re: /[\w.+-]+@[\w-]+(?:\.[a-z]{2,})+/giu },
  { kind: "upi", re: /(?<![\w.])[\w.-]{2,}@[a-z][a-z0-9]{1,}(?![\w.]*\.[a-z])/giu },
  { kind: "gstin", re: /(?<!\w)\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z](?!\w)/giu },
  { kind: "ifsc", re: /(?<!\w)[A-Z]{4}0[A-Z0-9]{6}(?!\w)/giu, ok: (t) => /\d/.test(t.slice(5)) || /^[A-Z]{4}0/.test(t) },
  { kind: "pan", re: /(?<!\w)[A-Z]{5}\d{4}[A-Z](?!\w)/giu },
  { kind: "account", re: /(?:a\/c|acc(?:ount)?|अकाउंट|खाते|खाता)\.?\s*(?:number|no\.?|नंबर|क्रमांक|क्र\.?)?\s*[:=-]?\s*(\d{9,18})(?!\d)/giu },
  { kind: "card", re: /(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/gu, ok: luhn },
  { kind: "phone", re: /(?<!\d)(?:\+?91[ -]?|0)?[6-9]\d{4}[ -]?\d{5}(?!\d)/gu },
  { kind: "phone", re: /(?<!\d)(?:\+?91[ -]?)?[6-9]\d{2}[ -]\d{3}[ -]\d{4}(?!\d)/gu },
  { kind: "aadhaar", re: /(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)/gu, ok: (d) => d.length === 12 },
];

const latinDigits = (text: string) => text.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));

/** Finds details that should not go into an AI tool. It cannot recognise names or addresses. */
export function findPrivate(raw: string): Find[] {
  const text = latinDigits(raw);
  const found: Find[] = [];
  for (const { kind, re, ok } of rules) {
    for (const m of text.matchAll(re)) {
      const part = m[1] ?? m[0];
      const start = m.index + m[0].lastIndexOf(part);
      const end = start + part.length;
      if (ok && !ok(kind === "ifsc" ? part.toUpperCase() : part.replace(/\D/g, ""))) continue;
      if (found.some((f) => start < f.end && end > f.start)) continue;
      found.push({ kind, start, end, text: raw.slice(start, end) });
    }
  }
  return found.sort((a, b) => a.start - b.start);
}

export function hidePrivate(raw: string, found = findPrivate(raw), t: (key: string) => string = (key) => key) {
  let out = "";
  let at = 0;
  for (const f of found) {
    out += raw.slice(at, f.start) + t(kinds[f.kind].put);
    at = f.end;
  }
  return out + raw.slice(at);
}
