/**
 * Simple word list for prediction (MVP). Replace with a larger list or API later.
 */
const COMMON_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'hello', 'hi', 'thanks', 'thank', 'you', 'ok', 'yes', 'no', 'please', 'sorry',
  'love', 'miss', 'call', 'text', 'later', 'today', 'tomorrow', 'home', 'work',
];

export function getPredictions(prefix: string, limit = 5): string[] {
  if (!prefix || prefix.length < 1) return [];
  const lower = prefix.toLowerCase().trim();
  const list: string[] = [];
  for (const w of COMMON_WORDS) {
    if (w.startsWith(lower) && !list.includes(w)) list.push(w);
    if (list.length >= limit) break;
  }
  return list;
}

export function getNextWordPredictions(previousWord: string, limit = 5): string[] {
  // Very simple bigram: return common words that often follow. For MVP we return top common words.
  const nextCommon = ['the', 'to', 'and', 'a', 'i', 'you', 'it', 'is', 'for', 'that'];
  return nextCommon.slice(0, limit);
}
