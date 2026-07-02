/**
 * Shared content types.
 *
 * Everything user-facing that the generators produce lives in files next to
 * this one, in both Spanish and English. To add content you only ever append
 * entries to the arrays in those files — no other code changes needed.
 */

/** A piece of generated content available in both languages. */
export type Bilingual = { en: string; es: string };

/** Optional tags used for future category filtering (see README). */
export type Tagged = Bilingual & { tags?: string[] };

/** An improv game in the library. */
export type Game = {
  /** Unique, URL-safe id, e.g. "freeze-tag". */
  id: string;
  name: Bilingual;
  /** One-line hook shown on the library card. */
  tagline: Bilingual;
  /**
   * Category keys. Must be one of the keys defined in
   * `gameCategories` in games.ts (warmup, scene, narrative, musical,
   * guessing, verbal). A game may have several.
   */
  categories: string[];
  /** Free-form player count, e.g. "2+", "3–5", "whole group". */
  players: Bilingual;
  /** How to play. Use \n\n for paragraphs and lines starting with "- " for bullets. */
  howToPlay: Bilingual;
  tips?: Bilingual;
  example?: Bilingual;
  /** Optional in-app route this game links to (e.g. "/alphabet"). */
  helperLink?: string;
};

/* ---- Spanish grammar-aware title generation ---------------------------- */

/** A Spanish noun tagged with gender/number so articles and adjectives agree. */
export type EsNoun = {
  text: string;
  gender: 'm' | 'f';
  /** Set true for inherently plural nouns like "tijeras". Defaults to singular. */
  plural?: boolean;
};

/**
 * A Spanish adjective with its four forms. If the adjective is invariant
 * (e.g. "fugaz" → "fugaces" only varies in number), repeat forms as needed.
 */
export type EsAdjective = {
  m: string;
  f: string;
  mp: string;
  fp: string;
};

/** An English noun/adjective needs no tagging. */
export type EnWord = string;
