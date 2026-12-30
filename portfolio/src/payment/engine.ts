// Matches bank payments with unpaid invoices using fixed rules: no server, no AI. A guess never counts as paid until a person confirms it.
import { day, money } from '../invoice/engine.ts';
export type Cell = string | number;
export type Invoice = { id: string; number: string; client: string; due?: string; total: number };
export type Payment = { id: string; date?: string; label: string; amount: number };
export type Reason = 'manual' | 'ref' | 'client' | 'several' | 'sum' | 'differs' | 'amount';
export type Link = { payment: Payment; invoice: string; amount: number; reason: Reason; sure: boolean };
export type Status = 'check' | 'over' | 'part' | 'late' | 'open' | 'paid';
export type Row = Invoice & { status: Status; received: number; left: number; links: Link[] };
export type Outcome = { rows: Row[]; loose: Payment[]; asOf?: string };
/** Choices made by a person: payment id -> invoice ids. An empty list means "none of them". */
export type Fixed = Record<string, string[]>;

const cents = (n: number) => Math.round(n * 100) / 100;
const same = (a: number, b: number) => Math.abs(a - b) < .005;
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const LEGAL = new Set(['sarl', 'sas', 'sasu', 'eurl', 'sci', 'ltd', 'llc', 'inc', 'gmbh', 'les', 'des', 'the', 'and']);
const words = (s: string) => plain(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !LEGAL.has(w));

// The invoice number inside a bank label, whatever the separators, but never as part of a longer number
function mentions(label: string, number: string) {
  const parts = plain(number).match(/[a-z]+|\d+/g) ?? [];
  if (parts.join('').length < 3 || !/\d/.test(number)) return false;
  return new RegExp(`(?<![a-z0-9])${parts.join('[^a-z0-9]*')}(?![0-9])`).test(plain(label));
}
function sameClient(label: string, client: string) {
  const name = words(client), found = new Set(words(label));
  return name.length > 0 && name.join('').length > 3 && name.every(w => found.has(w));
}
function sumOf(open: Invoice[], left: Map<string, number>, amount: number) {
  const list = open.slice(0, 8);
  for (let mask = 3; mask < 1 << list.length; mask++) {
    const pick = list.filter((_, i) => mask >> i & 1);
    if (pick.length > 1 && same(pick.reduce((sum, i) => sum + left.get(i.id)!, 0), amount)) return pick;
  }
}

export function reconcile(invoices: Invoice[], payments: Payment[], fixed: Fixed = {}): Outcome {
  const byDue = [...invoices].sort((a, b) => (a.due ?? '9').localeCompare(b.due ?? '9'));
  const incoming = payments.filter(p => p.amount > 0).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
  const left = new Map(invoices.map(i => [i.id, i.total])), claimed = new Set<string>(), done = new Set<string>(), links: Link[] = [];
  const assign = (payment: Payment, to: Invoice[], reason: Reason, sure: boolean) => {
    done.add(payment.id);
    let rest = payment.amount;
    to.forEach((invoice, n) => {
      const amount = n === to.length - 1 ? cents(rest) : cents(Math.min(rest, Math.max(left.get(invoice.id)!, 0)));
      rest -= amount;
      if (!amount) return;
      links.push({ payment, invoice: invoice.id, amount, reason, sure });
      if (sure) left.set(invoice.id, cents(left.get(invoice.id)! - amount)); else claimed.add(invoice.id);
    });
  };
  const each = (rule: (p: Payment) => void) => incoming.forEach(p => { if (!done.has(p.id)) rule(p); });
  const open = () => byDue.filter(i => left.get(i.id)! > .005 && !claimed.has(i.id));

  each(p => { const ids = fixed[p.id]; if (ids) assign(p, byDue.filter(i => ids.includes(i.id)), 'manual', true); });
  each(p => { const to = byDue.filter(i => mentions(p.label, i.number)); if (to.length) assign(p, to, 'ref', true); });
  each(p => {
    const to = open().filter(i => same(left.get(i.id)!, p.amount) && sameClient(p.label, i.client));
    if (to.length) assign(p, [to[0]], to.length === 1 ? 'client' : 'several', to.length === 1);
  });
  each(p => {
    const mine = open().filter(i => sameClient(p.label, i.client)); if (!mine.length) return;
    const group = sumOf(mine, left, p.amount);
    if (group) assign(p, group, 'sum', false); else assign(p, [mine[0]], 'differs', false);
  });
  each(p => { const to = open().filter(i => same(left.get(i.id)!, p.amount)); if (to.length === 1) assign(p, to, 'amount', false); });

  const asOf = payments.map(p => p.date).filter(d => d !== undefined).sort().at(-1);
  const rows = byDue.map((i): Row => {
    const own = links.filter(l => l.invoice === i.id), rest = left.get(i.id)!, received = cents(i.total - rest);
    const status = own.some(l => !l.sure) ? 'check' : rest < -.005 ? 'over' : rest < .005 ? 'paid' : received > 0 ? 'part' : i.due && asOf && i.due < asOf ? 'late' : 'open';
    return { ...i, status, received, left: rest, links: own };
  });
  return { rows, loose: incoming.filter(p => !links.some(l => l.payment === p)), asOf };
}

const has = (cell: Cell | undefined, yes: RegExp, no?: RegExp) => { const s = plain(String(cell ?? '')).trim(); return yes.test(s) && !no?.test(s); };
const number = (cell: Cell | undefined) => typeof cell === 'number' ? cents(cell) : money(String(cell ?? '').replace(/[−–]/g, '-').replace(/-\s+/g, '-'));
// Excel stores dates as days since 30 December 1899
const iso = (cell: Cell | undefined) => typeof cell === 'number' ? cell > 20000 && cell < 80000 ? new Date(Math.round(cell - 25569) * 864e5).toISOString().slice(0, 10) : undefined : day(String(cell ?? ''));
const str = (cell: Cell | undefined) => String(cell ?? '').replace(/\s+/g, ' ').trim();
export type Table<T> = { items: T[]; skipped: number };

/** The first row that names every column we need, within the top of the sheet. */
function table<C>(rows: Cell[][], columns: (head: Cell[]) => C | undefined) {
  for (const [n, head] of rows.slice(0, 40).entries()) { const found = columns(head); if (found) return { found, body: rows.slice(n + 1).filter(r => r.some(c => str(c))) }; }
}
export function readPayments(rows: Cell[][]): Table<Payment> | undefined {
  const t = table(rows, head => {
    const at = (yes: RegExp, no?: RegExp) => head.findIndex(c => has(c, yes, no));
    const labels = head.flatMap((c, i) => has(c, /libelle|description|label|detail|intitule|communication|reference|memo|narrative|counterparty|contrepartie|payer|^nom|^name/, /date|montant|amount/) ? [i] : []);
    const amount = at(/montant|amount/, /solde|balance|debit/), credit = at(/credit/, /date/), date = at(/date/);
    return labels.length && date >= 0 && (amount >= 0 || credit >= 0) ? { labels, date, amount: credit >= 0 ? credit : amount, debit: at(/debit/, /date/) } : undefined;
  });
  if (!t) return;
  const items = t.body.flatMap((r, i): Payment[] => {
    const { labels, date, amount, debit } = t.found, inn = number(r[amount]), out = debit >= 0 && debit !== amount ? number(r[debit]) : undefined;
    const value = inn || (out ? -Math.abs(out) : undefined), when = iso(r[date]);
    return value && when ? [{ id: `p${i}`, date: when, label: labels.map(c => str(r[c])).filter(Boolean).join(' '), amount: value }] : [];
  });
  return { items, skipped: t.body.length - items.length };
}
export function readInvoices(rows: Cell[][]): Table<Invoice> | undefined {
  const t = table(rows, head => {
    const first = (...tests: [RegExp, RegExp?][]) => { for (const [yes, no] of tests) { const i = head.findIndex(c => has(c, yes, no)); if (i >= 0) return i; } return -1; };
    const found = {
      number: first([/facture|invoice|piece/, /date|montant|amount|total|client|customer|statut|status/], [/^(?:numero|number|n\s?[°ºo]\.?|no\.?|ref\w*)$/]),
      client: first([/client|customer/, /numero|number|code|n\s?[°º]|\bid\b/], [/^nom|^name|tiers|debiteur|debtor|company|societe/]),
      due: first([/echeance|\bdue\b/, /amount|montant|balance/]),
      total: first([/reste|balance due|amount due|outstanding/], [/ttc/], [/montant|total|amount/, /\bht\b|tva|vat|net/])
    };
    return found.number >= 0 && found.client >= 0 && found.total >= 0 ? found : undefined;
  });
  if (!t) return;
  const items = t.body.flatMap((r, i): Invoice[] => {
    const total = number(r[t.found.total]), id = str(r[t.found.number]);
    // A number without a digit is a title or a total line
    return total && total > 0 && /\d/.test(id) ? [{ id: `i${i}`, number: id, client: str(r[t.found.client]), due: t.found.due >= 0 ? iso(r[t.found.due]) : undefined, total }] : [];
  });
  return { items, skipped: t.body.length - items.length };
}
export const currencyOf = (rows: Cell[][]) => { const s = rows.map(r => r.join(' ')).join(' '); return /€|\beur\b/i.test(s) ? 'EUR' : /\$|\busd\b/i.test(s) ? 'USD' : /£|\bgbp\b/i.test(s) ? 'GBP' : 'EUR'; };
