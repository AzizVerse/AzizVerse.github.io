import { lang } from '../content';
import type { Reason, Status } from './engine.ts';
import type { Failure } from './read.ts';
export type Slot = 'invoices' | 'bank';
const en = {
  pageTitle: 'Payment matching demo | Aziz BM', back: 'Back to portfolio', skip: 'Skip to the demo',
  title: 'See who paid, and who still owes you.',
  intro: 'Give it a bank statement and a list of unpaid invoices. It matches them, and asks you when it is not sure.',
  example: 'Invented example', exampleSmall: '10 invoices, 11 bank lines', getFiles: 'Download the example files',
  open: { invoices: 'Open your invoice list', bank: 'Open your bank statement' } as Record<Slot, string>, exampleFile: { invoices: 'example-invoices.csv', bank: 'example-bank-statement.csv' } as Record<Slot, string>,
  privacy: 'Excel (.xlsx) or CSV. Your files stay in this browser. They are never uploaded.',
  next: { invoices: 'Now open your invoice list.', bank: 'Now open your bank statement.' } as Record<Slot, string>,
  need: (n: number) => n === 1 ? '1 invoice needs you' : `${n} invoices need you`, clear: 'Nothing needs you',
  rest: (n: number, day: string) => `${n} paid or not due yet, on ${day}, the last date in the statement.`,
  skipped: (n: number) => n === 1 ? '1 line had no usable amount, number or date, so it was left out.' : `${n} lines had no usable amount, number or date, so they were left out.`,
  invoices: 'Invoices', filter: 'Show invoices by status', all: 'All', csv: 'Download the result', csvFile: 'payment-matching.csv',
  status: { check: 'To check', over: 'Paid too much', part: 'Part paid', late: 'Late', open: 'Not due yet', paid: 'Paid' } as Record<Status, string>,
  due: (d: string) => `Due ${d}`, noDue: 'No due date', left: (a: string) => `${a} left`, extra: (a: string) => `${a} too much`,
  reason: {
    manual: 'Chosen by you', ref: 'Same invoice number', client: 'Same client and amount', several: 'Same client and amount, but more than one invoice fits', sum: 'Same client, and the amount equals these invoices together',
    differs: 'Same client, but the amount is different', amount: 'Same amount, but the client name is not in the bank line'
  } as Record<Reason, string>,
  confirm: 'Confirm', remove: 'Not this one', forInvoice: (label: string, n: string) => `${label}, invoice ${n}`,
  loose: 'Payments without an invoice', looseText: 'Money received that matches nothing in your list. Choose an invoice if you know it.', noLoose: 'Every payment received has an invoice.',
  choose: 'Choose an invoice', chooseFor: (label: string) => `Invoice for: ${label}`,
  columns: ['Invoice', 'Client', 'Due date', 'Total', 'Received', 'Left', 'Status', 'Bank line'],
  errors: {
    size: 'This file is over 5 MB. Export a shorter period.', type: 'This is not an Excel or CSV file.', old: 'This is an old .xls file. Open it in Excel and save it as .xlsx.', broken: 'This file could not be opened. Try another copy.', rows: 'This demo reads up to 2,000 lines. Export a shorter period.',
    columns: { invoices: 'I need columns named invoice number, client and total. Due date is optional.', bank: 'I need columns named date, description and amount (or credit and debit).' }
  } as Record<Exclude<Failure, 'columns'>, string> & { columns: Record<Slot, string> },
  limits: 'What this demo does not do', limitsText: 'It uses fixed rules, not AI. It reads day/month/year dates, and shows euros when the file names no currency. A payment that covers a refund or a foreign currency needs a person.',
  other: 'Check one invoice PDF', project: 'Want this for your own accounts?', projectText: 'I can connect it to your bank export and your accounting software, and adapt the rules to how your clients really pay.',
  cta: 'Email me', subject: 'Payment matching', locale: 'en-GB'
};
const fr: typeof en = {
  pageTitle: 'Démo de rapprochement des paiements | Aziz BM', back: 'Retour au portfolio', skip: 'Aller à la démo',
  title: 'Voyez qui a payé, et qui vous doit encore.',
  intro: 'Donnez un relevé bancaire et une liste de factures impayées. L’outil les rapproche, et vous demande quand il n’est pas sûr.',
  example: 'Exemple fictif', exampleSmall: '10 factures, 11 lignes bancaires', getFiles: 'Télécharger les fichiers d’exemple',
  open: { invoices: 'Ouvrir vos factures', bank: 'Ouvrir votre relevé' }, exampleFile: { invoices: 'exemple-factures.csv', bank: 'exemple-releve.csv' },
  privacy: 'Excel (.xlsx) ou CSV. Vos fichiers restent dans ce navigateur. Ils ne sont jamais envoyés.',
  next: { invoices: 'Ouvrez maintenant votre liste de factures.', bank: 'Ouvrez maintenant votre relevé bancaire.' },
  need: n => n === 1 ? '1 facture demande votre attention' : `${n} factures demandent votre attention`, clear: 'Rien à traiter',
  rest: (n, day) => `${n} payées ou pas encore échues, au ${day}, dernière date du relevé.`,
  skipped: n => n === 1 ? '1 ligne sans montant, numéro ou date lisible a été ignorée.' : `${n} lignes sans montant, numéro ou date lisible ont été ignorées.`,
  invoices: 'Factures', filter: 'Afficher les factures par statut', all: 'Toutes', csv: 'Télécharger le résultat', csvFile: 'rapprochement.csv',
  status: { check: 'À vérifier', over: 'Trop-payé', part: 'Payée en partie', late: 'En retard', open: 'Pas encore échue', paid: 'Payée' },
  due: d => `Échéance ${d}`, noDue: 'Sans échéance', left: a => `Reste ${a}`, extra: a => `${a} en trop`,
  reason: {
    manual: 'Choisi par vous', ref: 'Même numéro de facture', client: 'Même client et même montant', several: 'Même client et même montant, mais plusieurs factures possibles', sum: 'Même client, et le montant correspond à ces factures réunies',
    differs: 'Même client, mais le montant est différent', amount: 'Même montant, mais le nom du client n’est pas sur la ligne bancaire'
  },
  confirm: 'Confirmer', remove: 'Pas celle-ci', forInvoice: (label, n) => `${label}, facture ${n}`,
  loose: 'Paiements sans facture', looseText: 'Argent reçu qui ne correspond à rien dans votre liste. Choisissez une facture si vous la connaissez.', noLoose: 'Chaque paiement reçu a une facture.',
  choose: 'Choisir une facture', chooseFor: label => `Facture pour : ${label}`,
  columns: ['Facture', 'Client', 'Échéance', 'Total', 'Reçu', 'Reste', 'Statut', 'Ligne bancaire'],
  errors: {
    size: 'Ce fichier dépasse 5 Mo. Exportez une période plus courte.', type: 'Ce n’est pas un fichier Excel ou CSV.', old: 'C’est un ancien fichier .xls. Ouvrez-le dans Excel et enregistrez-le en .xlsx.', broken: 'Impossible d’ouvrir ce fichier. Essayez une autre copie.', rows: 'Cette démo lit jusqu’à 2 000 lignes. Exportez une période plus courte.',
    columns: { invoices: 'Il me faut des colonnes nommées numéro de facture, client et total. L’échéance est facultative.', bank: 'Il me faut des colonnes nommées date, libellé et montant (ou crédit et débit).' }
  },
  limits: 'Les limites de cette démo', limitsText: 'Elle utilise des règles fixes, pas d’IA. Elle lit les dates en jour/mois/année et affiche des euros si le fichier n’indique pas de devise. Un remboursement ou un paiement en devise étrangère demande une personne.',
  other: 'Contrôler une facture en PDF', project: 'Vous voulez cet outil pour vos comptes ?', projectText: 'Je peux le relier à votre export bancaire et à votre logiciel comptable, et adapter les règles à la façon dont vos clients paient vraiment.',
  cta: 'Écrivez-moi', subject: 'Rapprochement des paiements', locale: 'fr-FR'
};
export const text = lang === 'fr' ? fr : en;
export { amount, date } from '../invoice/text.ts';
