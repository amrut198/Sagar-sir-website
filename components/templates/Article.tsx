import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import "@/components/tools/tools.css";
import "./template.css";

type Part = { heading: ReactElement<{ children: ReactNode; "data-kind"?: "example" | "mistakes" }> | null; body: ReactNode[] };

const plain = (node: ReactNode): string => Children.toArray(node).map((c) => (typeof c === "string" || typeof c === "number" ? String(c) : isValidElement<{ children?: ReactNode }>(c) ? plain(c.props.children) : "")).join("");
const flat = (node: ReactNode): ReactNode[] => Children.toArray(node).flatMap((c) => (isValidElement<{ children?: ReactNode }>(c) && c.type === Fragment ? flat(c.props.children) : [c]));

function kindOf(title: string) {
  if (/example|sample (shop|firm)|sample application|worked out|wednesday|garage|nine short|line by line/i.test(title)) return "tp-example";
  if (/mistake|go wrong/i.test(title)) return "tp-mistakes";
  return "";
}

/** Splits the text at its h2 headings, so that each part can have its own layout. */
export default function Article({ children }: { children: ReactNode }) {
  const parts: Part[] = [];
  for (const c of flat(children)) {
    if (isValidElement<{ children: ReactNode; "data-kind"?: "example" | "mistakes" }>(c) && c.type === "h2") parts.push({ heading: c, body: [] });
    else if (parts.length) parts[parts.length - 1].body.push(c);
    else parts.push({ heading: null, body: [c] });
  }
  return (
    <div className="tool-prose">
      {parts.map((p, i) => <section key={i} className={`tp-row ${!p.heading ? "" : p.heading.props["data-kind"] ? `tp-${p.heading.props["data-kind"]}` : kindOf(plain(p.heading.props.children))}`}>{p.heading}<div>{p.body}</div></section>)}
    </div>
  );
}
