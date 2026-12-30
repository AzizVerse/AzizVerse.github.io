// Everything here is invented: the shop, the people, the tickets and the help articles.
import type { Article, Rules } from './engine.ts';
export type Ticket = { id: string; name: string; subject: string; body: string };
export type Data = { rules: Rules; articles: Article[]; tickets: Ticket[] };

export const en: Data = {
  rules: {
    returns: 'return refund exchange money back broken damaged cracked wrong',
    billing: 'invoice receipt bill vat tax payment paid pay charged card company',
    account: 'account password login log sign email profile reset',
    product: 'machine water leak leaking descale descaling clean grinder filter coffee pump repair',
    // Last, because on a tie the first topic wins
    delivery: 'delivery deliver parcel package shipping shipped courier tracking arrive received late address where cancel'
  },
  tickets: [
    { id: 'late', name: 'Marta Lindqvist', subject: 'Where is my parcel?', body: 'I ordered a coffee machine last week. The tracking page has not changed for four days and my parcel is late. Where is it?' },
    { id: 'broken', name: 'Owen Pryce', subject: 'The glass jug arrived broken', body: 'My order arrived this morning and the glass jug is broken. I have guests on Saturday, so this is urgent. Can you send a new one?' },
    { id: 'return', name: 'Ines Carvalho', subject: 'I want to return my grinder', body: 'The grinder works, but it is too loud for my flat. I opened the box. Can I still return it, and who pays for the return label?' },
    { id: 'invoice', name: 'Tobias Renner', subject: 'Company name on my invoice', body: 'I need an invoice with my company name and VAT number for my accountant. The one I downloaded only shows my own name.' },
    { id: 'password', name: 'Leila Haddad', subject: 'I cannot log in', body: 'I asked for a new password three times, but the reset email never arrives. I cannot log in to my account.' },
    { id: 'wedding', name: 'Callum Reid', subject: 'Machines for a wedding', body: 'Do you rent coffee machines for one evening? We are planning a wedding with 120 people in June. There is no hurry.' }
  ],
  articles: [
    { id: 'track', title: 'Track a late parcel', tags: 'where, order, package, delivery, courier, not arrived, not received', passages: [
      'You can follow your parcel with the tracking link in your shipping email. The link can stay the same for up to two working days while the parcel moves between two centres.',
      'If your parcel has not arrived and the tracking page has not changed for more than three working days, the parcel may be lost. We then open a search with the courier and write to you within two working days.'] },
    { id: 'address', title: 'Change the delivery address or cancel an order', tags: 'cancel, cancellation, wrong address, move', passages: [
      'You can change the delivery address in your account until the order is packed. Open “My orders”, choose the order and press “Change address”.',
      'You can cancel an order for free until it is packed. After that, wait for the delivery and send it back as a normal return.'] },
    { id: 'damaged', title: 'Broken or damaged item', tags: 'glass, jug, cracked, smashed, defect, replacement', passages: [
      'If an item is broken or damaged when you open the box, send us a photo of the item and of the box within seven days. We then send a new one for free. You do not need to send the broken item back.',
      'Please keep the box until your case is closed. The courier may ask to see it.'] },
    { id: 'return', title: 'Return an item', tags: 'send back, exchange, opened box, label', passages: [
      'You can return an item within 30 days of delivery, even if you opened the box. The item must be clean and complete.',
      'To start a return, open “My orders” and print the return label. The label costs 5 euros, which we take off your refund. It is free if the item has a fault.'] },
    { id: 'refund', title: 'When you get your refund', tags: 'money back, reimbursed, bank', passages: [
      'We send your refund within five working days after your return reaches us. The money goes back to the card or account you paid with.',
      'Your bank may need a few more days to show the refund. If you see nothing after ten working days, ask us for the refund number.'] },
    { id: 'invoice', title: 'Get an invoice or change its details', tags: 'receipt, bill, vat, tax, accountant, company', passages: [
      'You can download each invoice as a PDF. Open “My orders”, choose the order and press “Invoice”.',
      'To put a company name or VAT number on an invoice, add them in “Billing details”, then download the invoice again. This works for 60 days after the order.'] },
    { id: 'password', title: 'Reset your password', tags: 'login, log in, sign in, account, forgot, lost, locked', passages: [
      'To choose a new password, press “Forgot password” on the login page. The link in the email works for one hour.',
      'If the reset email does not arrive, look in your spam folder and check that you used the same email address as for your order. After three requests, wait one hour before you ask for a new password.'] },
    { id: 'clean', title: 'Clean a machine that leaks or runs slowly', tags: 'leak, leaking, water, descale, descaling, slow, limescale, maintenance', passages: [
      'If water leaks under the machine, switch it off and unplug it. Empty the water tank, dry the seal under it and put the tank back until it clicks.',
      'If the coffee runs slowly, descale the machine. Fill the tank with water and one dose of descaler, run it through, then rinse with two full tanks of clean water.'] }
  ]
};
export const fr: Data = {
  rules: {
    returns: 'retour retourner renvoyer remboursement rembourser échange échanger cassé cassée abîmé abîmée fêlé erreur',
    billing: 'facture tva taxe paiement payé payer débité carte société entreprise comptable',
    account: 'compte mot passe connexion connecter identifiant profil réinitialiser réinitialisation mail',
    product: 'machine eau fuite fuit détartrer détartrage nettoyer moulin filtre café pompe réparer panne',
    // Last, because on a tie the first topic wins
    delivery: 'livraison livrer livré livreur colis expédition expédié transporteur suivi arriver arrivé reçu retard adresse où annuler'
  },
  tickets: [
    { id: 'late', name: 'Marta Lindqvist', subject: 'Où est mon colis ?', body: 'J’ai commandé une machine à café la semaine dernière. La page de suivi n’a pas changé depuis quatre jours et mon colis est en retard. Où est-il ?' },
    { id: 'broken', name: 'Owen Pryce', subject: 'La carafe est arrivée cassée', body: 'Ma commande est arrivée ce matin et la carafe en verre est cassée. J’ai des invités samedi, c’est urgent. Pouvez-vous en envoyer une nouvelle ?' },
    { id: 'return', name: 'Ines Carvalho', subject: 'Je veux retourner mon moulin', body: 'Le moulin marche, mais il est trop bruyant pour mon appartement. J’ai ouvert la boîte. Puis-je encore le retourner, et qui paie l’étiquette de retour ?' },
    { id: 'invoice', name: 'Tobias Renner', subject: 'Nom de société sur ma facture', body: 'Il me faut une facture avec le nom de ma société et le numéro de TVA pour mon comptable. Celle que j’ai téléchargée montre seulement mon nom.' },
    { id: 'password', name: 'Leila Haddad', subject: 'Je ne peux pas me connecter', body: 'J’ai demandé un nouveau mot de passe trois fois, mais l’e-mail de réinitialisation n’arrive jamais. Je ne peux pas me connecter à mon compte.' },
    { id: 'wedding', name: 'Callum Reid', subject: 'Des machines pour un mariage', body: 'Louez-vous des machines à café pour une soirée ? Nous préparons un mariage de 120 personnes en juin. Ce n’est pas urgent.' }
  ],
  articles: [
    { id: 'track', title: 'Suivre un colis en retard', tags: 'où, commande, paquet, livraison, livreur, transporteur, pas arrivé, pas reçu', passages: [
      'Vous pouvez suivre votre colis avec le lien de suivi dans votre e-mail d’expédition. Le lien peut rester identique jusqu’à deux jours ouvrés, pendant que le colis passe d’un centre à l’autre.',
      'Si votre colis n’est pas arrivé et que la page de suivi n’a pas changé depuis plus de trois jours ouvrés, le colis est peut-être perdu. Nous ouvrons alors une recherche avec le transporteur et vous écrivons sous deux jours ouvrés.'] },
    { id: 'address', title: 'Changer l’adresse de livraison ou annuler une commande', tags: 'annulation, mauvaise adresse, déménagement, modifier', passages: [
      'Vous pouvez changer l’adresse de livraison dans votre compte tant que la commande n’est pas emballée. Ouvrez « Mes commandes », choisissez la commande et appuyez sur « Changer l’adresse ».',
      'Vous pouvez annuler une commande sans frais tant qu’elle n’est pas emballée. Ensuite, attendez la livraison et renvoyez-la comme un retour normal.'] },
    { id: 'damaged', title: 'Article cassé ou abîmé', tags: 'cassée, abîmée, carafe, verre, fêlé, défaut, remplacement', passages: [
      'Si un article est cassé ou abîmé à l’ouverture de la boîte, envoyez-nous une photo de l’article et de la boîte sous sept jours. Nous envoyons alors un nouvel article sans frais. Vous n’avez pas besoin de renvoyer l’article cassé.',
      'Gardez la boîte jusqu’à la fin de votre dossier. Le transporteur peut demander à la voir.'] },
    { id: 'return', title: 'Retourner un article', tags: 'retour, renvoyer, échange, échanger, boîte ouverte, étiquette', passages: [
      'Vous pouvez retourner un article sous 30 jours après la livraison, même si vous avez ouvert la boîte. L’article doit être propre et complet.',
      'Pour commencer un retour, ouvrez « Mes commandes » et imprimez l’étiquette de retour. L’étiquette coûte 5 euros, retirés de votre remboursement. Elle est gratuite si l’article a un défaut.'] },
    { id: 'refund', title: 'Quand vous recevez votre remboursement', tags: 'rembourser, remboursé, argent, banque', passages: [
      'Nous envoyons votre remboursement sous cinq jours ouvrés après la réception de votre retour. L’argent revient sur la carte ou le compte utilisé pour payer.',
      'Votre banque peut prendre quelques jours de plus pour afficher le remboursement. Si vous ne voyez rien après dix jours ouvrés, demandez-nous le numéro de remboursement.'] },
    { id: 'invoice', title: 'Obtenir une facture ou changer ses informations', tags: 'tva, taxe, comptable, société, entreprise', passages: [
      'Vous pouvez télécharger chaque facture en PDF. Ouvrez « Mes commandes », choisissez la commande et appuyez sur « Facture ».',
      'Pour mettre un nom de société ou un numéro de TVA sur une facture, ajoutez-les dans « Informations de facturation », puis téléchargez de nouveau la facture. C’est possible pendant 60 jours après la commande.'] },
    { id: 'password', title: 'Réinitialiser votre mot de passe', tags: 'connexion, connecter, compte, oublié, perdu, bloqué, réinitialisation', passages: [
      'Pour choisir un nouveau mot de passe, appuyez sur « Mot de passe oublié » sur la page de connexion. Le lien dans l’e-mail marche pendant une heure.',
      'Si l’e-mail de réinitialisation n’arrive pas, regardez dans vos courriers indésirables et vérifiez que vous avez utilisé la même adresse e-mail que pour votre commande. Après trois demandes, attendez une heure avant de demander un nouveau mot de passe.'] },
    { id: 'clean', title: 'Nettoyer une machine qui fuit ou qui coule lentement', tags: 'fuite, eau, détartrer, détartrage, calcaire, lente, entretien', passages: [
      'Si de l’eau fuit sous la machine, éteignez-la et débranchez-la. Videz le réservoir d’eau, séchez le joint en dessous et remettez le réservoir jusqu’au clic.',
      'Si le café coule lentement, détartrez la machine. Remplissez le réservoir avec de l’eau et une dose de détartrant, faites tout couler, puis rincez avec deux réservoirs d’eau propre.'] }
  ]
};
