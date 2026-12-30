// Self-check for the support assistant: npm run check:support
import assert from 'node:assert/strict';
import { answer, pieces } from '../src/support/engine.ts';
import { en, fr } from '../src/support/data.ts';

const on = data => q => { const a = answer(q, data.articles, data.rules); return `${a.topic ?? 'other'} ${a.priority} ${a.good ? a.matches[0].article.id : 'person'}`; };
const inEn = on(en), inFr = on(fr);
// Every sample ticket gives the same result in both languages, and the wedding goes to a person
const expected = { late: 'delivery normal track', broken: 'returns high damaged', return: 'returns normal return', invoice: 'billing normal invoice', password: 'account normal password', wedding: 'product low person' };
for (const [data, run] of [[en, inEn], [fr, inFr]]) assert.deepEqual(Object.fromEntries(data.tickets.map(t => [t.id, run(`${t.subject}\n${t.body}`)])), expected);
assert.deepEqual(en.articles.map(a => a.id), fr.articles.map(a => a.id));

for (const [q, id] of [['My machine is leaking. What should I do?', 'clean'], ['my order hasn’t arrived yet', 'track'], ['where is my order', 'track'], ['where do I find my invoice', 'invoice'], ['refund', 'refund'], ['please cancel my order', 'address'], ['my grinder is broken', 'damaged']]) assert.equal(inEn(q).split(' ')[2], id, q);
for (const [q, id] of [['Ma machine fuit. Que dois-je faire ?', 'clean'], ['je n’ai pas reçu ma commande', 'track'], ['OÙ EST MA COMMANDE', 'track'], ['Où trouver ma facture ?', 'invoice'], ['annuler ma commande', 'address']]) assert.equal(inFr(q).split(' ')[2], id, q);
// Nothing useful in the articles: a person answers
for (const q of ['', '???', 'What is the weather in Paris?', 'Can you deliver to Norway?', 'Do you have a job in your delivery team?', 'Can I pay with bitcoin for my order?', 'Is the coffee machine red or blue?', 'I was charged twice', '<img src=x onerror=alert(1)>']) assert.match(inEn(q), /person$/, q);
for (const q of ['Livrez-vous en Norvège ?', 'Quel temps fait-il à Paris ?', 'thé ou café']) assert.match(inFr(q), /person$/, q);

// "Not urgent" is not urgent
assert.deepEqual(['This is urgent', 'It is not urgent', 'smoke comes out', 'No rush', 'hello'].map(q => inEn(q).split(' ')[1]), ['high', 'low', 'high', 'low', 'normal']);
assert.deepEqual(['C’est urgent', 'ce n’est pas urgent', 'rien d’urgent', 'il y a de la fumée'].map(q => inFr(q).split(' ')[1]), ['high', 'low', 'low', 'high']);

// Highlighting never loses or changes a character
const stems = answer('returned refunds', en.articles, en.rules).stems, text = 'Your return <b>& refund</b>, or not.';
assert.equal(pieces(text, stems).map(p => p.text).join(''), text);
assert.deepEqual(pieces(text, stems).filter(p => p.hit).map(p => p.text), ['return', 'refund']);
assert.ok(!pieces('account', answer('accountant', en.articles, en.rules).stems)[0].hit, 'accountant is not account');
console.log('Support assistant: all checks passed.');
