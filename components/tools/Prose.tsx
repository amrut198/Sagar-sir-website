import type { ReactNode } from "react";

/** Running text under a calculator: headings, paragraphs, lists, tables and links, without a class on each. */
export default function Prose({ children }: { children: ReactNode }) {
  return <div className="tool-prose">{children}</div>;
}

/** A table that scrolls sideways on a phone. */
export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="tool-table" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}
