// Opens CSV and Excel (.xlsx) files with what the browser already has. Nothing is uploaded.
import type { Cell } from './engine.ts';
export type Failure = 'size' | 'type' | 'old' | 'broken' | 'columns' | 'rows';
export const MAX_ROWS = 2000;

export function parseCsv(text: string): Cell[][] {
  const top = text.split(/\r?\n/).slice(0, 30).join('\n'), count = (c: string) => top.split(c).length;
  const sep = [';', '\t', ','].reduce((a, b) => count(b) > count(a) ? b : a);
  const rows: string[][] = [[]]; let cell = '', quoted = false;
  const end = () => { rows.at(-1)!.push(cell); cell = ''; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"' && !cell.trim()) { quoted = true; cell = ''; }
    else if (c === sep) end();
    else if (c === '\n') { end(); rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  end();
  return rows;
}
export function decode(data: Uint8Array) {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(data); } catch { return new TextDecoder('windows-1252').decode(data); }
}

/** An .xlsx file is a zip of XML files. Returns the rows of each sheet, in file order. */
export async function parseXlsx(data: Uint8Array): Promise<Cell[][][]> {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength), files = new Map<string, () => Promise<Document>>();
  let tail = data.length - 22; while (tail >= 0 && view.getUint32(tail, true) !== 0x06054b50) tail--;
  if (tail < 0) throw new Error('not a zip');
  let at = view.getUint32(tail + 16, true);
  for (let n = view.getUint16(tail + 10, true); n > 0; n--) {
    const method = view.getUint16(at + 10, true), size = view.getUint32(at + 20, true), full = view.getUint32(at + 24, true), name = view.getUint16(at + 28, true), local = view.getUint32(at + 42, true);
    const path = new TextDecoder().decode(data.subarray(at + 46, at + 46 + name));
    files.set(path, async () => {
      if (full > 60e6) throw new Error('too large');
      const from = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true), raw = data.slice(from, from + size);
      const text = await new Response(method ? new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')) : raw).text();
      return new DOMParser().parseFromString(text, 'application/xml');
    });
    at += 46 + name + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  const all = (node: Document | Element, tag: string) => [...node.getElementsByTagNameNS('*', tag)];
  // Phonetic hints (rPh) are not part of the text
  const textOf = (node: Element) => all(node, 't').filter(t => t.parentElement?.localName !== 'rPh').map(t => t.textContent).join('');
  const strings = files.has('xl/sharedStrings.xml') ? all(await files.get('xl/sharedStrings.xml')!(), 'si').map(textOf) : [];
  const sheets = [...files.keys()].filter(f => /^xl\/worksheets\/[^/]+\.xml$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  if (!sheets.length) throw new Error('no sheet');
  return Promise.all(sheets.map(async f => all(await files.get(f)!(), 'row').map(row => {
    const cells: Cell[] = [];
    for (const c of all(row, 'c')) {
      const col = [...(c.getAttribute('r') ?? '').replace(/\d/g, '')].reduce((n, l) => n * 26 + l.charCodeAt(0) - 64, 0) - 1, type = c.getAttribute('t'), v = all(c, 'v')[0]?.textContent ?? '';
      cells[col < 0 ? cells.length : col] = type === 's' ? strings[+v] ?? '' : type === 'inlineStr' ? textOf(c) : type === 'str' || type === 'e' || !v ? v : Number(v);
    }
    return Array.from(cells, c => c ?? '');
  })));
}

/** Reads a file and hands each sheet to `read` until one has the right columns. */
export async function open<T>(file: File, read: (rows: Cell[][]) => T | undefined): Promise<{ table: T; rows: Cell[][] } | Failure> {
  if (file.size > 5 * 1024 * 1024) return 'size';
  try {
    const data = new Uint8Array(await file.arrayBuffer()), sign = [...data.subarray(0, 4)].map(b => b.toString(16).padStart(2, '0')).join('');
    if (sign === 'd0cf11e0') return 'old';
    const sheets = sign === '504b0304' ? await parseXlsx(data) : data.subarray(0, 2000).includes(0) || sign === '25504446' ? undefined : [parseCsv(decode(data))];
    if (!sheets) return 'type';
    for (const rows of sheets) { const table = read(rows); if (table) return rows.length > MAX_ROWS + 40 ? 'rows' : { table, rows }; }
    return 'columns';
  } catch { return 'broken'; }
}
