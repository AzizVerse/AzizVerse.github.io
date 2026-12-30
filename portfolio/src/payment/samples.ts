import type { Cell } from './engine.ts';
// Everything here is invented: the companies, the invoices and the bank statement.
export const invoiceSheet: Cell[][] = [
  ['Numéro de facture', 'Client', 'Échéance', 'Total TTC (€)'],
  ['F-2026-041', 'Boulangerie Marvelin', '05/12/2026', '480,00'], ['F-2026-042', 'Garage Tessoro', '10/12/2026', '1250,00'],
  ['F-2026-043', 'Fleurs Ondelia', '12/12/2026', '216,50'], ['F-2026-044', 'Cabinet Rivemont', '15/12/2026', '930,00'],
  ['F-2026-045', 'Menuiserie Caldrec', '16/12/2026', '640,00'], ['F-2026-046', 'Menuiserie Caldrec', '23/12/2026', '310,00'],
  ['F-2026-047', 'Hôtel Belorme', '20/12/2026', '1480,00'], ['F-2026-048', 'Studio Palverne', '15/01/2027', '720,00'],
  ['F-2026-049', 'Épicerie Sandrelle', '18/12/2026', '154,00'], ['F-2026-050', 'Atelier Norvane', '19/12/2026', '396,00']
];
export const bankSheet: Cell[][] = [
  ['Date', 'Libellé', 'Montant (€)'],
  ['03/12/2026', 'VIR MARVELIN F-2026-041', '480,00'], ['04/12/2026', 'PRLV LOYER BUREAU', '-1100,00'],
  ['09/12/2026', 'VIR GARAGE TESSORO F2026-042 ACOMPTE', '800,00'], ['11/12/2026', 'VIR SARL FLEURS ONDELIA', '216,50'],
  ['16/12/2026', 'VIR MENUISERIE CALDREC', '950,00'], ['17/12/2026', 'VIR MME A LORVEC', '154,00'],
  ['18/12/2026', 'VIR ATELIER NORVANE F-2026-050', '396,00'], ['21/12/2026', 'VIR HOTEL BELORME', '1465,00'],
  ['22/12/2026', 'VIR ATELIER NORVANE F-2026-050', '396,00'], ['23/12/2026', 'REMBOURSEMENT ASSURANCE', '89,90'],
  ['29/12/2026', 'FRAIS BANCAIRES', '-12,50']
];
