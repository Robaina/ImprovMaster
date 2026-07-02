import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Copy, Dices, Expand, Heart, Sparkles } from 'lucide-react';
import { activeLang } from '../i18n';
import { generateTitleDifferent } from '../content/titles';
import { copyText, haptic } from '../lib/feedback';
import { useFavorites } from '../lib/storage';
import { useToast } from '../components/Toast';
import { PresentationOverlay } from '../components/PresentationOverlay';

/**
 * Titles are generated in BOTH languages at once so a language switch (or a
 * favorite saved mid-show) keeps a matching pair. The pair is generated from
 * each language's own grammar-aware templates, so the two are independent
 * titles — not translations — which is exactly what the templates guarantee
 * grammatically.
 */
type TitlePair = { en: string; es: string };

export function TitleGenerator() {
  // useTranslation subscribes to language changes, so activeLang() below
  // re-evaluates on every switch and the visible title flips immediately.
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { add } = useFavorites();
  const [pair, setPair] = useState<TitlePair | null>(null);
  const [presenting, setPresenting] = useState(false);
  const [saved, setSaved] = useState(false);

  const lang = activeLang();
  const title = pair ? pair[lang] : null;

  const generate = useCallback(() => {
    haptic();
    setSaved(false);
    setPair((prev) => ({
      en: generateTitleDifferent('en', prev?.en),
      es: generateTitleDifferent('es', prev?.es),
    }));
  }, []);

  const onCopy = async () => {
    if (!title) return;
    const ok = await copyText(title);
    showToast(ok ? t('common.copied') : t('common.copyFailed'));
  };

  const onFavorite = () => {
    if (!pair || saved) return;
    add({ kind: 'title', text: pair });
    setSaved(true);
    showToast(t('common.favorited'));
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-black">{t('titles.title')}</h1>
        <p className="mt-1 text-zinc-400 [html:not(.dark)_&]:text-zinc-500">{t('titles.desc')}</p>
      </header>

      <div className="card flex min-h-[180px] flex-col items-center justify-center gap-4 p-6 text-center">
        {title ? (
          <p key={title} className="animate-pop-in text-result font-black">
            {title}
          </p>
        ) : (
          <p className="text-lg text-zinc-500">{t('common.pressToStart')}</p>
        )}

        {title && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button type="button" className="btn-icon" aria-label={t('common.copy')} onClick={onCopy}>
              <Copy className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              className={`btn-icon ${saved ? 'text-spot-400' : ''}`}
              aria-label={t('common.favorite')}
              aria-pressed={saved}
              onClick={onFavorite}
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} aria-hidden />
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label={t('common.presentation')}
              onClick={() => setPresenting(true)}
            >
              <Expand className="h-5 w-5" aria-hidden />
            </button>
          </div>
        )}
      </div>

      <button type="button" className="btn-primary" onClick={generate}>
        {title ? <Dices className="h-6 w-6" aria-hidden /> : <Sparkles className="h-6 w-6" aria-hidden />}
        {title ? t('common.reroll') : t('common.generate')}
      </button>

      {presenting && title && (
        <PresentationOverlay onClose={() => setPresenting(false)}>
          <p className="text-center text-[clamp(2.5rem,10vw,7rem)] font-black leading-tight">
            {title}
          </p>
        </PresentationOverlay>
      )}
    </div>
  );
}
