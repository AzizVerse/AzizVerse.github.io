import { useCallback, useEffect, useRef, useState, type CSSProperties, type DragEvent } from 'react';
import { lang, profile } from '../content';
import { Icon, type IconName } from '../icons';
import { ThemeToggle } from '../theme';
import { analyse, type Check, type FieldName, type Result } from './engine.ts';
import { readPdf, type Failure, type Read } from './read.ts';
import { known, payments, samples } from './samples.ts';
import { amount, date, text as t } from './text.ts';

type Loaded = { id: string; name: string; read: Read; result: Result };
const NAMES: FieldName[] = ['supplier', 'number', 'date', 'due', 'net', 'vat', 'total', 'vatId', 'iban'];
const ICONS: Record<Check['state'], IconName> = { ok: 'check', bad: 'wrong', warn: 'warning', skip: 'skip' };
const euro = amount('EUR');

function show(name: FieldName, value: string | number, currency: string) {
  return typeof value === 'number' ? amount(currency)(value) : name === 'date' || name === 'due' ? date(value) : value;
}
function verdict({ checks, match, currency }: Result): { state: Check['state']; title: string; detail: string } {
  const v = t.verdict, cash = amount(currency), get = (id: Check['id']) => checks.find(c => c.id === id)!;
  if (get('duplicate').state === 'bad') return { state: 'bad', title: v.duplicate, detail: v.duplicateText };
  const wrong = (['vat', 'total', 'lines'] as const).map(get).find(c => c.state === 'bad');
  if (wrong) {
    const gap = wrong.found! - wrong.expected!, off = cash(Math.abs(gap));
    return { state: 'bad', title: wrong.id === 'vat' ? v.vat(off, gap > 0) : v.sum(off), detail: v.expected(cash(wrong.expected!), cash(wrong.found!)) };
  }
  if (get('iban').state === 'bad' || get('vatId').state === 'bad') return { state: 'bad', title: v.badId, detail: v.badIdText };
  if (get('total').state === 'skip') return { state: 'warn', title: v.unsure, detail: v.unsureText };
  const missing = get('missing').missing ?? [], list = missing.length ? v.missingText(missing.map(m => t.fields[m].replace(/^[A-ZÉ](?=[a-zé])/, c => c.toLowerCase())).join(', ')) : '';
  if (match.kind === 'partial' || match.kind === 'over') return { state: 'warn', title: v[match.kind](cash(match.gap!)), detail: list || t.gap(match.kind, cash(match.payment!.amount), cash(match.gap!)) };
  if (missing.length) return { state: 'warn', title: v.missing, detail: list };
  return { state: 'ok', title: v.ok, detail: match.kind === 'none' ? v.okTextNoPay : v.okText };
}
function saveCsv({ name, result }: Loaded) {
  // Quoted, and never starting with a character a spreadsheet would run as a formula
  const cell = (s: string | number) => `"${String(s).replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""')}"`;
  const rows = NAMES.map(n => [t.fields[n], result.fields[n]?.value ?? '']);
  const href = URL.createObjectURL(new Blob(['\ufeff', rows.map(r => r.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = href; link.download = `${name.replace(/\.pdf$/i, '')}.csv`; link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export default function InvoiceDemo() {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [picked, setPicked] = useState<string>(samples[1].id);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [busy, setBusy] = useState(true);
  const [active, setActive] = useState<FieldName | null>(null);
  const [dragging, setDragging] = useState(false);
  const run = useRef(0), input = useRef<HTMLInputElement>(null);

  const open = useCallback(async (id: string, name: string, bytes: () => Promise<ArrayBuffer>) => {
    const mine = ++run.current;
    setPicked(id); setBusy(true); setFailure(null); setActive(null);
    const read = await bytes().then(data => readPdf(new Uint8Array(data))).catch((): Failure => 'broken');
    if (mine !== run.current) return;
    setBusy(false);
    if (typeof read === 'string') { setFailure(read); setLoaded(null); return; }
    // The sample register only knows the sample invoices
    setLoaded({ id: `${id}-${mine}`, name, read, result: analyse(read.items, payments, known) });
  }, []);
  const sample = useCallback((s: (typeof samples)[number]) => open(s.id, s.name, async () => {
    const response = await fetch(`./${s.id}.pdf`); if (!response.ok) throw new Error(String(response.status)); return response.arrayBuffer();
  }), [open]);
  useEffect(() => { void sample(samples[1]); }, [sample]);

  function own(file?: File) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { run.current++; setPicked('own'); setBusy(false); setLoaded(null); setFailure('size'); return; }
    void open('own', file.name, () => file.arrayBuffer());
  }
  function drop(e: DragEvent) { e.preventDefault(); setDragging(false); own(e.dataTransfer.files[0]); }

  const result = loaded?.result, answer = result && verdict(result), cash = amount(result?.currency ?? 'EUR');
  return <div className="inv" onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false); }} onDrop={drop}>
    <a className="skip-link" href="#demo">{t.skip}</a>
    <header className="site-header wrap"><a className="brand" href={lang === 'fr' ? '../?lang=fr' : '../'} aria-label={t.back}><img className="brand-logo" src="../assets/abm-logo.svg" alt="" width="60" height="30"/>{profile.brand}<span className="brand-dot">.</span></a>
      <div className="header-actions"><ThemeToggle/><a className="lang-link" href={lang === 'fr' ? './' : './?lang=fr'} hrefLang={lang === 'fr' ? 'en' : 'fr'} lang={lang === 'fr' ? 'en' : 'fr'}>{lang === 'fr' ? 'English' : 'Français'}</a></div></header>
    <main id="demo" className="wrap">
      <div className="inv-intro"><h1>{t.title}</h1><p>{t.intro}</p></div>
      <div className="inv-pick">
        <div className="inv-samples" role="group" aria-label={t.samples}>{samples.map(s => <button key={s.id} type="button" aria-pressed={picked === s.id} onClick={() => void sample(s)}><span>{s.name}</span><small>{euro(s.total)}</small></button>)}</div>
        <div className="inv-own"><button type="button" className="button secondary" onClick={() => input.current?.click()}><Icon name="upload"/>{t.open}</button>
          <input ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={e => { own(e.target.files?.[0]); e.target.value = ''; }}/><small>{t.privacy}</small></div>
      </div>

      <div className="inv-verdict" data-state={busy ? 'busy' : failure ? 'warn' : answer?.state} role="status">
        {busy ? <><Icon name="file"/><strong>{t.reading}…</strong></> : failure ? <><Icon name="warning"/><strong>{t.errors[failure]}</strong></> : answer && <><Icon name={ICONS[answer.state]}/><strong>{answer.title}</strong><span>{answer.detail}</span></>}
      </div>

      {loaded && result && <div className="inv-grid" data-busy={busy}>
        <div className="inv-paper" key={loaded.id} style={{ aspectRatio: `${loaded.read.width} / ${loaded.read.height}` }}>
          <img src={loaded.read.image} alt={t.page(loaded.name)}/>
          {NAMES.map(n => { const b = result.fields[n]?.box; return b && b.page === 1 && <i key={n} className={active === n ? 'on' : ''} style={{ left: `${(b.x - 4) / loaded.read.width * 100}%`, top: `${(b.y - 3) / loaded.read.height * 100}%`, width: `${(b.w + 8) / loaded.read.width * 100}%`, height: `${(b.h + 6) / loaded.read.height * 100}%`, '--at': b.y / loaded.read.height } as CSSProperties}/>; })}
          <b aria-hidden="true"/>
        </div>
        <div className="inv-side">
          <section aria-labelledby="read-title"><div className="inv-head"><h2 id="read-title">{t.details}</h2><button type="button" className="inv-csv" onClick={() => saveCsv(loaded)}><Icon name="download"/>{t.csv}</button></div>
            <ul className="inv-fields" onMouseLeave={() => setActive(null)}>{NAMES.map(n => { const f = result.fields[n]; return <li key={n}>{f
              ? <button type="button" title={t.show} aria-pressed={active === n} onMouseEnter={() => setActive(n)} onFocus={() => setActive(n)} onBlur={() => setActive(null)} onClick={() => setActive(n)}><span>{t.fields[n]}</span><strong>{show(n, f.value, result.currency)}</strong></button>
              : <div><span>{t.fields[n]}</span><em>{t.notFound}</em></div>}</li>; })}</ul></section>
          <section aria-labelledby="check-title"><h2 id="check-title">{t.checksTitle}</h2>
            <ul className="inv-checks">{result.checks.map(c => <li key={c.id} data-state={c.state}><Icon name={ICONS[c.state]}/><span>{t.check[c.id]}</span><small>{t.states[c.state]}</small></li>)}</ul></section>
        </div>
        <section className="inv-bank" aria-labelledby="bank-title"><div className="inv-head"><h2 id="bank-title">{t.bank}</h2><small>{t.bankNote}</small></div>
          <p>{result.match.kind === 'partial' || result.match.kind === 'over' ? t.gap(result.match.kind, cash(result.match.payment!.amount), cash(result.match.gap!)) : t.match[result.match.kind]}</p>
          <ul>{payments.map(p => <li key={p.id} data-match={result.match.payment?.id === p.id}><time dateTime={p.date}>{date(p.date)}</time><span>{p.label}</span><strong>{euro(p.amount)}</strong></li>)}</ul></section>
      </div>}

      <div className="inv-end"><section><h2>{t.project}</h2><p>{t.projectText}</p><a className="button primary" href={`mailto:${profile.email}?subject=${encodeURIComponent(t.subject)}`}>{t.cta} <Icon name="mail"/></a></section>
        <section><h2>{t.limits}</h2><p>{t.limitsText}</p></section></div>
    </main>
    {dragging && <div className="inv-drop"><p><Icon name="file"/>{t.drop}</p></div>}
  </div>;
}
