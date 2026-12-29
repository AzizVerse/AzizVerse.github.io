// Self-check for the invoice reader: npm run check:invoice
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { analyse, day, money, validFrenchVat, validIban } from '../src/invoice/engine.ts';
import { readItems } from '../src/invoice/pdf-text.ts';
import { known, payments } from '../src/invoice/samples.ts';

for (const [text, want] of [['1 776,00 €', 1776], ['€1,776.00', 1776], ['1.776,50', 1776.5], ['12,5', 12.5], ['1 234 567,89', 1234567.89], ['TVA 20 % 296,00', 296], ['none', undefined]]) assert.equal(money(text), want, text);
for (const [text, want] of [['01/12/2026', '2026-12-01'], ['5 décembre 2026', '2026-12-05'], ['1er juillet 2026', '2026-07-01'], ['June 3, 2026', '2026-06-03'], ['2026-02-09', '2026-02-09'], ['45/12/2026', undefined]]) assert.equal(day(text), want, text);
assert(validIban('FR14 2004 1010 0505 0001 3M02 606') && !validIban('FR15 2004 1010 0505 0001 3M02 606'));
assert(validFrenchVat('FR40 303 265 045') && !validFrenchVat('FR41 303 265 045'));

const read = async id => {
  const doc = await getDocument({ data: new Uint8Array(await readFile(new URL(`../public/invoice-demo/${id}.pdf`, import.meta.url))), verbosity: 0 }).promise;
  const r = analyse(await readItems(doc), payments, known); await doc.loadingTask.destroy();
  return { r, value: n => r.fields[n]?.value, bad: r.checks.filter(c => c.state !== 'ok').map(c => `${c.id}:${c.state}`).join() };
};
const expected = {
  lumenor: [['Atelier Lumenor', 'F-2026-014', '2026-12-01', '2026-12-31', 1480, 296, 1776], '', 'exact'],
  kelvaro: [['Transports Kelvaro', 'TK-5520', '2026-11-24', '2026-12-24', 1000, 240, 1240], 'vat:bad', 'exact'],
  oribel: [['Papeterie Oribel', 'P-881', '2026-10-20', '2026-11-19', 265, 53, 318], 'duplicate:bad', 'exact'],
  vandrelle: [['Studio Vandrelle', 'INV-207', '2026-12-05', undefined, 2000, 400, 2400], 'missing:warn,vatId:skip', 'partial']
};
for (const [id, [values, bad, match]] of Object.entries(expected)) {
  const got = await read(id);
  assert.deepEqual(['supplier', 'number', 'date', 'due', 'net', 'vat', 'total'].map(got.value), values, id);
  assert.equal(got.bad, bad, id); assert.equal(got.r.match.kind, match, id); assert(got.value('iban'), id);
}
// Another layout: labels above their values, two VAT rates, a "Total" with no other word
const at = (text, x, y, h = 10) => ({ text, x, y, w: text.length * 5, h, page: 1 });
const other = analyse([at('Boulangerie Test', 40, 30, 18), at('Facture n°', 40, 80), at('Date', 200, 80), at('2026-118', 40, 95), at('3 mars 2026', 200, 95),
  at('Description', 40, 140), at('Total', 400, 140), at('Pain', 40, 160), at('100,00', 400, 160), at('Traiteur', 40, 180), at('200,00', 400, 180),
  at('Sous-total', 300, 230), at('300,00', 400, 230), at('TVA 5,5 %', 300, 250), at('5,50', 400, 250), at('TVA 10 %', 300, 270), at('20,00', 400, 270), at('Net à payer', 300, 290), at('325,50 €', 400, 290)], payments, known);
assert.deepEqual([other.fields.number?.value, other.fields.date?.value, other.fields.net?.value, other.fields.vat?.value, other.fields.total?.value], ['2026-118', '2026-03-03', 300, 25.5, 325.5]);
assert.deepEqual(other.checks.filter(c => c.state === 'bad'), []);
console.log('Invoice reader: all checks passed.');
