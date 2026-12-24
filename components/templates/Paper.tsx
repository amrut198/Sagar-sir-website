import type { ReactNode } from "react";
import type { Block, Lang } from "@/lib/templates/model";
import { paperCss } from "./paperCss";

const rich = (text: string): ReactNode => text.split(/(\*\*[^*]+\*\*)/).map((part, i) => (part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
const lines = (list: string[] = []) => list.map((l, i) => <div key={i}>{rich(l) || "\u00a0"}</div>);

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "title": return <><p className="title">{b.text}</p>{b.sub ? <p className="sub">{rich(b.sub)}</p> : <div className="gap" />}</>;
    case "head": return <p className="head">{b.text}</p>;
    case "p": return <p className={b.small ? "small" : undefined} style={{ textAlign: b.align }}>{rich(b.text)}</p>;
    case "pairs": return <table><colgroup><col style={{ width: "40%" }} /><col /></colgroup><tbody>{b.rows.map(([l, v], i) => <tr key={i}><th scope="row"><strong>{l}</strong></th><td>{rich(v)}</td></tr>)}</tbody></table>;
    case "sides": return <div className="sides"><div>{lines(b.left)}</div><div style={{ textAlign: b.rightAlign ? "right" : "left" }}>{lines(b.right)}</div></div>;
    case "table": {
      const total = b.widths?.reduce((a, w) => a + w, 0);
      return (
        <table>
          {b.widths && <colgroup>{b.widths.map((w, i) => <col key={i} style={{ width: `${(w / total!) * 100}%` }} />)}</colgroup>}
          {b.head && <thead><tr>{b.head.map((h, i) => <th key={i} scope="col" style={{ textAlign: b.align?.[i] }}>{h}</th>)}</tr></thead>}
          <tbody>{b.rows.map((r, i) => <tr key={i} className={b.strong?.includes(i) ? "strong" : undefined}>{r.map((c, j) => <td key={j} style={{ textAlign: b.align?.[j] }}>{rich(c) || "\u00a0"}</td>)}</tr>)}</tbody>
        </table>
      );
    }
    case "list": return b.ordered ? <ol>{b.items.map((x, i) => <li key={i}>{rich(x)}</li>)}</ol> : <ul>{b.items.map((x, i) => <li key={i}>{rich(x)}</li>)}</ul>;
    case "sign": return <div className="sign"><div>{lines(b.left)}</div><div>{lines(b.right)}</div></div>;
    case "gap": return <div className="gap" />;
    case "break": return <div className="break" />;
  }
}

/** The finished paper, drawn from the same blocks as the Word file. */
export default function Paper({ blocks, lang, className = "" }: { blocks: Block[]; lang: Lang; className?: string }) {
  return (
    <>
      <style href="template-paper" precedence="default">{paperCss}</style>
      <div className={`paper ${className}`} lang={lang}>{blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>
    </>
  );
}
