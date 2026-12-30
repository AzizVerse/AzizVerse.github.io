import { useMemo, useRef, useState } from 'react';
import { lang, profile } from '../content';
import { saveCsv } from '../csv';
import { Icon, type IconName } from '../icons';
import { ThemeToggle } from '../theme';
import { currencyOf, readInvoices, readPayments, reconcile, type Fixed, type Invoice, type Payment, type Status, type Table } from './engine.ts';
import { open, type Failure } from './read.ts';
import { bankSheet, invoiceSheet } from './samples.ts';
import { amount, date, text as t, type Slot } from './text.ts';

type Source<T> = Table<T> & { name: string; currency: string };
type Files = { invoices?: Source<Invoice>; bank?: Source<Payment> };
const ORDER: Status[] = ['check', 'over', 'part', 'late', 'open', 'paid'];
const TODO: Status[] = ['check', 'over', 'part', 'late'];
const LOOK: Record<Status, { icon: IconName; state: string }> = { check: { icon: 'warning', state: 'warn' }, over: { icon: 'warning', state: 'warn' }, part: { icon: 'warning', state: 'warn' }, late: { icon: 'wrong', state: 'bad' }, open: { icon: 'skip', state: 'skip' }, paid: { icon: 'check', state: 'ok' } };
const example: Files = { invoices: { ...readInvoices(invoiceSheet)!, name: '', currency: 'EUR' }, bank: { ...readPayments(bankSheet)!, name: '', currency: 'EUR' } };
const SLOTS: Slot[] = ['invoices', 'bank'];

export default function PaymentDemo() {
  const [files, setFiles] = useState<Files>(example);
  const [failure, setFailure] = useState<{ slot: Slot; kind: Failure } | null>(null);
  const [fixed, setFixed] = useState<Fixed>({});
  const [filter, setFilter] = useState<Status | null>(null);
  const inputs = useRef<Partial<Record<Slot, HTMLInputElement | null>>>({}), heading = useRef<HTMLHeadingElement>(null), run = useRef(0);

  const { invoices, bank } = files, own = files !== example;
  // The order comes from the first answer, so a row does not jump away when you confirm it
  const order = useMemo(() => invoices && bank ? new Map(reconcile(invoices.items, bank.items).rows.map((r, i) => [r.id, ORDER.indexOf(r.status) * 1e4 + i])) : undefined, [invoices, bank]);
  const result = useMemo(() => invoices && bank && order ? reconcile(invoices.items, bank.items, fixed) : undefined, [invoices, bank, fixed, order]);
  const rows = result && order ? [...result.rows].sort((a, b) => order.get(a.id)! - order.get(b.id)!) : [];
  const cash = amount(invoices?.currency ?? 'EUR'), count = (s: Status) => rows.filter(r => r.status === s).length;
  const todo = rows.filter(r => TODO.includes(r.status)).length, skipped = (invoices?.skipped ?? 0) + (bank?.skipped ?? 0);
  const shown = rows.filter(r => !filter || r.status === filter);

  function reset() { run.current++; setFiles(example); setFixed({}); setFilter(null); setFailure(null); }
  async function load(slot: Slot, file?: File) {
    if (!file) return;
    const mine = ++run.current;
    const got = slot === 'invoices' ? await open(file, readInvoices) : await open(file, readPayments);
    if (mine !== run.current) return;
    if (typeof got === 'string') { setFailure({ slot, kind: got }); return; }
    // Your file never mixes with the invented example
    setFiles(old => ({ ...(old === example ? {} : old), [slot]: { ...got.table, name: file.name, currency: currencyOf(got.rows) } }));
    setFixed({}); setFilter(null); setFailure(null);
  }
  function decide(payment: string, to: string[]) { setFixed(old => ({ ...old, [payment]: to })); heading.current?.focus({ preventScroll: true }); }
  function download() {
    const n = (v: number) => lang === 'fr' ? v.toFixed(2).replace('.', ',') : v.toFixed(2);
    saveCsv(t.csvFile, [t.columns, ...rows.map(r => [r.number, r.client, r.due ?? '', n(r.total), n(r.received), n(r.left), t.status[r.status], r.links.map(l => l.payment.label).join(' + ')])]);
  }
  const together = (payment: string) => rows.filter(r => r.links.some(l => l.payment.id === payment));
  const missing = SLOTS.find(s => !files[s]);

  return <div className="inv">
    <a className="skip-link" href="#demo">{t.skip}</a>
    <header className="site-header wrap"><a className="brand" href={lang === 'fr' ? '../?lang=fr' : '../'} aria-label={t.back}><img className="brand-logo" src="../assets/abm-logo.svg" alt="" width="60" height="30"/>{profile.brand}<span className="brand-dot">.</span></a>
      <div className="header-actions"><ThemeToggle/><a className="lang-link" href={lang === 'fr' ? './' : './?lang=fr'} hrefLang={lang === 'fr' ? 'en' : 'fr'} lang={lang === 'fr' ? 'en' : 'fr'}>{lang === 'fr' ? 'English' : 'Français'}</a></div></header>
    <main id="demo" className="wrap">
      <div className="inv-intro"><h1>{t.title}</h1><p>{t.intro}</p></div>
      <div className="inv-pick">
        <div className="inv-samples pay-example"><button type="button" aria-pressed={!own} onClick={reset}><span>{t.example}</span><small>{t.exampleSmall}</small></button>
          <button type="button" className="inv-csv" onClick={() => { saveCsv(t.exampleFile.invoices, invoiceSheet); setTimeout(() => saveCsv(t.exampleFile.bank, bankSheet), 300); }}><Icon name="download"/>{t.getFiles}</button></div>
        <div className="inv-own"><div className="pay-open">{SLOTS.map(slot => <div key={slot}><button type="button" className="button secondary" onClick={() => inputs.current[slot]?.click()}><Icon name="upload"/>{t.open[slot]}</button>
          <input ref={el => { inputs.current[slot] = el; }} type="file" aria-label={t.open[slot]} accept=".csv,.txt,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden onChange={e => { void load(slot, e.target.files?.[0]); e.target.value = ''; }}/>
          {files[slot]?.name && <small className="pay-file"><Icon name="check"/>{files[slot]!.name}</small>}</div>)}</div><small>{t.privacy}</small></div>
      </div>

      <div className="inv-verdict" data-state={failure || missing || todo ? 'warn' : 'ok'} role="status">
        {failure ? <><Icon name="warning"/><strong>{failure.kind === 'columns' ? t.errors.columns[failure.slot] : t.errors[failure.kind]}</strong></>
          : missing ? <><Icon name="file"/><strong>{t.next[missing]}</strong></>
          : <><Icon name={todo ? 'warning' : 'check'}/><strong>{todo ? t.need(todo) : t.clear}</strong>{result?.asOf && <span>{t.rest(rows.length - todo, date(result.asOf))}</span>}</>}
      </div>

      {result && <>
        <section aria-labelledby="rows-title">
          <div className="inv-head"><h2 id="rows-title" ref={heading} tabIndex={-1}>{t.invoices}</h2><button type="button" className="inv-csv" onClick={download}><Icon name="download"/>{t.csv}</button></div>
          <div className="pay-filter" role="group" aria-label={t.filter}><button type="button" aria-pressed={!filter} onClick={() => setFilter(null)}>{t.all} <b>{rows.length}</b></button>
            {ORDER.filter(s => count(s) || s === filter).map(s => <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(filter === s ? null : s)}>{t.status[s]} <b>{count(s)}</b></button>)}</div>
          <ul className="pay-rows">{shown.map(r => <li key={r.id} data-state={LOOK[r.status].state}>
            <span className="pay-status"><Icon name={LOOK[r.status].icon}/>{t.status[r.status]}</span>
            <span className="pay-who"><strong>{r.client}</strong><small>{r.number} · {r.due ? t.due(date(r.due)) : t.noDue}</small></span>
            <span className="pay-sum"><strong>{cash(r.total)}</strong>{(r.status === 'part' || r.status === 'over') && <small>{r.left > 0 ? t.left(cash(r.left)) : t.extra(cash(-r.left))}</small>}</span>
            {r.links.map(l => <div className="pay-link" key={l.payment.id}><p><span>{l.payment.date && date(l.payment.date)} · {l.payment.label} · <b>{cash(l.payment.amount)}</b></span><small>{t.reason[l.reason]}{together(l.payment.id).length > 1 && ` (${together(l.payment.id).map(x => x.number).join(' + ')})`}</small></p>
              <div>{!l.sure && <button type="button" className="pay-yes" aria-label={t.forInvoice(t.confirm, r.number)} onClick={() => decide(l.payment.id, together(l.payment.id).map(x => x.id))}>{t.confirm}</button>}
                <button type="button" aria-label={t.forInvoice(t.remove, r.number)} onClick={() => decide(l.payment.id, [])}>{t.remove}</button></div></div>)}
          </li>)}</ul>
        </section>
        <section className="pay-loose" aria-labelledby="loose-title"><h2 id="loose-title">{t.loose}</h2><p>{result.loose.length ? t.looseText : t.noLoose}</p>
          <ul>{result.loose.map(p => <li key={p.id}><span>{p.date && date(p.date)} · {p.label} · <b>{cash(p.amount)}</b></span>
            <select aria-label={t.chooseFor(p.label)} value="" onChange={e => decide(p.id, [e.target.value])}><option value="" disabled>{t.choose}</option>{rows.filter(r => r.left > 0).map(r => <option key={r.id} value={r.id}>{r.number} · {r.client} · {cash(r.left)}</option>)}</select></li>)}</ul></section>
        {skipped > 0 && <p className="pay-skipped">{t.skipped(skipped)}</p>}
      </>}

      <div className="inv-end"><section><h2>{t.project}</h2><p>{t.projectText}</p><a className="button primary" href={`mailto:${profile.email}?subject=${encodeURIComponent(t.subject)}`}>{t.cta} <Icon name="mail"/></a></section>
        <section><h2>{t.limits}</h2><p>{t.limitsText}</p><a className="inv-csv" href={lang === 'fr' ? '../invoice-demo/?lang=fr' : '../invoice-demo/'}>{t.other} <Icon name="next"/></a></section></div>
    </main>
  </div>;
}
