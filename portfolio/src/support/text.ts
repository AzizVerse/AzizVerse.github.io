import { lang } from '../content';
import * as data from './data.ts';
import type { Priority, Topic } from './engine.ts';
const en = {
  pageTitle: 'Support assistant demo | Aziz BM', back: 'Back to portfolio', skip: 'Skip to the demo',
  title: 'Find the right answer. Let a person send it.',
  intro: 'Pick a support ticket. The page finds the right help article and drafts a reply. You decide what happens next.',
  honest: 'No live AI model here: fixed rules and word search, in your browser. Tassalto, a coffee machine shop, is invented. So are its customers, tickets and articles.',
  inbox: 'Invented tickets', own: 'Or write your own question', ownHint: 'In English, about an order, a return, an invoice, an account or a machine.', placeholder: 'My machine is leaking. What should I do?',
  find: 'Find an answer', privacy: 'What you type stays in this browser.', you: 'You', yours: 'Your question',
  ready: 'A draft is ready. It waits for a person.', none: 'No article is a good enough match. A person must answer.',
  sort: 'Category and priority', category: 'Category', priority: 'Priority',
  topics: { delivery: 'Delivery', returns: 'Returns and refunds', billing: 'Invoices and payment', account: 'Account', product: 'Product help' } as Record<Topic, string>, other: 'Other',
  priorities: { high: 'High', normal: 'Normal', low: 'Low' } as Record<Priority, string>,
  because: (words: string[]) => `Because of: ${words.join(', ')}`, noTopic: 'No category word found', noPriority: 'No urgent word found',
  search: 'Best passages found', best: 'Used for the draft', weak: 'Too weak to use', shared: (words: string[]) => `Words in common: ${words.join(', ')}`,
  nothing: 'No article shares a useful word with this question.', read: 'Read the full article', words: 'Search words',
  draft: 'Draft reply', source: 'Source:', noDraft: 'No draft was written. A guess could give the customer a wrong answer.',
  hello: (name: string) => name ? `Hello ${name},` : 'Hello,',
  reply: (hello: string, passage: string, title: string) => `${hello}\n\nThank you for your message.\n\n${passage}\n\nThis comes from our help article “${title}”.\n\nIf this does not solve it, reply to this message.\n\nTassalto customer support`,
  person: 'A person decides', edit: 'You can change the text before you decide.', approve: 'Approve', reject: 'Reject', change: 'Change my decision',
  approved: 'Approved. Nothing was really sent, this is a demo.', rejected: 'Rejected. The draft is dropped and a person would write the reply. Nothing was sent.',
  handover: 'This ticket goes to a person, with its category and priority. In this demo, nothing is really sent.',
  articles: 'The invented help articles', articlesText: 'The search only knows these articles.',
  limits: 'What this demo does not do', limitsText: 'It compares words, it does not understand meaning. It can miss a question asked with other words, or pick the wrong article. That is why a person checks each reply.',
  otherDemo: 'Match payments with invoices', project: 'Want this for your own support team?', projectText: 'I can build it on your own help articles and connect it to your helpdesk. A person stays in control of each reply.',
  cta: 'Email me', subject: 'Support assistant'
};
const fr: typeof en = {
  pageTitle: 'Démo d’assistant de support | Aziz BM', back: 'Retour au portfolio', skip: 'Aller à la démo',
  title: 'Trouver la bonne réponse. Laisser une personne l’envoyer.',
  intro: 'Choisissez un ticket. La page trouve le bon article d’aide et prépare une réponse. Vous décidez de la suite.',
  honest: 'Pas de modèle d’IA en direct ici : des règles fixes et une recherche de mots, dans votre navigateur. Tassalto, une boutique de machines à café, est fictive. Ses clients, ses tickets et ses articles aussi.',
  inbox: 'Tickets fictifs', own: 'Ou écrivez votre question', ownHint: 'En français, sur une commande, un retour, une facture, un compte ou une machine.', placeholder: 'Ma machine fuit. Que dois-je faire ?',
  find: 'Chercher une réponse', privacy: 'Ce que vous écrivez reste dans ce navigateur.', you: 'Vous', yours: 'Votre question',
  ready: 'Un brouillon est prêt. Il attend une personne.', none: 'Aucun article ne correspond assez bien. Une personne doit répondre.',
  sort: 'Catégorie et priorité', category: 'Catégorie', priority: 'Priorité',
  topics: { delivery: 'Livraison', returns: 'Retours et remboursements', billing: 'Factures et paiement', account: 'Compte', product: 'Aide produit' }, other: 'Autre',
  priorities: { high: 'Haute', normal: 'Normale', low: 'Basse' },
  because: words => `À cause de : ${words.join(', ')}`, noTopic: 'Aucun mot de catégorie trouvé', noPriority: 'Aucun mot urgent trouvé',
  search: 'Meilleurs passages trouvés', best: 'Utilisé pour le brouillon', weak: 'Trop faible pour être utilisé', shared: words => `Mots en commun : ${words.join(', ')}`,
  nothing: 'Aucun article ne partage un mot utile avec cette question.', read: 'Lire l’article complet', words: 'Mots de recherche',
  draft: 'Brouillon de réponse', source: 'Source :', noDraft: 'Aucun brouillon n’a été écrit. Deviner pourrait donner une mauvaise réponse au client.',
  hello: name => name ? `Bonjour ${name},` : 'Bonjour,',
  reply: (hello, passage, title) => `${hello}\n\nMerci pour votre message.\n\n${passage}\n\nCela vient de notre article d’aide « ${title} ».\n\nSi cela ne règle pas le problème, répondez à ce message.\n\nLe service client de Tassalto`,
  person: 'Une personne décide', edit: 'Vous pouvez modifier le texte avant de décider.', approve: 'Approuver', reject: 'Refuser', change: 'Changer ma décision',
  approved: 'Approuvé. Rien n’a vraiment été envoyé, c’est une démo.', rejected: 'Refusé. Le brouillon est abandonné et une personne écrirait la réponse. Rien n’a été envoyé.',
  handover: 'Ce ticket passe à une personne, avec sa catégorie et sa priorité. Dans cette démo, rien n’est vraiment envoyé.',
  articles: 'Les articles d’aide fictifs', articlesText: 'La recherche ne connaît que ces articles.',
  limits: 'Les limites de cette démo', limitsText: 'Elle compare des mots, elle ne comprend pas le sens. Elle peut manquer une question posée avec d’autres mots, ou choisir le mauvais article. C’est pourquoi une personne vérifie chaque réponse.',
  otherDemo: 'Rapprocher paiements et factures', project: 'Vous voulez cet outil pour votre équipe de support ?', projectText: 'Je peux le construire sur vos propres articles d’aide et le relier à votre outil de tickets. Une personne garde le contrôle de chaque réponse.',
  cta: 'Écrivez-moi', subject: 'Assistant de support'
};
export const text = lang === 'fr' ? fr : en;
export const { rules, articles, tickets } = data[lang];
