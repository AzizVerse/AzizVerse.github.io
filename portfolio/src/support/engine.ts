// Sorts a support ticket and finds the best help article with fixed rules and word search: no server, no AI. A weak match never becomes a draft.
export type Topic = 'delivery' | 'returns' | 'billing' | 'account' | 'product';
export type Priority = 'high' | 'normal' | 'low';
export type Article = { id: string; title: string; tags: string; passages: string[] };
export type Match = { article: Article; passage: string; words: string[]; score: number };
export type Answer = { topic?: Topic; topicWords: string[]; priority: Priority; priorityWord?: string; matches: Match[]; good: boolean; stems: Set<string> };
export type Rules = Record<Topic, string>;

const MIN = 3; // below this score, the match is too weak to draft a reply
const WORD = /(\p{L}+)/u;
const STOP = new Set(('a about after again all also an and any are as at be been before but by can could did do does even for find from get give go good had has have hello her here hi him his how i if in is it its just know let like ll long make may me more my need no not now of on one only or our out please re said should so some still take tell thank thanks that the their them then there they this to too two up us use ve very want was we were what when which who why will with would you your yours don doesn didn isn hasn haven won '
  + 'ai ainsi alors apres au aucun aussi autre aux avant avec avez avoir avons bien bonjour car ce cela ces cet cette ceux chez comme comment dans de depuis des dire dois doit donc du elle elles en encore est et ete etes etre eu fait faire faut il ils je jour jours la le les leur leurs lui ma mais me merci mes moi mon ne ni nos notre nous on ont ou par pas peu peut peux plus pour pourquoi pourriez pouvez puis puisje quand que quel quelle quels quelles qui quoi sa sans se ses si son sont sous suis sur ta te tes toi ton tous tout toute trouver vais toutes tres trop tu un une veux vos votre voudrais vous y days day').split(' '));
// "ou" (or) says nothing in French, but "où" (where) does
const useful = (w: string) => w.length > 1 && (w.toLowerCase() === 'où' || !STOP.has(plain(w)));
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
// ponytail: crude word roots ("returned" and "returns" become "return"); use a real stemmer if the articles grow past a few dozen
const root = (word: string) => plain(word).replace(/(?<=.{4})(?:ing|ed|ees|ee|es|e|s|y)$/, '').slice(0, 8);
// The whole shop is about these words, so they say nothing about which article fits
const SHOP = new Set(['machine', 'coffee', 'café'].map(root));
/** Useful words of a text: root -> the word as written. */
function wordsOf(s: string) {
  const found = new Map<string, string>();
  for (const w of s.normalize('NFC').match(/\p{L}+/gu) ?? []) if (useful(w) && !found.has(root(w))) found.set(root(w), w.toLowerCase());
  return found;
}
/** Cuts a text into plain pieces, so the page can highlight words without ever building HTML. */
export const pieces = (s: string, stems: Set<string>) => s.split(WORD).filter(Boolean).map(text => ({ text, hit: WORD.test(text) && useful(text) && stems.has(root(text)) }));

const NOT = String.raw`(?<!\b(?:not|no|isn't|pas|rien d'|non) ?(?:very |so |that |tres |si )?)`;
const HIGH = new RegExp(String.raw`${NOT}\b(?:urgent\w*|urgence|asap|immediate\w*|emergency|smok(?:e|ing)|fumee|fire|feu|danger\w*|electric shock|electrocut\w*)\b`);
const LOW = /\b(?:no (?:hurry|rush)|not (?:very |so |that )?urgent|when you have time|(?:pas|rien d')\s?(?:tres |si )?(?:urgent|presse)|quand vous aurez le temps|just curious|simple question)\b/;

export function answer(question: string, articles: Article[], rules: Rules): Answer {
  const asked = wordsOf(question), text = plain(question).replace(/’/g, "'");
  const topics = (Object.keys(rules) as Topic[]).map(topic => { const list = wordsOf(rules[topic]); return { topic, words: [...asked].filter(([r]) => list.has(r)).map(([, w]) => w) }; });
  const top = topics.reduce((a, b) => b.words.length > a.words.length ? b : a);
  const high = text.match(HIGH)?.[0], low = text.match(LOW)?.[0];

  const search = [...asked].filter(([r]) => !SHOP.has(r));
  const index = articles.map(article => ({ article, head: wordsOf(`${article.title} ${article.tags}`), all: wordsOf([article.title, article.tags, ...article.passages].join(' ')) }));
  // A word found in few articles says more than a word found in all of them
  const weight = (r: string) => Math.log(1 + articles.length / index.filter(i => i.all.has(r)).length);
  const matches = index.flatMap(({ article, head }) => {
    const best = article.passages.map(passage => {
      const body = wordsOf(passage), hits = search.filter(([r]) => body.has(r) || head.has(r));
      return { article, passage, words: hits.map(([, w]) => w), score: hits.reduce((sum, [r]) => sum + weight(r) * ((body.has(r) ? 1 : 0) + (head.has(r) ? 1 : 0)), 0) };
    }).sort((a, b) => b.score - a.score)[0];
    return best.score ? [best] : [];
  }).sort((a, b) => b.score - a.score).slice(0, 3);
  const first = matches[0];
  // One matching word is only enough when the question is very short
  const share = first ? first.words.length / search.length : 0;
  const good = !!first && first.score >= MIN && (first.words.length > 1 || share === 1 || (share >= .5 && first.score >= 4));
  return { topic: top.words.length ? top.topic : undefined, topicWords: top.words, priority: high ? 'high' : low ? 'low' : 'normal', priorityWord: high ?? low, matches, good, stems: new Set(search.map(([r]) => r)) };
}
