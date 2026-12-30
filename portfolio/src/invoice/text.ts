import { lang } from '../content';
import type { Check, FieldName, Match } from './engine.ts';
type Fmt = (n: number) => string;
const en = {
  pageTitle: 'Invoice check demo | Aziz BM', back: 'Back to portfolio', skip: 'Skip to the demo',
  title: 'Check an invoice before you pay it.',
  intro: 'Pick a sample or open your own PDF. The page reads the invoice, checks the maths and looks for the bank payment.',
  samples: 'Invented sample invoices', open: 'Open your own PDF', drop: 'Drop the PDF to check it',
  privacy: 'Your PDF stays in this browser. It is never uploaded.',
  reading: 'Reading the invoice', page: (name: string) => `First page of the invoice: ${name}`,
  details: 'What it read', checksTitle: 'What it checked', bank: 'Bank payments', bankNote: 'Invented bank statement', other: 'Match a whole bank statement', csv: 'Download as CSV',
  notFound: 'Not found', show: 'Show on the invoice',
  fields: { supplier: 'Supplier', number: 'Invoice number', date: 'Invoice date', due: 'Due date', vatId: 'VAT number', net: 'Total before VAT', vat: 'VAT', total: 'Total to pay', iban: 'IBAN' } as Record<FieldName, string>,
  verdict: {
    ok: 'Nothing wrong found', okText: 'The maths is right and the payment matches.', okTextNoPay: 'The maths is right. No payment in the sample bank statement matches.',
    duplicate: 'Do not pay this one again', duplicateText: 'This number from this supplier is already recorded.',
    vat: (gap: string, high: boolean) => `VAT is ${gap} too ${high ? 'high' : 'low'}`, sum: (gap: string) => `The totals are off by ${gap}`,
    expected: (want: string, got: string) => `Expected ${want}, the invoice says ${got}.`,
    badId: 'Check the bank or VAT number', badIdText: 'One of them fails its own control digits. It may be a typing error.',
    partial: (gap: string) => `${gap} still to pay`, over: (gap: string) => `Paid ${gap} too much`, missing: 'Some details are missing', missingText: (list: string) => `Not found: ${list}.`,
    unsure: 'Not enough to decide', unsureText: 'I could not read enough amounts to check the maths. This layout needs its own rules.'
  },
  check: {
    lines: 'Line amounts add up', vat: 'VAT is calculated correctly', total: 'Total is correct', missing: 'Key details are present', vatId: 'VAT number is well formed', iban: 'IBAN is well formed', duplicate: 'Not already recorded'
  } as Record<Check['id'], string>,
  states: { ok: 'Passed', bad: 'Failed', warn: 'To check', skip: 'Not checked' } as Record<Check['state'], string>,
  match: {
    exact: 'Payment found: same reference and amount.', likely: 'Likely payment: same supplier and amount, no reference.', none: 'No matching payment in this sample statement.'
  } as Record<'exact' | 'likely' | 'none', string>,
  gap: (kind: Match['kind'], paid: string, gap: string) => kind === 'partial' ? `${paid} paid, ${gap} left.` : `${paid} paid, ${gap} more than the invoice.`,
  errors: {
    type: 'This is not a PDF. Choose a PDF invoice.', size: 'This file is over 10 MB. Choose a smaller PDF.', locked: 'This PDF has a password. Save a copy without it and try again.',
    scan: 'This PDF is a scan, so it has no text to read. In a client project I add text recognition for scans.', broken: 'This PDF could not be opened. Try another copy.'
  },
  limits: 'What this demo does not do', limitsText: 'It uses fixed rules, so it reads digital invoices in French or English with common layouts, and it can miss a detail. Always compare with the original.',
  project: 'Want this for your own invoices?', projectText: 'I can add scanned documents, your suppliers and your accounting software, with a person approving each payment.',
  cta: 'Email me', subject: 'Invoice automation', locale: 'en-GB'
};
const fr: typeof en = {
  pageTitle: 'Démo de contrôle de factures | Aziz BM', back: 'Retour au portfolio', skip: 'Aller à la démo',
  title: 'Contrôlez une facture avant de la payer.',
  intro: 'Choisissez un exemple ou ouvrez votre propre PDF. La page lit la facture, vérifie les calculs et cherche le paiement bancaire.',
  samples: 'Exemples de factures fictives', open: 'Ouvrir votre PDF', drop: 'Déposez le PDF pour le contrôler',
  privacy: 'Votre PDF reste dans ce navigateur. Il n’est jamais envoyé.',
  reading: 'Lecture de la facture', page: name => `Première page de la facture : ${name}`,
  details: 'Données lues', checksTitle: 'Contrôles', bank: 'Paiements bancaires', bankNote: 'Relevé bancaire fictif', other: 'Rapprocher tout un relevé bancaire', csv: 'Télécharger en CSV',
  notFound: 'Non trouvé', show: 'Voir sur la facture',
  fields: { supplier: 'Fournisseur', number: 'Numéro de facture', date: 'Date de facture', due: 'Échéance', vatId: 'Numéro de TVA', net: 'Total HT', vat: 'TVA', total: 'Total TTC', iban: 'IBAN' },
  verdict: {
    ok: 'Aucune erreur trouvée', okText: 'Les calculs sont justes et le paiement correspond.', okTextNoPay: 'Les calculs sont justes. Aucun paiement du relevé fictif ne correspond.',
    duplicate: 'Ne payez pas cette facture deux fois', duplicateText: 'Ce numéro est déjà enregistré pour ce fournisseur.',
    vat: (gap, high) => `TVA trop ${high ? 'élevée' : 'basse'} de ${gap}`, sum: gap => `Écart de ${gap} dans les totaux`,
    expected: (want, got) => `Montant attendu : ${want}. Montant sur la facture : ${got}.`,
    badId: 'Vérifiez l’IBAN ou le numéro de TVA', badIdText: 'La clé de contrôle de l’un des deux est fausse. C’est peut-être une faute de frappe.',
    partial: gap => `Reste à payer : ${gap}`, over: gap => `Trop-payé de ${gap}`, missing: 'Il manque des informations', missingText: list => `Non trouvé : ${list}.`,
    unsure: 'Pas assez d’éléments pour conclure', unsureText: 'Je n’ai pas pu lire assez de montants pour vérifier les calculs. Ce modèle demande ses propres règles.'
  },
  check: { lines: 'La somme des lignes est juste', vat: 'Le calcul de la TVA est juste', total: 'Le total est juste', missing: 'Les informations clés sont présentes', vatId: 'Le numéro de TVA est valide en format', iban: 'L’IBAN est valide en format', duplicate: 'Pas encore enregistrée' },
  states: { ok: 'Validé', bad: 'Erreur', warn: 'À vérifier', skip: 'Non contrôlé' },
  match: { exact: 'Paiement trouvé : même référence et même montant.', likely: 'Paiement probable : même fournisseur et même montant, sans référence.', none: 'Aucun paiement correspondant dans ce relevé fictif.' },
  gap: (kind, paid, gap) => kind === 'partial' ? `${paid} payés, reste ${gap}.` : `${paid} payés, soit ${gap} de plus que la facture.`,
  errors: {
    type: 'Ce fichier n’est pas un PDF. Choisissez une facture en PDF.', size: 'Ce fichier dépasse 10 Mo. Choisissez un PDF plus léger.', locked: 'Ce PDF a un mot de passe. Enregistrez une copie sans mot de passe et réessayez.',
    scan: 'Ce PDF est un scan, il ne contient pas de texte à lire. Dans un projet client, j’ajoute la reconnaissance de texte.', broken: 'Impossible d’ouvrir ce PDF. Essayez une autre copie.'
  },
  limits: 'Les limites de cette démo', limitsText: 'Elle utilise des règles fixes : elle lit les factures numériques en français ou en anglais avec une mise en page courante, et peut manquer une information. Comparez toujours avec l’original.',
  project: 'Vous voulez cet outil pour vos factures ?', projectText: 'Je peux ajouter les documents scannés, vos fournisseurs et votre logiciel comptable, avec une personne qui valide chaque paiement.',
  cta: 'Écrivez-moi', subject: 'Automatisation des factures', locale: 'fr-FR'
};
export const text = lang === 'fr' ? fr : en;
export const amount = (currency: string): Fmt => n => new Intl.NumberFormat(text.locale, { style: 'currency', currency }).format(n);
export const date = (iso: string) => new Intl.DateTimeFormat(text.locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
