// Reads an invoice from the text of a PDF with fixed rules: no server, no AI. Positions are in PDF points from the top left.
export type Item = { text: string; x: number; y: number; w: number; h: number; page: number };
export type Box = Omit<Item, 'text'>;
export type Payment = { id: string; date: string; label: string; amount: number };
export type FieldName = 'supplier' | 'number' | 'date' | 'due' | 'vatId' | 'net' | 'vat' | 'total' | 'iban';
export type Field = { value: string | number; box: Box };
export type Check = { id: 'lines' | 'vat' | 'total' | 'missing' | 'vatId' | 'iban' | 'duplicate'; state: 'ok' | 'bad' | 'warn' | 'skip'; expected?: number; found?: number; missing?: FieldName[] };
export type Match = { kind: 'exact' | 'likely' | 'partial' | 'over' | 'none'; payment?: Payment; gap?: number };
export type Result = { fields: Partial<Record<FieldName, Field>>; rate?: number; currency: string; checks: Check[]; match: Match };

const cents = (n: number) => Math.round(n * 100) / 100;
const same = (a: number, b: number) => Math.abs(a - b) < .021;
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, "'").replace(/\s+/g, ' ').toLowerCase();
const key = (s: string) => plain(s).replace(/[^a-z0-9]/g, '');

const MONEY = /-?(?:\d{1,3}(?:[ .,']\d{3})+|\d+)(?:[.,]\d{1,2})?(?!\d)/g;
export function money(text: string): number | undefined {
  const found = text.replace(/\s/g, ' ').replace(/\d+(?:[.,]\d+)? ?%/g, ' ').match(MONEY)?.at(-1);
  if (!found) return;
  const decimal = found.match(/[.,](\d{1,2})$/);
  const whole = (decimal ? found.slice(0, decimal.index) : found).replace(/[ .,']/g, '');
  return Number(`${whole}.${decimal?.[1] ?? 0}`);
}
const MONTHS = ['jan', 'fe[bv]', 'mar', 'a[pv]r', 'ma[iy]', 'ju(?:ne?\\b|in)', 'ju(?:ly?\\b|il)', 'a(?:ug|ou)', 'sep', 'oct', 'nov', 'dec'];
export function day(text: string): string | undefined {
  const t = plain(text), pad = (n: string | number) => String(n).padStart(2, '0');
  const make = (y: string, m: string | number, d: string) => +m >= 1 && +m <= 12 && +d >= 1 && +d <= 31 ? `${y.length === 2 ? `20${y}` : y}-${pad(m)}-${pad(d)}` : undefined;
  let m = t.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/); if (m) return make(m[1], m[2], m[3]);
  m = t.match(/\b(\d{1,2})[/. -](\d{1,2})[/. -](\d{4}|\d{2})\b/); if (m) return make(m[3], m[2], m[1]);
  const month = (s: string) => MONTHS.findIndex(p => new RegExp(`^${p}`).test(s)) + 1;
  m = t.match(/\b(\d{1,2})(?:er|st|nd|rd|th)? ([a-z]{3,9})\.?,? (\d{4})\b/); if (m && month(m[2])) return make(m[3], month(m[2]), m[1]);
  m = t.match(/\b([a-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})\b/); if (m && month(m[1])) return make(m[3], month(m[1]), m[2]);
}
export function validIban(iban: string) {
  const s = iban.replace(/\s/g, ''); let rest = 0;
  for (const c of s.slice(4) + s.slice(0, 4)) for (const d of parseInt(c, 36).toString()) rest = (rest * 10 + +d) % 97;
  return rest === 1;
}
export function validFrenchVat(id: string) {
  const s = id.replace(/\s/g, ''), siren = +s.slice(4);
  return +s.slice(2, 4) === (12 + 3 * (siren % 97)) % 97;
}

type Cell = Item; type Line = Cell[];
function toLines(items: Item[]): Line[] {
  const rows: Item[][] = [];
  for (const item of [...items].filter(i => i.text.trim()).sort((a, b) => a.page - b.page || a.y - b.y || a.x - b.x)) {
    const row = rows.find(r => r[0].page === item.page && Math.abs(r[0].y + r[0].h - item.y - item.h) < 3);
    if (row) row.push(item); else rows.push([item]);
  }
  return rows.map(row => row.sort((a, b) => a.x - b.x).reduce<Line>((cells, item) => {
    const last = cells.at(-1), gap = last ? item.x - last.x - last.w : 0;
    if (last && gap < Math.max(item.h, 6) * .8) {
      last.text += (gap > .8 && !last.text.endsWith(' ') ? ' ' : '') + item.text; last.w = item.x + item.w - last.x; last.h = Math.max(last.h, item.h);
    } else cells.push({ ...item });
    return cells;
  }, []));
}
const box = ({ x, y, w, h, page }: Cell): Box => ({ x, y, w, h, page });

// The value of a label: after it in the same cell, in the next cell, or just below it.
function labelled<T extends string | number>(lines: Line[], label: RegExp, read: (s: string) => T | undefined, below = true) {
  const hits: { value: T; box: Box; label: string }[] = [];
  for (const line of lines) for (const [i, cell] of line.entries()) {
    const m = plain(cell.text).match(label); if (!m) continue;
    const own = read(plain(cell.text).slice(m.index! + m[0].length));
    if (own !== undefined) { hits.push({ value: own, box: box(cell), label: cell.text }); continue; }
    const next = line[i + 1], value = next && read(next.text);
    if (value !== undefined) hits.push({ value, box: box(next), label: cell.text });
  }
  if (!hits.length && below) for (const [n, line] of lines.entries()) for (const cell of line) {
    if (!label.test(plain(cell.text))) continue;
    const under = lines[n + 1]?.find(c => c.page === cell.page && c.y - cell.y < 40 && c.x < cell.x + cell.w && c.x + c.w > cell.x);
    const value = under && read(under.text);
    if (value !== undefined) hits.push({ value, box: box(under!), label: cell.text });
  }
  return hits;
}
const NUMBER = /(?:facture|invoice)\s*(?:n\s?[°ºo]\.?|numero|number|no\.?|ref\.?|#)\s*:?/;
const NET = /total (?:ht|h\.t\.?|hors taxes?|net ht)|montant (?:total )?ht\b|sous-total|sub-?total|total excl|net amount/;
const TOTAL = /total (?:general )?(?:ttc|t\.t\.c\.?)|montant (?:total )?ttc|net a payer|total due|amount due|balance due|total incl|grand total/;
const VAT = /(?:^|total )(?:montant )?(?:tva|t\.v\.a\.?|vat)\b(?!.*(?:n\s?[°ºo]|number|intra|\bid\b))/;

export function analyse(items: Item[], payments: Payment[], known: { supplier: string; number: string }[]): Result {
  const lines = toLines(items), fields: Result['fields'] = {}, all = lines.flat();
  const put = (name: FieldName, hit?: { value: string | number; box: Box }) => { if (hit) fields[name] = { value: hit.value, box: hit.box }; };
  const top = Math.max(...all.filter(c => c.page === 1).map(c => c.y + c.h), 1);
  const head = all.filter(c => c.page === 1 && c.y < top * .4 && /[a-z]{3}/i.test(c.text) && !/^(?:facture|invoice|devis|avoir|quote)\b/i.test(plain(c.text)));
  const supplier = head.reduce<Cell | undefined>((best, c) => !best || c.h > best.h + .5 ? c : best, undefined);
  put('supplier', supplier && { value: supplier.text.trim(), box: box(supplier) });
  put('number', labelled(lines, NUMBER, s => s.trim().match(/^[a-z0-9][\w\-/.]*/i)?.[0].match(/.*\d.*/)?.[0].toUpperCase())[0]);
  put('due', labelled(lines, /echeance|due date|payment due|payable (?:le|by|avant)|date limite/, day)[0]);
  put('date', labelled(lines, /date (?:de |d')?(?:la )?(?:facture|facturation|emission)|invoice date|date of issue|issue date|^date\b(?! d'echeance)|\b(?:emise? )?le\b(?= \d)/, day)[0]);
  put('net', labelled(lines, NET, money, false).at(-1) ?? labelled(lines, /total (?:ht|hors)|sub-?total/, money).at(-1));
  put('total', labelled(lines, TOTAL, money).at(-1) ?? labelled(lines, /^total(?: eur| €)?\s*:?$/, money, false).at(-1));
  const vats = labelled(lines, VAT, money, false), whole = vats.find(v => /total/i.test(v.label));
  put('vat', whole ?? (vats.length ? { value: cents(vats.reduce((sum, v) => sum + v.value, 0)), box: vats[0].box } : undefined));
  const rate = vats.length === 1 ? vats[0].label.match(/(\d{1,2}(?:[.,]\d+)?)\s*%/)?.[1] : undefined;

  const ibans = all.flatMap(c => c.text.match(/\b[A-Z]{2}\d{2}(?: ?[0-9A-Z]{4}){3,7}(?: ?[0-9A-Z]{1,3})?\b/)?.slice(0, 1).map(value => ({ value, box: box(c) })) ?? []);
  put('iban', ibans.find(i => validIban(i.value)) ?? ibans[0]);
  const ids = all.filter(c => !ibans.some(i => c.text.includes(i.value))).flatMap(c => c.text.match(/\b(?:FR ?[0-9A-Z]{2} ?\d{3} ?\d{3} ?\d{3}|(?:BE|DE|LU|IT|ES|NL|PT|AT|IE|PL) ?[0-9A-Z]{8,12})\b/)?.slice(0, 1).map(value => ({ value, box: box(c) })) ?? []);
  put('vatId', ids[0]);

  // Line amounts: the last amount of each row between the table header and the totals
  const from = lines.findIndex(l => { const s = plain(l.map(c => c.text).join(' ')); return /designation|description|libelle|article|item/.test(s) && /montant|total|amount|prix|price/.test(s); });
  const to = lines.findIndex((l, i) => i > from && l.some(c => NET.test(plain(c.text)) || TOTAL.test(plain(c.text)) || VAT.test(plain(c.text))));
  const amounts = from < 0 || to < 0 ? [] : lines.slice(from + 1, to).flatMap(l => /\d[.,]\d{2}\D*$/.test(l.at(-1)!.text) ? [money(l.at(-1)!.text)!] : []);

  const num = (name: FieldName) => fields[name]?.value as number | undefined;
  const net = num('net'), vat = num('vat'), total = num('total'), checks: Check[] = [];
  const compare = (id: Check['id'], expected?: number, found?: number) => checks.push(expected === undefined || found === undefined ? { id, state: 'skip' } : { id, state: same(expected, found) ? 'ok' : 'bad', expected: cents(expected), found });
  compare('lines', amounts.length ? amounts.reduce((a, b) => a + b, 0) : undefined, net);
  compare('vat', net !== undefined && rate ? net * Number(rate.replace(',', '.')) / 100 : undefined, vat);
  compare('total', net !== undefined && vat !== undefined ? net + vat : undefined, total);
  const missing = (['number', 'date', 'due', 'vatId'] as const).filter(n => !fields[n]);
  checks.push({ id: 'missing', state: missing.length ? 'warn' : 'ok', missing });
  const id = fields.vatId?.value as string | undefined, iban = fields.iban?.value as string | undefined;
  checks.push({ id: 'vatId', state: id && /^FR ?\d/.test(id) ? validFrenchVat(id) ? 'ok' : 'bad' : 'skip' });
  checks.push({ id: 'iban', state: iban ? validIban(iban) ? 'ok' : 'bad' : 'skip' });
  const ref = key(String(fields.number?.value ?? '')), who = key(String(fields.supplier?.value ?? ''));
  checks.push({ id: 'duplicate', state: !ref ? 'skip' : known.some(k => key(k.number) === ref && key(k.supplier) === who) ? 'bad' : 'ok' });

  return { fields, rate: rate ? Number(rate.replace(',', '.')) : undefined, currency: /€|\beur\b/i.test(items.map(i => i.text).join(' ')) ? 'EUR' : /\$|usd/i.test(items.map(i => i.text).join(' ')) ? 'USD' : /£|gbp/i.test(items.map(i => i.text).join(' ')) ? 'GBP' : 'EUR', checks, match: findPayment(total, ref, who, payments) };
}
function findPayment(total: number | undefined, ref: string, who: string, payments: Payment[]): Match {
  if (total === undefined) return { kind: 'none' };
  const byRef = ref.length >= 4 ? payments.find(p => key(p.label).includes(ref)) : undefined;
  if (byRef) { const gap = cents(total - byRef.amount); return { kind: same(gap, 0) ? 'exact' : gap > 0 ? 'partial' : 'over', payment: byRef, gap: Math.abs(gap) }; }
  const likely = who.length >= 4 ? payments.find(p => same(p.amount, total) && key(p.label).includes(who)) : undefined;
  return likely ? { kind: 'likely', payment: likely } : { kind: 'none' };
}
