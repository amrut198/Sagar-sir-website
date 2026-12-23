export function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    if (key) data[key] = value;
  }
  return { data, body: match[2] };
}

/* A post with a future date stays hidden until the first build on or after that day, India time. */
export const isPublished = (date: string) => Date.parse(`${date} UTC`) <= Date.now() + 5.5 * 3600_000;
