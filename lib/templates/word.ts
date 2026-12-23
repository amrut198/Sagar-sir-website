import type { Align, Block } from "./model";

/** Builds a .docx from the same blocks as the paper on screen. The library loads only when somebody downloads. */
export async function wordFile(blocks: Block[], { title, landscape }: { title: string; landscape?: boolean }) {
  const D = await import("docx");
  const font = { ascii: "Calibri", hAnsi: "Calibri", cs: "Nirmala UI", eastAsia: "Calibri" };
  const at = (a?: Align) => (a === "right" ? D.AlignmentType.RIGHT : a === "center" ? D.AlignmentType.CENTER : D.AlignmentType.LEFT);
  const runs = (text: string, o: { bold?: boolean; size?: number } = {}) =>
    text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
      const bold = o.bold || part.startsWith("**");
      const size = o.size ?? 21;
      return new D.TextRun({ text: part.replace(/^\*\*|\*\*$/g, ""), bold, boldComplexScript: bold, size, sizeComplexScript: size, font });
    });
  const para = (text: string, o: { bold?: boolean; size?: number; align?: Align; before?: number; after?: number; keepNext?: boolean } = {}) =>
    new D.Paragraph({ children: runs(text, o), alignment: at(o.align), keepNext: o.keepNext, spacing: { before: o.before ?? 0, after: o.after ?? 90, line: 256 } });

  // A plain empty paragraph is a full line high and can push a signature to the next page.
  const space = (height: number, newPage = false) => new D.Paragraph({ run: { size: 2 }, pageBreakBefore: newPage, spacing: { before: 0, after: height, line: 20, lineRule: D.LineRuleType.EXACT } });

  const page = landscape ? { width: 16838, height: 11906 } : { width: 11906, height: 16838 };
  const inner = page.width - 2 * 1000;
  const grey = { style: D.BorderStyle.SINGLE, size: 4, color: "9A9A9A" };
  const none = { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const all = (b: typeof grey | typeof none) => ({ top: b, bottom: b, left: b, right: b });

  const grid = (rows: { cells: string[]; bold?: boolean; fill?: string }[], widths: number[], align: Align[] = [], border = true) => {
    const total = widths.reduce((a, b) => a + b, 0);
    const twips = widths.map((w) => Math.round((w / total) * inner));
    return new D.Table({
      width: { size: inner, type: D.WidthType.DXA },
      columnWidths: twips,
      layout: D.TableLayoutType.FIXED,
      rows: rows.map((r, i) => new D.TableRow({
        cantSplit: true,
        tableHeader: i === 0 && !!r.fill,
        children: r.cells.map((c, j) => new D.TableCell({
          width: { size: twips[j], type: D.WidthType.DXA },
          borders: all(border ? grey : none),
          margins: border ? { top: 40, bottom: 40, left: 90, right: 90 } : { top: 20, bottom: 20, left: 0, right: 90 },
          shading: r.fill ? { type: D.ShadingType.CLEAR, color: "auto", fill: r.fill } : undefined,
          children: c.split("\n").map((line) => para(line, { bold: r.bold, align: align[j], after: 0 })),
        })),
      })),
    });
  };

  const children: InstanceType<typeof D.Paragraph | typeof D.Table>[] = [];
  let lists = 0;
  for (const b of blocks) {
    switch (b.t) {
      case "title":
        children.push(para(b.text, { bold: true, size: 32, align: "center", after: b.sub ? 40 : 240 }));
        if (b.sub) children.push(para(b.sub, { align: "center", after: 240 }));
        break;
      case "head": children.push(para(b.text, { bold: true, size: 24, before: 240, after: 100, keepNext: true })); break;
      case "p": children.push(para(b.text, { align: b.align, size: b.small ? 18 : 21 })); break;
      case "pairs": children.push(grid(b.rows.map(([l, v]) => ({ cells: [`**${l.replace(/\*\*/g, "")}**`, v] })), [2, 3]), space(180)); break;
      case "sides": children.push(grid([{ cells: [b.left.join("\n"), b.right.join("\n")] }], [1, 1], ["left", b.rightAlign ? "right" : "left"], false), space(180)); break;
      case "table":
        children.push(grid([...(b.head ? [{ cells: b.head, bold: true, fill: "EDEDED" }] : []), ...b.rows.map((cells, i) => ({ cells, bold: b.strong?.includes(i) }))], b.widths ?? Array((b.head ?? b.rows[0]).length).fill(1), b.align), space(180));
        break;
      case "list":
        if (b.ordered) lists++;
        b.items.forEach((item) => children.push(new D.Paragraph({ children: runs(item), spacing: { after: 50, line: 256 }, ...(b.ordered ? { numbering: { reference: "numbers", level: 0, instance: lists } } : { bullet: { level: 0 } }) })));
        break;
      case "sign": children.push(space(560), grid([{ cells: [(b.left ?? []).join("\n"), (b.right ?? []).join("\n")] }], [1, 1], ["left", "right"], false), space(120)); break;
      case "gap": children.push(space(200)); break;
      case "break": children.push(space(0, true)); break;
    }
  }

  return new D.Document({
    title,
    creator: "",
    styles: { default: { document: { run: { font, size: 21 } } } },
    numbering: { config: [{ reference: "numbers", levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: "%1.", alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 460 } } } }] }] },
    sections: [{ properties: { page: { size: { width: Math.min(page.width, page.height), height: Math.max(page.width, page.height), orientation: landscape ? D.PageOrientation.LANDSCAPE : D.PageOrientation.PORTRAIT }, margin: { top: 850, bottom: 800, left: 1000, right: 1000 } } }, children }],
  });
}
