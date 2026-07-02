/**
 * Title generator — grammar-aware, per-language templates.
 *
 * Approach chosen (see prompt §5.1): language-specific TEMPLATES over tagged
 * word banks. Spanish nouns carry gender/number so articles ("el/la/un/una",
 * "del/de la") and adjectives agree automatically. English needs no tagging.
 *
 * To add words: append to the banks below. Spanish nouns need { gender },
 * Spanish adjectives need their four forms (m / f / mp / fp).
 * To add a pattern: append a function to `esTemplates` or `enTemplates`.
 */
import type { EsAdjective, EsNoun } from './types';
import { pick } from '../lib/random';

/* ======================== ENGLISH WORD BANKS ============================= */

// Abstract or concrete nouns that anchor a title. Capitalized (English titles
// use Title Case).
export const enNouns: string[] = [
  'Revenge', 'Secret', 'Wedding', 'Funeral', 'Heist', 'Prophecy', 'Audition',
  'Betrayal', 'Reunion', 'Apocalypse', 'Miracle', 'Scandal', 'Voyage',
  'Confession', 'Curse', 'Dinner', 'Interview', 'Kidnapping', 'Lullaby',
  'Mutiny', 'Inheritance', 'Séance', 'Diagnosis', 'Eclipse', 'Rehearsal',
  'Divorce', 'Coronation', 'Blackout', 'Hangover', 'Detour', 'Ultimatum',
  'Sleepover', 'Exorcism', 'Garage Sale', 'Time Machine', 'Love Letter',
  'Alibi', 'Bake-Off', 'Farewell', 'Encore',
];

export const enAdjectives: string[] = [
  'Unexpected', 'Forbidden', 'Invisible', 'Glorious', 'Suspicious',
  'Improvised', 'Haunted', 'Radioactive', 'Sentimental', 'Clumsy',
  'Eternal', 'Portable', 'Anonymous', 'Explosive', 'Melancholic',
  'Overdue', 'Impossible', 'Musical', 'Bureaucratic', 'Feral',
  'Luxurious', 'Accidental', 'Legendary', 'Microscopic', 'Insatiable',
  'Polite', 'Flammable', 'Immortal', 'Awkward', 'Majestic',
];

export const enPlaces: string[] = [
  'Lighthouse', 'Basement', 'Casino', 'Monastery', 'Submarine', 'Laundromat',
  'Rooftop', 'Motel', 'Circus', 'Greenhouse', 'Elevator', 'Swamp',
  'Planetarium', 'Butcher Shop', 'Karaoke Bar', 'Attic', 'Space Station',
  'Aquarium', 'Courtroom', 'Bakery',
];

// Infinitives without "to".
export const enVerbs: string[] = [
  'Steal', 'Forget', 'Marry', 'Bury', 'Tame', 'Impress', 'Betray',
  'Resurrect', 'Seduce', 'Interrogate', 'Adopt', 'Hypnotize',
];

/* ======================== SPANISH WORD BANKS ============================= */

// Lowercase; titles in Spanish use sentence case.
export const esNouns: EsNoun[] = [
  { text: 'venganza', gender: 'f' },
  { text: 'secreto', gender: 'm' },
  { text: 'boda', gender: 'f' },
  { text: 'funeral', gender: 'm' },
  { text: 'atraco', gender: 'm' },
  { text: 'profecía', gender: 'f' },
  { text: 'audición', gender: 'f' },
  { text: 'traición', gender: 'f' },
  { text: 'reencuentro', gender: 'm' },
  { text: 'apocalipsis', gender: 'm' },
  { text: 'milagro', gender: 'm' },
  { text: 'escándalo', gender: 'm' },
  { text: 'travesía', gender: 'f' },
  { text: 'confesión', gender: 'f' },
  { text: 'maldición', gender: 'f' },
  { text: 'cena', gender: 'f' },
  { text: 'entrevista', gender: 'f' },
  { text: 'secuestro', gender: 'm' },
  { text: 'nana', gender: 'f' },
  { text: 'motín', gender: 'm' },
  { text: 'herencia', gender: 'f' },
  { text: 'sesión de espiritismo', gender: 'f' },
  { text: 'diagnóstico', gender: 'm' },
  { text: 'eclipse', gender: 'm' },
  { text: 'ensayo general', gender: 'm' },
  { text: 'divorcio', gender: 'm' },
  { text: 'coronación', gender: 'f' },
  { text: 'apagón', gender: 'm' },
  { text: 'resaca', gender: 'f' },
  { text: 'desvío', gender: 'm' },
  { text: 'ultimátum', gender: 'm' },
  { text: 'pijamada', gender: 'f' },
  { text: 'exorcismo', gender: 'm' },
  { text: 'mercadillo', gender: 'm' },
  { text: 'máquina del tiempo', gender: 'f' },
  { text: 'carta de amor', gender: 'f' },
  { text: 'coartada', gender: 'f' },
  { text: 'concurso de repostería', gender: 'm' },
  { text: 'despedida', gender: 'f' },
  { text: 'bis', gender: 'm' },
];

export const esAdjectives: EsAdjective[] = [
  { m: 'inesperado', f: 'inesperada', mp: 'inesperados', fp: 'inesperadas' },
  { m: 'prohibido', f: 'prohibida', mp: 'prohibidos', fp: 'prohibidas' },
  { m: 'invisible', f: 'invisible', mp: 'invisibles', fp: 'invisibles' },
  { m: 'glorioso', f: 'gloriosa', mp: 'gloriosos', fp: 'gloriosas' },
  { m: 'sospechoso', f: 'sospechosa', mp: 'sospechosos', fp: 'sospechosas' },
  { m: 'improvisado', f: 'improvisada', mp: 'improvisados', fp: 'improvisadas' },
  { m: 'embrujado', f: 'embrujada', mp: 'embrujados', fp: 'embrujadas' },
  { m: 'radiactivo', f: 'radiactiva', mp: 'radiactivos', fp: 'radiactivas' },
  { m: 'sentimental', f: 'sentimental', mp: 'sentimentales', fp: 'sentimentales' },
  { m: 'torpe', f: 'torpe', mp: 'torpes', fp: 'torpes' },
  { m: 'eterno', f: 'eterna', mp: 'eternos', fp: 'eternas' },
  { m: 'portátil', f: 'portátil', mp: 'portátiles', fp: 'portátiles' },
  { m: 'anónimo', f: 'anónima', mp: 'anónimos', fp: 'anónimas' },
  { m: 'explosivo', f: 'explosiva', mp: 'explosivos', fp: 'explosivas' },
  { m: 'melancólico', f: 'melancólica', mp: 'melancólicos', fp: 'melancólicas' },
  { m: 'imposible', f: 'imposible', mp: 'imposibles', fp: 'imposibles' },
  { m: 'musical', f: 'musical', mp: 'musicales', fp: 'musicales' },
  { m: 'burocrático', f: 'burocrática', mp: 'burocráticos', fp: 'burocráticas' },
  { m: 'salvaje', f: 'salvaje', mp: 'salvajes', fp: 'salvajes' },
  { m: 'lujoso', f: 'lujosa', mp: 'lujosos', fp: 'lujosas' },
  { m: 'accidental', f: 'accidental', mp: 'accidentales', fp: 'accidentales' },
  { m: 'legendario', f: 'legendaria', mp: 'legendarios', fp: 'legendarias' },
  { m: 'microscópico', f: 'microscópica', mp: 'microscópicos', fp: 'microscópicas' },
  { m: 'insaciable', f: 'insaciable', mp: 'insaciables', fp: 'insaciables' },
  { m: 'educado', f: 'educada', mp: 'educados', fp: 'educadas' },
  { m: 'inflamable', f: 'inflamable', mp: 'inflamables', fp: 'inflamables' },
  { m: 'inmortal', f: 'inmortal', mp: 'inmortales', fp: 'inmortales' },
  { m: 'incómodo', f: 'incómoda', mp: 'incómodos', fp: 'incómodas' },
  { m: 'majestuoso', f: 'majestuosa', mp: 'majestuosos', fp: 'majestuosas' },
];

export const esPlaces: EsNoun[] = [
  { text: 'faro', gender: 'm' },
  { text: 'sótano', gender: 'm' },
  { text: 'casino', gender: 'm' },
  { text: 'monasterio', gender: 'm' },
  { text: 'submarino', gender: 'm' },
  { text: 'lavandería', gender: 'f' },
  { text: 'azotea', gender: 'f' },
  { text: 'motel', gender: 'm' },
  { text: 'circo', gender: 'm' },
  { text: 'invernadero', gender: 'm' },
  { text: 'ascensor', gender: 'm' },
  { text: 'ciénaga', gender: 'f' },
  { text: 'planetario', gender: 'm' },
  { text: 'carnicería', gender: 'f' },
  { text: 'karaoke', gender: 'm' },
  { text: 'buhardilla', gender: 'f' },
  { text: 'estación espacial', gender: 'f' },
  { text: 'acuario', gender: 'm' },
  { text: 'juzgado', gender: 'm' },
  { text: 'panadería', gender: 'f' },
];

// Infinitives.
export const esVerbs: string[] = [
  'robar', 'olvidar', 'casarse con', 'enterrar', 'domar', 'impresionar a',
  'traicionar a', 'resucitar', 'seducir a', 'interrogar a', 'adoptar',
  'hipnotizar a',
];

/* ==================== SPANISH AGREEMENT HELPERS ========================== */

function isPlural(n: EsNoun): boolean {
  return n.plural === true;
}

/** Definite article: el / la / los / las. */
function artDef(n: EsNoun): string {
  if (isPlural(n)) return n.gender === 'm' ? 'los' : 'las';
  return n.gender === 'm' ? 'el' : 'la';
}

/** Indefinite article: un / una / unos / unas. */
function artIndef(n: EsNoun): string {
  if (isPlural(n)) return n.gender === 'm' ? 'unos' : 'unas';
  return n.gender === 'm' ? 'un' : 'una';
}

/** "de" + definite article, with the mandatory "de el" → "del" contraction. */
function del(n: EsNoun): string {
  const art = artDef(n);
  return art === 'el' ? `del ${n.text}` : `de ${art} ${n.text}`;
}

/** Adjective form agreeing with the noun. */
function agree(adj: EsAdjective, n: EsNoun): string {
  if (isPlural(n)) return n.gender === 'm' ? adj.mp : adj.fp;
  return n.gender === 'm' ? adj.m : adj.f;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ============================ TEMPLATES ================================== */
// Each template returns a complete title. Spanish templates resolve agreement
// through the helpers above, so any tagged noun works in any pattern.

type Template = () => string;

export const esTemplates: Template[] = [
  // "La venganza inesperada"
  () => {
    const n = pick(esNouns);
    return cap(`${artDef(n)} ${n.text} ${agree(pick(esAdjectives), n)}`);
  },
  // "El secreto del faro"
  () => {
    const n = pick(esNouns);
    return cap(`${artDef(n)} ${n.text} ${del(pick(esPlaces))}`);
  },
  // "Una boda explosiva"
  () => {
    const n = pick(esNouns);
    return cap(`${artIndef(n)} ${n.text} ${agree(pick(esAdjectives), n)}`);
  },
  // "La noche del exorcismo"
  () => cap(`la noche ${del(pick(esNouns))}`),
  // "Resaca y maldición"
  () => {
    const a = pick(esNouns);
    const b = pickOther(esNouns, a);
    return cap(`${a.text} y ${b.text}`);
  },
  // "Cómo hipnotizar a un monasterio"
  () => {
    const n = pick(esPlaces);
    return cap(`cómo ${pick(esVerbs)} ${artIndef(n)} ${n.text}`);
  },
  // "El último milagro" — "último" precedes the noun and agrees with it
  () => {
    const n = pick(esNouns);
    const ultimo = isPlural(n)
      ? n.gender === 'm' ? 'últimos' : 'últimas'
      : n.gender === 'm' ? 'último' : 'última';
    return cap(`${artDef(n)} ${ultimo} ${n.text}`);
  },
  // "Un motín en la panadería"
  () => {
    const n = pick(esNouns);
    const p = pick(esPlaces);
    return cap(`${artIndef(n)} ${n.text} en ${artDef(p)} ${p.text}`);
  },
  // "Amor prohibido": bare noun + adjective
  () => {
    const n = pick(esNouns);
    return cap(`${n.text} ${agree(pick(esAdjectives), n)}`);
  },
  // "Esta noche: el atraco legendario"
  () => {
    const n = pick(esNouns);
    return `Esta noche: ${artDef(n)} ${n.text} ${agree(pick(esAdjectives), n)}`;
  },
];

export const enTemplates: Template[] = [
  // "The Unexpected Revenge"
  () => `The ${pick(enAdjectives)} ${pick(enNouns)}`,
  // "Secret of the Lighthouse"
  () => `${pick(enNouns)} of the ${pick(enPlaces)}`,
  // "A Flammable Wedding"
  () => {
    const adj = pick(enAdjectives);
    const article = /^[AEIOU]/.test(adj) ? 'An' : 'A';
    return `${article} ${adj} ${pick(enNouns)}`;
  },
  // "The Night of the Haunted Encore"
  () => `The Night of the ${pick(enAdjectives)} ${pick(enNouns)}`,
  // "Hangover & Curse"
  () => {
    const a = pick(enNouns);
    const b = pickOther(enNouns, a);
    return `${a} & ${b}`;
  },
  // "How to Hypnotize a Casino"
  () => {
    const p = pick(enPlaces);
    const article = /^[AEIOU]/.test(p) ? 'an' : 'a';
    return `How to ${pick(enVerbs)} ${article} ${p}`;
  },
  // "The Last Miracle"
  () => `The Last ${pick(enNouns)}`,
  // "A Mutiny at the Bakery"
  () => {
    const n = pick(enNouns);
    const article = /^[AEIOU]/.test(n) ? 'An' : 'A';
    return `${article} ${n} at the ${pick(enPlaces)}`;
  },
  // "Forbidden Lullaby"
  () => `${pick(enAdjectives)} ${pick(enNouns)}`,
  // "Tonight: the Legendary Heist"
  () => `Tonight: the ${pick(enAdjectives)} ${pick(enNouns)}`,
];

function pickOther<T>(bank: readonly T[], not: T): T {
  let candidate = pick(bank);
  for (let i = 0; i < 10 && candidate === not; i++) candidate = pick(bank);
  return candidate;
}

/** Generate one title in the given language. */
export function generateTitle(lang: 'en' | 'es'): string {
  const templates = lang === 'es' ? esTemplates : enTemplates;
  return pick(templates)();
}

/** Generate a title different from the previous one (no immediate repeats). */
export function generateTitleDifferent(lang: 'en' | 'es', previous?: string): string {
  let title = generateTitle(lang);
  for (let i = 0; i < 10 && title === previous; i++) title = generateTitle(lang);
  return title;
}
