import { useEffect, useRef, useState } from 'react';
import { t } from './content';
import { Icon } from './icons';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// A short silent recording. It plays only while on screen, and never by itself when motion is reduced.
export function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(calm());
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !stopped.current) void video.play().catch(() => {}); else video.pause();
    }, { threshold: .35 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);
  function toggle() {
    const video = ref.current!;
    stopped.current = !video.paused;
    if (video.paused) void video.play().catch(() => {}); else video.pause();
  }
  return <div className="clip"><video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
    <button className="clip-toggle" type="button" onClick={toggle} aria-label={`${playing ? t.exploring.pause : t.exploring.play}: ${label}`}><Icon name={playing ? 'pause' : 'play'}/></button></div>;
}

const STATES = ['listening', 'thinking', 'speaking'] as const;
type State = (typeof STATES)[number];
// Recordings of Lara's own face in each state; the conversation is a sample.
export function LaraDemo() {
  const l = t.lara;
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<Partial<Record<State, HTMLVideoElement | null>>>({});
  const timers = useRef<number[]>([]);
  const [state, setState] = useState<State>('listening');
  const [asked, setAsked] = useState(-1);
  const [said, setSaid] = useState('');
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 });
    seen.observe(root.current!);
    const pending = timers.current;
    return () => { seen.disconnect(); pending.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    STATES.forEach(name => { const video = videos.current[name]; if (!video) return; if (visible && name === state && !calm()) void video.play().catch(() => {}); else video.pause(); });
  }, [state, visible]);
  function ask(index: number) {
    timers.current.forEach(clearTimeout); timers.current.length = 0;
    const words = l.talk[index].answer.split(' '), later = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
    setAsked(index); setSaid(''); setState('listening');
    later(900, () => setState('thinking'));
    later(2700, () => setState('speaking'));
    words.forEach((_, i) => later(2900 + i * 190, () => setSaid(words.slice(0, i + 1).join(' '))));
    later(3500 + words.length * 190, () => setState('listening'));
  }
  return <div className="lara" ref={root}>
    <div className="lara-face" data-state={state}>
      <img src="./projects/lara.webp" alt={l.alt} loading="lazy"/>
      {STATES.map(name => <video key={name} ref={node => { videos.current[name] = node; }} src={visible || asked >= 0 ? `./projects/lara-${name}.mp4` : undefined} className={state === name ? 'on' : ''} muted loop playsInline preload="auto" aria-hidden="true"/>)}
      <span className="lara-state"><i/>{l.states[state]}</span>
      <p className="lara-said" aria-hidden="true">{said}</p>
      <p className="sr-only" role="status">{asked >= 0 && state === 'speaking' ? l.talk[asked].answer : ''}</p>
    </div>
    <div className="lara-ask"><p>{l.ask}</p>{l.talk.map((item, i) => <button key={item.question} type="button" onClick={() => ask(i)} aria-pressed={asked === i}><Icon name="mic"/>{item.question}</button>)}<small>{l.note}</small></div>
  </div>;
}

// What I automate most often, as a loop: a document is read, the data comes out, the payment is matched.
export function ScanDemo() {
  const s = t.scan;
  return <div className="scan"><div className="scan-doc"><strong>{s.doc}</strong><i/><i/><span>{s.fields[0][1]}</span><i/><span>{s.fields[1][1]}</span><i/><i/><span>{s.fields[2][1]}</span><b/></div>
    <ul>{s.fields.map(([name, value]) => <li key={name}><small>{name}</small>{value}</li>)}<li className="scan-ok"><Icon name="check"/>{s.matched}</li></ul></div>;
}
