import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Expand, RotateCcw, Shuffle } from 'lucide-react';
import { activeLang } from '../i18n';
import { getAlphabet, HARD_LETTERS } from '../lib/alphabet';
import { haptic } from '../lib/feedback';
import { STORAGE_KEYS, usePersistentState } from '../lib/storage';
import { PresentationOverlay } from '../components/PresentationOverlay';
import { randomInt } from '../lib/random';

type AlphabetSettings = { excludeHard: boolean };

export function AlphabetHelper() {
  const { t } = useTranslation();
  const lang = activeLang();
  const [settings, setSettings] = usePersistentState<AlphabetSettings>(
    STORAGE_KEYS.alphabetSettings,
    { excludeHard: false },
  );

  const letters = useMemo(() => getAlphabet(lang, settings.excludeHard), [lang, settings.excludeHard]);

  const [index, setIndex] = useState(0);
  const [wrapped, setWrapped] = useState(false);
  const [presenting, setPresenting] = useState(false);

  // If the alphabet changes (language switch / exclusion toggle), clamp.
  useEffect(() => {
    setIndex((i) => Math.min(i, letters.length - 1));
    setWrapped(false);
  }, [letters]);

  const next = () => {
    haptic();
    setIndex((i) => {
      const n = (i + 1) % letters.length;
      setWrapped(n === 0 && letters.length > 1);
      return n;
    });
  };
  const back = () => {
    setIndex((i) => (i - 1 + letters.length) % letters.length);
    setWrapped(false);
  };
  const reset = () => {
    setIndex(0);
    setWrapped(false);
  };
  const randomStart = () => {
    haptic();
    setIndex(randomInt(letters.length));
    setWrapped(false);
  };

  const letter = letters[index];

  const bigLetter = (
    <div className="flex w-full flex-col items-center gap-2">
      {wrapped && (
        <p className="animate-pop-in rounded-full bg-spot-400/15 px-4 py-1 text-sm font-bold text-spot-400">
          {t('alphabet.wrapped')}
        </p>
      )}
      <button
        type="button"
        onClick={next}
        aria-label={t('common.next')}
        className="w-full rounded-3xl active:scale-[0.99]"
      >
        <span key={letter} className="block animate-pop-in text-center text-mega font-black text-spot-400">
          {letter}
        </span>
      </button>
      <p className="text-sm text-zinc-500">
        {t('alphabet.progress', { current: index + 1, total: letters.length })} · {t('alphabet.tapHint')}
      </p>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="text-2xl font-black">{t('alphabet.title')}</h1>
        <p className="mt-1 text-zinc-400 [html:not(.dark)_&]:text-zinc-500">{t('alphabet.desc')}</p>
      </header>

      {/* Alphabet strip with the current letter highlighted */}
      <div aria-hidden className="flex flex-wrap justify-center gap-x-1.5 gap-y-1 text-sm font-bold">
        {letters.map((l, i) => (
          <span
            key={l}
            className={
              i === index
                ? 'text-spot-400'
                : i < index
                  ? 'text-zinc-600 line-through [html:not(.dark)_&]:text-zinc-400'
                  : 'text-zinc-400 [html:not(.dark)_&]:text-zinc-500'
            }
          >
            {l}
          </span>
        ))}
      </div>

      <div className="card">{bigLetter}</div>

      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="btn-secondary" onClick={back}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
          {t('common.back')}
        </button>
        <button type="button" className="btn-primary min-h-[48px]" onClick={next}>
          {t('common.next')}
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-secondary text-sm" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden />
          {t('common.reset')}
        </button>
        <button type="button" className="btn-secondary text-sm" onClick={randomStart}>
          <Shuffle className="h-4 w-4" aria-hidden />
          {t('alphabet.randomStart')}
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setPresenting(true)}
        >
          <Expand className="h-4 w-4" aria-hidden />
          {t('common.presentation')}
        </button>
      </div>

      {/* Settings */}
      <fieldset className="card">
        <legend className="sr-only">{t('alphabet.settings')}</legend>

        <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3">
          <span className="font-semibold">
            {t('alphabet.excludeHard', { letters: HARD_LETTERS[lang].join(' ') })}
          </span>
          <input
            type="checkbox"
            checked={settings.excludeHard}
            onChange={(e) => setSettings({ excludeHard: e.target.checked })}
            className="h-6 w-6 accent-spot-400"
          />
        </label>

        <label className="mt-2 flex min-h-[44px] items-center justify-between gap-3">
          <span className="font-semibold">{t('alphabet.startLetter')}</span>
          <select
            value={letter}
            onChange={(e) => {
              setIndex(letters.indexOf(e.target.value));
              setWrapped(false);
            }}
            className="min-h-[44px] rounded-xl bg-stage-800 px-3 font-bold [html:not(.dark)_&]:bg-zinc-200"
          >
            {letters.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </fieldset>

      {presenting && (
        <PresentationOverlay onClose={() => setPresenting(false)}>
          <div className="flex h-full w-full flex-col items-center justify-center gap-6">
            {bigLetter}
            <div className="flex gap-3">
              <button type="button" className="btn-secondary" onClick={back} aria-label={t('common.back')}>
                <ChevronLeft className="h-6 w-6" aria-hidden />
              </button>
              <button type="button" className="btn-primary px-10" onClick={next}>
                {t('common.next')}
              </button>
            </div>
          </div>
        </PresentationOverlay>
      )}
    </div>
  );
}
