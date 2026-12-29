import { useState } from 'react';
import { lang } from './content';
import { Icon } from './icons';

// The inline script in both HTML pages applies a saved dark choice before the first paint.
export function ThemeToggle() {
  const root = document.documentElement;
  const [dark, setDark] = useState(root.dataset.theme === 'dark');
  function toggle() {
    const next = !dark;
    if (next) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', next ? '#101211' : '#faf9f5');
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* storage blocked: the choice lasts for this page */ }
    setDark(next);
  }
  const label = lang === 'fr' ? (dark ? 'Passer au thème clair' : 'Passer au thème sombre') : (dark ? 'Switch to light theme' : 'Switch to dark theme');
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}><Icon name={dark ? 'sun' : 'moon'}/></button>;
}
