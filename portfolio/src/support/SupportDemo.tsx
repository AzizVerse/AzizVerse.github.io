import { useMemo, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { lang, profile } from '../content';
import { Icon } from '../icons';
import { ThemeToggle } from '../theme';
import type { Ticket } from './data.ts';
import { answer, pieces, type Article } from './engine.ts';
import { articles, rules, text as t, tickets } from './text.ts';

const solve = (ticket: Ticket) => answer(`${ticket.subject}\n${ticket.body}`, articles, rules);
function draftFor(ticket: Ticket) {
  const { good, matches } = solve(ticket);
  return good ? t.reply(t.hello(ticket.name), matches[0].passage, matches[0].article.title) : '';
}
const NONE = new Set<string>();
const Marked = ({ text, stems }: { text: string; stems: Set<string> }) => <>{pieces(text, stems).map((p, i) => p.hit ? <mark key={i}>{p.text}</mark> : p.text)}</>;
const Body = ({ article, stems = NONE }: { article: Article; stems?: Set<string> }) => <div className="sup-article">{article.passages.map(p => <p key={p}><Marked text={p} stems={stems}/></p>)}<small>{t.words}{lang === 'fr' ? ' : ' : ': '}<Marked text={article.tags} stems={stems}/></small></div>;

export default function SupportDemo() {
  const [ticket, setTicket] = useState<Ticket>(tickets[0]);
  const [draft, setDraft] = useState(() => draftFor(tickets[0]));
  const [decision, setDecision] = useState<'approved' | 'rejected' | null>(null);
  const [question, setQuestion] = useState('');
  const heading = useRef<HTMLHeadingElement>(null), outcome = useRef<HTMLParagraphElement>(null), editor = useRef<HTMLTextAreaElement>(null), asked = useRef(0);
  const { topic, topicWords, priority, priorityWord, matches, good, stems } = useMemo(() => solve(ticket), [ticket]);

  function show(next: Ticket) { setTicket(next); setDraft(draftFor(next)); setDecision(null); heading.current?.focus(); }
  function ask(e: FormEvent) {
    e.preventDefault();
    if (question.trim()) show({ id: `own${++asked.current}`, name: '', subject: '', body: question.trim() });
  }
  // The buttons are replaced, so the keyboard focus moves to what replaced them
  function decide(next: typeof decision) { flushSync(() => setDecision(next)); (next ? outcome : editor).current?.focus(); }

  return <div className="inv">
    <a className="skip-link" href="#demo">{t.skip}</a>
    <header className="site-header wrap"><a className="brand" href={lang === 'fr' ? '../?lang=fr' : '../'} aria-label={t.back}><img className="brand-logo" src="../assets/abm-logo.svg" alt="" width="60" height="30"/>{profile.brand}<span className="brand-dot">.</span></a>
      <div className="header-actions"><ThemeToggle/><a className="lang-link" href={lang === 'fr' ? './' : './?lang=fr'} hrefLang={lang === 'fr' ? 'en' : 'fr'} lang={lang === 'fr' ? 'en' : 'fr'}>{lang === 'fr' ? 'English' : 'Français'}</a></div></header>
    <main id="demo" className="wrap">
      <div className="inv-intro"><h1>{t.title}</h1><p>{t.intro}</p><p className="sup-honest">{t.honest}</p></div>
      <div className="sup-grid">
        <section className="sup-inbox" aria-labelledby="inbox-title"><h2 id="inbox-title">{t.inbox}</h2>
          <div className="inv-samples">{tickets.map(x => <button key={x.id} type="button" aria-pressed={x.id === ticket.id} onClick={() => show(x)}><span>{x.subject}</span><small>{x.name}</small></button>)}</div>
          <form onSubmit={ask}><label htmlFor="question">{t.own}</label><small id="question-hint">{t.ownHint}</small>
            <textarea id="question" rows={3} maxLength={1000} required aria-describedby="question-hint" placeholder={t.placeholder} value={question} onChange={e => setQuestion(e.target.value)}/>
            <button type="submit" className="button secondary">{t.find}</button><small>{t.privacy}</small></form>
        </section>

        <section aria-labelledby="ticket-title">
          <div className="sup-ticket"><h2 id="ticket-title" ref={heading} tabIndex={-1}>{ticket.subject || t.yours}</h2><small>{ticket.name || t.you}</small><p>{ticket.body}</p></div>
          <div className="inv-verdict" data-state={good ? 'ok' : 'warn'} role="status"><Icon name={good ? 'check' : 'warning'}/><strong>{good ? t.ready : t.none}</strong></div>
          <ol className="sup-steps" key={ticket.id}>
            <li><h3>{t.sort}</h3><dl>
              <div><dt>{t.category}</dt><dd><strong>{topic ? t.topics[topic] : t.other}</strong><small>{topic ? t.because(topicWords) : t.noTopic}</small></dd></div>
              <div><dt>{t.priority}</dt><dd><strong data-priority={priority}>{t.priorities[priority]}</strong><small>{priorityWord ? t.because([priorityWord]) : t.noPriority}</small></dd></div></dl></li>
            <li><h3>{t.search}</h3>{matches.length ? <ul className="sup-found">{matches.map((m, i) => <li key={m.article.id} data-best={good && i === 0}>
              <div><strong><Marked text={m.article.title} stems={stems}/></strong>{(i === 0 || !good) && <span>{good ? t.best : t.weak}</span>}</div>
              <p><Marked text={m.passage} stems={stems}/></p><small>{t.shared(m.words)}</small>
              <details><summary>{t.read}</summary><Body article={m.article} stems={stems}/></details></li>)}</ul> : <p>{t.nothing}</p>}</li>
            <li><h3>{t.draft}</h3>{good ? <><p className="sup-source"><Icon name="file"/><span>{t.source} {matches[0].article.title}</span></p>
              <textarea ref={editor} aria-label={t.draft} rows={14} value={draft} readOnly={!!decision} onChange={e => setDraft(e.target.value)}/></> : <p>{t.noDraft}</p>}</li>
            <li><h3>{t.person}</h3>{!good ? <p>{t.handover}</p>
              : decision ? <><p ref={outcome} tabIndex={-1} className="sup-outcome" data-state={decision}><Icon name={decision === 'approved' ? 'check' : 'wrong'}/><strong>{t[decision]}</strong></p><button type="button" className="inv-csv" onClick={() => decide(null)}>{t.change}</button></>
              : <><p>{t.edit}</p><div className="sup-decide"><button type="button" className="button primary" disabled={!draft.trim()} onClick={() => decide('approved')}>{t.approve}</button><button type="button" className="button secondary" onClick={() => decide('rejected')}>{t.reject}</button></div></>}</li>
          </ol>
        </section>
      </div>

      <section className="sup-library" aria-labelledby="library-title"><h2 id="library-title">{t.articles}</h2><p>{t.articlesText}</p>
        {articles.map(a => <details key={a.id}><summary>{a.title}</summary><Body article={a}/></details>)}</section>

      <div className="inv-end"><section><h2>{t.project}</h2><p>{t.projectText}</p><a className="button primary" href={`mailto:${profile.email}?subject=${encodeURIComponent(t.subject)}`}>{t.cta} <Icon name="mail"/></a></section>
        <section><h2>{t.limits}</h2><p>{t.limitsText}</p><a className="inv-csv" href={lang === 'fr' ? '../payment-demo/?lang=fr' : '../payment-demo/'}>{t.otherDemo} <Icon name="next"/></a></section></div>
    </main>
  </div>;
}
