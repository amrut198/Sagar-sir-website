import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { templateErrors } from "../../lib/templates/check";
import { excelSheets } from "../../lib/templates/excel";
import { dataOf, emptyValues, sampleValues, type Block, type Template } from "../../lib/templates/model";
import { wordFile } from "../../lib/templates/word";

export const textOf = (blocks: Block[]) => JSON.stringify(blocks);

/** Checks every language, filled and blank, and writes real files to the folder in TEMPLATE_OUT when it is set. */
export async function checkTemplate(t: Template) {
  for (const lang of t.langs) {
    const values = sampleValues(t, lang);
    assert.deepEqual(templateErrors(t, values), {}, `${t.slug} ${lang}: the sample has errors`);
    assert.deepEqual(templateErrors(t, emptyValues(t)), {}, `${t.slug}: an empty form must be valid`);
    for (const blank of [false, true]) {
      const d = dataOf(t, values, lang, blank);
      const blocks = t.build(d, lang);
      const text = textOf(blocks);
      assert.doesNotMatch(text, /NaN|undefined|Infinity|\[object/, `${t.slug} ${lang} blank=${blank}`);
      assert.doesNotMatch(text, /—/, `${t.slug}: em dash`);
      if (lang === "en") assert.doesNotMatch(text, /[\u0900-\u097f]/, `${t.slug}: Marathi in the English paper`);
      for (const b of blocks) if (b.t === "table") for (const r of b.rows) assert.equal(r.length, (b.head ?? b.rows[0]).length, `${t.slug}: uneven table row ${r}`);
      if (blank) for (const f of t.fields) if (f.kind !== "select" && f.sample.length > 6) assert.ok(!text.includes(f.sample), `${t.slug}: the blank paper shows the sample "${f.sample}"`);
      const { Packer } = await import("docx");
      const word = await Packer.toBuffer(await wordFile(blocks, { title: t.slug, landscape: t.landscape }));
      assert.ok(word.length > 2000);
      const out = process.env.TEMPLATE_OUT;
      const name = `${out}/${t.slug}-${lang}${blank ? "-blank" : ""}`;
      if (out) { mkdirSync(out, { recursive: true }); writeFileSync(`${name}.docx`, word); }
      if (t.excel) {
        const sheets = t.excel(d, lang);
        assert.doesNotMatch(JSON.stringify(sheets), /NaN|undefined|Infinity|null,"v":null/, `${t.slug} excel`);
        // Wider sheets print on two pages.
        for (const s of sheets) assert.ok(s.widths.reduce((a, b) => a + b, 0) <= (s.landscape ? 126 : 86), `${t.slug} ${s.name}: the sheet is too wide for one page`);
        const { default: write } = await import("write-excel-file/node");
        const book = await write(excelSheets(sheets) as never).toBuffer();
        assert.ok(book.length > 1500);
        if (out) writeFileSync(`${name}.xlsx`, book);
      }
    }
  }
}
