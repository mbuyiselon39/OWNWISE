/**
 * GLOSSARY AND FAQ INTEGRITY HELPERS
 * ----------------------------------
 * The collection grew by appending batches of entries, and ten glossary terms
 * had come to exist twice under slightly different names (`AGM` next to
 * `AGM (Annual General Meeting)`, and so on). Four FAQ answers were also
 * duplicated. A dictionary that repeats itself is worse than a short one: the
 * reader cannot tell which entry is authoritative, and the counts printed on
 * the page stop being true.
 *
 * These helpers enforce one entry per term, keeping the first entry, which is
 * the fuller one in each merged pair. Both are pure and unit-testable, and the
 * site verification script asserts that the printed counts match reality.
 */

/** Case, punctuation and parenthetical text are not differences in the term. */
const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]/g, '');

/** Keep the first entry for each distinct term. */
export const uniqueGlossary = <T extends { term: string }>(entries: T[]): T[] => {
  const seen = new Set<string>();
  return entries.filter((item) => {
    const key = normalise(item.term);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/** Keep the first answer for each distinct question. */
export const uniqueFaqs = <T extends { question: string }>(items: T[]): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = normalise(item.question);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/** Terms that were merged in the 2026-12 revision, for the changelog. */
export const MERGED_TERMS = [
  'AGM',
  'Bull market',
  'CSDP',
  'Earnings per share (EPS)',
  'Ex-dividend date',
  'Index',
  'Market capitalisation',
  'Payout ratio',
  'Ponzi scheme',
  'Rights offer',
];
