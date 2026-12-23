import type { Block, Sheet } from "@/lib/templates/model";
import { paperCss } from "./paperCss";

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function saveWord(blocks: Block[], title: string, name: string, landscape?: boolean) {
  const [{ Packer }, { wordFile }] = await Promise.all([import("docx"), import("@/lib/templates/word")]);
  save(await Packer.toBlob(await wordFile(blocks, { title, landscape })), `${name}.docx`);
}

export async function saveExcel(sheets: Sheet[], name: string) {
  const [{ default: write }, { excelSheets }] = await Promise.all([import("write-excel-file/browser"), import("@/lib/templates/excel")]);
  save(await write(excelSheets(sheets) as never).toBlob(), `${name}.xlsx`);
}

/** Opens the print window with only the paper in it. "Save as PDF" is one of the printers there. */
export function printPaper(paper: HTMLElement, title: string, landscape?: boolean) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.append(frame);
  const doc = frame.contentDocument!;
  doc.title = title;
  const style = doc.createElement("style");
  style.textContent = paperCss + (landscape ? "@media print{@page{size:A4 landscape}}" : "@media print{@page{size:A4}}");
  doc.head.append(style);
  doc.body.append(doc.importNode(paper, true));
  const pageTitle = document.title;
  document.title = title;
  frame.contentWindow!.addEventListener("afterprint", () => frame.remove());
  frame.contentWindow!.focus();
  frame.contentWindow!.print();
  document.title = pageTitle;
}
