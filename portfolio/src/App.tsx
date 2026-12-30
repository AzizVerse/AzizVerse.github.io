import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { profile, lang, t, type Project } from './content';
import { Icon, type IconName } from './icons';
import { ThemeToggle } from './theme';
import { Clip, LaraDemo, ScanDemo } from './demos';

// In the order of the lists in content.ts
const serviceIcons: IconName[] = ['code', 'robot', 'file', 'plugs', 'cloud', 'bank', 'teach'];
const caseIcons: IconName[] = ['money', 'headset', 'drop'];
const stepIcons: IconName[] = ['phone', 'file', 'check', 'code'];
const backgroundIcons: IconName[] = ['bank', 'teach', 'degree', 'code'];

const pageUrl = `${profile.siteUrl}/${lang === 'fr' ? '?lang=fr' : ''}`;
const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject)}`;

function Arrow() {
  return <Icon name="up"/>;
}
function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> {label}</p><h2>{title}</h2></div>{children && <p className="section-intro">{children}</p>}</div>;
}
function Modal({ title, onClose, children, className = '' }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { dialog?.close(); document.body.style.overflow = oldOverflow; previous?.focus(); };
  }, []);
  return <dialog ref={ref} className={`modal ${className}`} aria-labelledby="modal-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) onClose(); } }}>
    <div className="modal-top"><span className="eyebrow">{profile.brand}</span><button className="icon-button" onClick={onClose} aria-label={t.share.close}><Icon name="close"/></button></div>
    <h2 id="modal-title">{title}</h2>{children}
  </dialog>;
}
function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow">{steps.map((step, i) => <li key={step} style={{ '--i': i } as CSSProperties}>{step}{i < steps.length - 1 && <Icon name="next"/>}</li>)}</ol>;
}
function ProjectPanel({ project, onClose }: { project: Project; onClose: () => void }) {
  return <Modal title={project.name} onClose={onClose}>
    <p className="project-lead">{project.text}</p>
    {project.video ? <Clip src={project.video} poster={project.image} label={project.name}/> : <LaraDemo/>}
    <h3>{t.exploring.how}</h3><Flow steps={project.flow}/>
    <h3>{t.exploring.main}</h3><ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
    <div className="contact-actions">{project.url && <a className="button primary" href={project.url} target="_blank" rel="noopener noreferrer">{t.exploring.visit} <Arrow/></a>}<a className="button secondary" href={`mailto:${profile.email}?subject=${encodeURIComponent(project.name)}`}>{t.exploring.discuss} <Arrow/></a></div>
  </Modal>;
}
function EmailList() {
  const [status, setStatus] = useState('');
  async function copy(email: string) {
    try { await navigator.clipboard.writeText(email); setStatus(t.contact.copied); } catch { setStatus(t.contact.copyFail); }
  }
  return <div className="email-list">{[profile.email, profile.email2].map(email => <div key={email}><a className="email-link" href={`mailto:${email}?subject=${encodeURIComponent(t.contact.subject)}`}>{email}</a><button className="copy-button" onClick={() => copy(email)} aria-label={`${t.contact.copy} ${email}`}><Icon name="copy"/>{t.contact.copy}</button></div>)}<p className="status" role="status">{status}</p></div>;
}
function SharePanel({ onClose }: { onClose: () => void }) {
  const [qr, setQr] = useState('');
  const [status, setStatus] = useState('');
  const [qrError, setQrError] = useState(false);
  useEffect(() => {
    let active = true;
    import('qrcode').then(module => module.toDataURL(pageUrl, { width: 600, margin: 3, errorCorrectionLevel: 'M', color: { dark: '#101211', light: '#ffffff' } })).then(data => { if (active) setQr(data); }).catch(() => { if (active) setQrError(true); });
    return () => { active = false; };
  }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(pageUrl); setStatus(t.share.copied); } catch { setStatus(t.share.copyFail); }
  }
  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: `${profile.brand} — ${profile.name}`, text: t.role, url: pageUrl });
      setStatus(t.share.shared);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') setStatus(t.share.cancelled); else await copy();
    }
  }
  function saveContact() {
    const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
    const card = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Ben Mahmoud;Aziz;;;', `FN:${escape(profile.name)}`, `TITLE:${escape(t.role)}`, `EMAIL;TYPE=PREF:${escape(profile.email)}`, `EMAIL:${escape(profile.email2)}`, `URL:${escape(pageUrl)}`, 'END:VCARD'].join('\r\n');
    const href = URL.createObjectURL(new Blob([card], { type: 'text/vcard;charset=utf-8' }));
    const link = document.createElement('a'); link.href = href; link.download = 'Aziz-Ben-Mahmoud.vcf'; link.click(); setTimeout(() => URL.revokeObjectURL(href), 1000); setStatus(t.share.saved);
  }
  return <Modal title={t.share.title} onClose={onClose} className="share-modal">
    <p>{t.share.text}</p>
    <div className="qr-frame">{qr ? <img src={qr} width="240" height="240" alt={t.share.qrAlt}/> : <p>{qrError ? t.share.qrError : t.share.qrWait}</p>}</div>
    <label className="url-label" htmlFor="share-url">{t.share.label}</label><input id="share-url" className="share-url" value={pageUrl} readOnly onFocus={e => e.target.select()}/>
    <div className="share-actions"><button className="button primary" onClick={copy}>{t.share.copy} <Icon name="copy"/></button><button className="button secondary" onClick={share}>{t.share.share} <Icon name="share"/></button></div>
    <button className="button contact-card" onClick={saveContact}>{t.share.save} <Icon name="card"/></button>
    <p className="status" role="status">{status}</p><a className="text-link" href={mailto}>{t.share.email} <Arrow/></a>
  </Modal>;
}
// The hero document leans a little toward the pointer
function tilt(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - .5) * 14}deg`);
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - box.top) / box.height - .5) * -10}deg`);
}
export default function App() {
  const [sharing, setSharing] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const demoLink = <a className="text-link demo-link" href={lang === 'fr' ? './invoice-demo/?lang=fr' : './invoice-demo/'}>{t.demo} <Icon name="next"/></a>;
  const cvLink = <a className="button secondary" href={t.cvFile} download>{t.cv} <Icon name="download"/></a>;
  return <>
    <a className="skip-link" href="#main">{t.nav.skip}</a>
    <header className="site-header wrap"><a className="brand" href="#home" aria-label={profile.brand}><img className="brand-logo" src="./assets/abm-logo.svg" alt="" width="60" height="30"/>{profile.brand}<span className="brand-dot">.</span></a>
      <nav aria-label="Main"><a href="#services">{t.nav.services}</a><a href="#work">{t.nav.work}</a><a href="#projects">{t.nav.projects}</a><a href="#about">{t.nav.about}</a><a href="#contact">{t.nav.contact}</a></nav>
      <div className="header-actions"><ThemeToggle/><a className="lang-link" href={lang === 'fr' ? './' : './?lang=fr'} hrefLang={lang === 'fr' ? 'en' : 'fr'} lang={lang === 'fr' ? 'en' : 'fr'}>{lang === 'fr' ? 'English' : 'Français'}</a>
        <button className="header-share" onClick={() => setSharing(true)}>{t.nav.share} <Icon name="share"/></button></div>
    </header>
    <main id="main">
      <section id="home" className="hero wrap">
        <div className="hero-copy"><p className="eyebrow location"><span className="location-dot"/> {t.location} <span className="hero-year">/ {t.remote}</span></p>
          <p className="hero-name">{profile.name}</p><p className="hero-role">{t.role}</p>
          <h1>{t.headline[0]}<em>{t.headline[1]}</em><span className="accent">{t.headline[2]}</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions"><a className="button primary" href="#contact">{t.cta} <Arrow/></a>{cvLink}{demoLink}</div>
        </div>
        <div className="hero-identity" aria-hidden="true" onPointerMove={tilt} onPointerLeave={e => { e.currentTarget.style.cssText = ''; }}><span className="identity-top">AZIZ / BEN MAHMOUD</span>
          <ScanDemo/><div className="identity-bottom"><span>{t.caption}</span><span>{t.scan.note}</span></div>
        </div>
        <div className="hero-strip"><span>{t.strip}</span><span>Web <span aria-hidden="true">/</span> {lang === 'fr' ? 'IA' : 'AI'} <span aria-hidden="true">/</span> Cloud <span aria-hidden="true">/</span> FinTech</span></div>
      </section>
      <section id="services" className="page-section wrap">
        <SectionHeading number="01" label={t.services.label} title={t.services.title}>{t.services.intro}</SectionHeading>
        <div className="service-list">{t.services.items.map((item, i) => <article key={item.name}><Icon name={serviceIcons[i]}/><div><h3>{item.name}</h3><p>{item.text}</p><span className="tags">{item.tags}</span>{serviceIcons[i] === 'file' && <p className="service-demo">{demoLink}<br/><a className="text-link demo-link" href={lang === 'fr' ? './payment-demo/?lang=fr' : './payment-demo/'}>{t.payDemo} <Icon name="next"/></a></p>}{serviceIcons[i] === 'robot' && <p className="service-demo"><a className="text-link demo-link" href={lang === 'fr' ? './support-demo/?lang=fr' : './support-demo/'}>{t.supportDemo} <Icon name="next"/></a></p>}</div></article>)}</div>
      </section>
      <section id="work" className="page-section wrap">
        <SectionHeading number="02" label={t.cases.label} title={t.cases.title}>{t.cases.intro}</SectionHeading>
        <div>{t.cases.items.map((item, index) => <article className="case-row" key={item.company}>
          <div className="case-company"><Icon name={caseIcons[index]}/><h3>{item.company}</h3><p>{item.kind}</p><p>{item.role}<br/>{item.date}</p></div>
          <div className="case-copy"><h4>{item.title}</h4><Flow steps={item.flow}/><dl><dt>{t.cases.problem}</dt><dd>{item.problem}</dd><dt>{t.cases.built}</dt><dd>{item.built}</dd><dt>{t.cases.result}</dt><dd className="case-result">{item.result}</dd></dl>{item.voice && <figure className="case-voice"><blockquote>{item.voice.quote}</blockquote><figcaption>{item.voice.by}</figcaption></figure>}</div>
        </article>)}</div>
      </section>
      <section id="steps" className="page-section wrap"><SectionHeading number="03" label={t.steps.label} title={t.steps.title}>{t.steps.intro}</SectionHeading>
        <ol className="steps">{t.steps.items.map((item, i) => <li key={item.name}><Icon name={stepIcons[i]}/><div><h3><span aria-hidden="true">{i + 1}.</span> {item.name}</h3><p>{item.text}</p></div></li>)}</ol>
      </section>
      <section id="projects" className="page-section wrap"><SectionHeading number="04" label={t.exploring.label} title={t.exploring.title}>{t.exploring.intro}</SectionHeading>
        <div className="project-grid">{t.exploring.items.map(item => <article className={`project-card${item.video ? '' : ' wide'}`} key={item.name}>
          <div className="project-visual">{item.video ? <Clip src={item.video} poster={item.image} label={item.alt}/> : <LaraDemo/>}</div>
          <div className="project-copy"><div className="project-top"><h3>{item.name}</h3><span className="tags">{item.tag}</span></div><p>{item.text}</p>
            <div className="project-links">{item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.exploring.visit}: ${item.name}`}>{t.exploring.visit} <Arrow/></a>}<button onClick={() => setProject(item)} aria-label={`${t.exploring.details}: ${item.name}`}>{t.exploring.details} <Icon name="expand"/></button></div></div>
        </article>)}</div>
      </section>
      <section id="background" className="page-section wrap"><SectionHeading number="05" label={t.background.label} title={t.background.title}/>
        <div className="background-grid">{t.background.items.map((item, i) => <article key={item.name}><Icon name={backgroundIcons[i]}/><h3>{item.name}</h3><p className="degree">{item.role}</p><p>{item.text}</p><span className="tags">{item.date}</span>{item.voice && <figure className="case-voice"><blockquote>{item.voice.quote}</blockquote><figcaption>{item.voice.by}</figcaption></figure>}</article>)}</div>
      </section>
      <section id="about" className="about-section wrap"><SectionHeading number="06" label={t.about.label} title={t.about.title}/>
        <div className="philosophy"><span className="quote-mark" aria-hidden="true">“</span><blockquote>{t.about.quote}</blockquote><p>{t.about.note}</p></div>
        <div className="skills"><h3>{t.about.skillsTitle}</h3><dl>{t.about.skills.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl><a className="text-link" href={profile.ibm} target="_blank" rel="noopener noreferrer">{t.about.credential} <Arrow/></a></div>
      </section>
      <section id="contact" className="contact-section wrap"><div className="contact-panel"><p className="eyebrow">07 / {t.contact.label}</p><h2>{t.contact.title[0]}<br/>{t.contact.title[1]}<em>{t.contact.title[2]}</em></h2><p>{t.contact.text}</p><div className="contact-actions"><a className="button primary" href={mailto}>{t.contact.button} <Icon name="mail"/></a>{cvLink}<button className="button secondary" onClick={() => setSharing(true)}>{t.contact.card} <Icon name="card"/></button></div><EmailList/></div>
        <div className="social-row"><span>{t.contact.elsewhere}</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin"/> LinkedIn</a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github"/> GitHub</a><a href="#home">{t.nav.top} <Icon name="top"/></a></div>
      </section>
    </main><footer className="wrap site-footer"><span>© 2026 {profile.brand}</span><span>{t.footer}</span></footer>
    <nav className="mobile-nav" aria-label="Quick"><a href="#services"><Icon name="squares"/>{t.nav.services}</a><a href="#work"><Icon name="work"/>{t.nav.work}</a><a href="#contact"><Icon name="mail"/>{t.nav.contact}</a><button onClick={() => setSharing(true)}><Icon name="share"/>{t.nav.shareShort}</button></nav>
    {project && <ProjectPanel project={project} onClose={() => setProject(null)}/>}
    {sharing && <SharePanel onClose={() => setSharing(false)}/>}
  </>;
}
