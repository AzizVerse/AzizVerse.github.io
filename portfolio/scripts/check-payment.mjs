// Self-check for payment matching: npm run check:payment
import assert from 'node:assert/strict';
import { readInvoices, readPayments, reconcile, currencyOf } from '../src/payment/engine.ts';
import { decode, parseCsv } from '../src/payment/read.ts';
import { bankSheet, invoiceSheet } from '../src/payment/samples.ts';

const invoices = readInvoices(invoiceSheet).items, bank = readPayments(bankSheet).items;
assert.deepEqual([invoices.length, bank.length], [10, 11]);
const run = fixed => { const r = reconcile(invoices, bank, fixed); return { ...r, is: Object.fromEntries(r.rows.map(x => [x.number.slice(-2), `${x.status} ${x.received} ${x.left}`])) }; };
const first = run();
assert.deepEqual(first.is, { 41: 'paid 480 0', 42: 'part 800 450', 43: 'paid 216.5 0', 44: 'late 0 930', 45: 'check 0 640', 46: 'check 0 310', 47: 'check 0 1480', 48: 'open 0 720', 49: 'check 0 154', 50: 'over 792 -396' });
assert.deepEqual(first.loose.map(p => p.label), ['REMBOURSEMENT ASSURANCE']); assert.equal(first.asOf, '2026-12-29');
// A person confirms or refuses a guess
const caldrec = first.rows.find(r => r.number.endsWith('45')).links[0].payment.id, both = first.rows.filter(r => r.client.includes('Caldrec')).map(r => r.id);
assert.deepEqual([run({ [caldrec]: both }).is[45], run({ [caldrec]: both }).is[46]], ['paid 640 0', 'paid 310 0']);
assert.deepEqual([run({ [caldrec]: [] }).is[45], run({ [caldrec]: [] }).loose.length], ['late 0 640', 2]);
// Every euro received is either on an invoice or still without one
for (const r of [first, run({ [caldrec]: [] })]) assert.equal(Math.round(100 * (r.rows.flatMap(x => x.links).reduce((s, l) => s + l.amount, 0) + r.loose.reduce((s, p) => s + p.amount, 0))), Math.round(100 * bank.filter(p => p.amount > 0).reduce((s, p) => s + p.amount, 0)));

const one = (list, label, amount) => reconcile(list.map(([number, client, total], i) => ({ id: `${i}`, number, client, total })), [{ id: 'p', date: '2026-01-31', label, amount }]);
const status = (...a) => one(...a).rows.map(r => r.status).join();
assert.equal(status([['12', 'Aaaa', 5], ['13', 'Bbbb', 5]], 'VIR 12', 5), 'open,open', 'a two-character number is too short to trust');
assert.equal(status([['F-2026-01', 'Aaaa', 50], ['F-2026-014', 'Bbbb', 50]], 'VIR F 2026 014', 50), 'open,paid', 'not part of a longer number');
assert.equal(status([['101', 'Aaaa', 50], ['102', 'Bbbb', 70]], 'PAIEMENT 101 ET 102', 120), 'paid,paid', 'two numbers in one label');
assert.equal(status([['A-100', 'Garage Tessoro', 50]], 'VIR GARAGE DUVALIN', 60), 'open', 'one shared word is not the same client');
assert.equal(status([['A-100', 'Tessoro', 50], ['A-200', 'Tessoro', 50]], 'VIR TESSORO', 50), 'check,open', 'two equal invoices need a person');
assert.equal(status([['A-100', 'Aaaa', 50], ['A-200', 'Bbbb', 50]], 'VIR INCONNU', 50), 'open,open', 'an amount shared by two clients is not a guess');

// File formats
const table = parseCsv('Relevé;;;\nCompte 123;;;\nDate;Libellé;Débit;Crédit\n01/02/2026;"VIR ""ACME"";\nSUITE";;1 234,50\n02/02/2026;LOYER;800,00;\nTotal;;800,00;1 234,50\n');
assert.deepEqual(readPayments(table), { items: [{ id: 'p0', date: '2026-02-01', label: 'VIR "ACME"; SUITE', amount: 1234.5 }, { id: 'p1', date: '2026-02-02', label: 'LOYER', amount: -800 }], skipped: 1 });
assert.deepEqual(readInvoices([['Invoice number', 'Customer name', 'Invoice date', 'Due date', 'Net amount', 'Total amount'], ['INV-1', 'Acme', 46000, 46030, 100, 120.00000000000001], ['INV-2', 'Acme', 46000, 46030, 0, 0], ['Total', '', '', '', 100, 120]]), { items: [{ id: 'i0', number: 'INV-1', client: 'Acme', due: '2026-01-08', total: 120 }], skipped: 2 });
assert.equal(readPayments(invoiceSheet), undefined); assert.equal(readInvoices(bankSheet), undefined);
assert.equal(decode(new Uint8Array([0x4c, 0x69, 0x62, 0x65, 0x6c, 0x6c, 0xe9])), 'Libellé');
assert.equal(currencyOf([['Amount (USD)']]), 'USD');
console.log('Payment matching: all checks passed.');
