import type { Payment } from './engine.ts';
// Everything here is invented. The PDFs come from scripts/make-samples.py.
export const samples = [
  { id: 'lumenor', name: 'Atelier Lumenor', total: 1776 }, { id: 'kelvaro', name: 'Transports Kelvaro', total: 1240 },
  { id: 'oribel', name: 'Papeterie Oribel', total: 318 }, { id: 'vandrelle', name: 'Studio Vandrelle', total: 2400 }
] as const;
export const payments: Payment[] = [
  { id: 'b1', date: '2026-12-22', label: 'VIR ATELIER LUMENOR F-2026-014', amount: 1776 },
  { id: 'b2', date: '2026-12-18', label: 'VIR TRANSPORTS KELVARO TK-5520', amount: 1240 },
  { id: 'b3', date: '2026-12-15', label: 'VIR STUDIO VANDRELLE INV-207 ACOMPTE', amount: 1500 },
  { id: 'b4', date: '2026-12-02', label: 'PRLV LOYER BUREAU', amount: 1240 },
  { id: 'b5', date: '2026-11-03', label: 'VIR PAPETERIE ORIBEL P-881', amount: 318 }
];
export const known = [{ supplier: 'Papeterie Oribel', number: 'P-881' }];
