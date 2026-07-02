/**
 * Alphabets for the Alphabet Game helper.
 * Spanish uses the official 27-letter alphabet including Ñ.
 */

export const ALPHABETS = {
  en: [
    'A','B','C','D','E','F','G','H','I','J','K','L','M',
    'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
  ],
  es: [
    'A','B','C','D','E','F','G','H','I','J','K','L','M',
    'N','Ñ','O','P','Q','R','S','T','U','V','W','X','Y','Z',
  ],
} as const;

export type AlphabetLang = keyof typeof ALPHABETS;

/** Letters considered hard/rare, offered as an optional exclusion. */
export const HARD_LETTERS: Record<AlphabetLang, string[]> = {
  en: ['Q', 'X', 'Z'],
  es: ['K', 'W', 'X', 'Ñ'],
};

export function getAlphabet(lang: AlphabetLang, excludeHard: boolean): string[] {
  const letters = [...ALPHABETS[lang]];
  if (!excludeHard) return letters;
  const hard = new Set(HARD_LETTERS[lang]);
  return letters.filter((l) => !hard.has(l));
}
