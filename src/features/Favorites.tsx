import { useTranslation } from 'react-i18next';
import { Clapperboard, Copy, Sparkles, Trash2 } from 'lucide-react';
import { activeLang } from '../i18n';
import { useFavorites } from '../lib/storage';
import { copyText } from '../lib/feedback';
import { useToast } from '../components/Toast';

export function Favorites() {
  const { t } = useTranslation();
  const lang = activeLang();
  const { favorites, remove } = useFavorites();
  const { showToast } = useToast();

  const onCopy = async (text: string) => {
    const ok = await copyText(text);
    showToast(ok ? t('common.copied') : t('common.copyFailed'));
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">{t('favorites.title')}</h1>

      {favorites.length === 0 ? (
        <p className="py-10 text-center text-zinc-500">{t('favorites.empty')}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {favorites.map((f) => (
            <li key={f.id} className="card flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-spot-400/15 text-spot-400">
                {f.kind === 'title' ? (
                  <Sparkles className="h-5 w-5" aria-hidden />
                ) : (
                  <Clapperboard className="h-5 w-5" aria-hidden />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wide text-zinc-400">
                  {f.kind === 'title' ? t('favorites.titleKind') : t('favorites.sceneKind')}
                </p>
                <p className="whitespace-pre-line font-semibold leading-snug">{f.text[lang]}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  className="btn-icon h-10 w-10"
                  aria-label={t('common.copy')}
                  onClick={() => onCopy(f.text[lang])}
                >
                  <Copy className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  className="btn-icon h-10 w-10 hover:text-red-400"
                  aria-label={t('common.remove')}
                  onClick={() => remove(f.id)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
