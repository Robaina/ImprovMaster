import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpenText, CaseUpper, Clapperboard, Sparkles } from 'lucide-react';

const tiles = [
  { to: '/titles', key: 'titles', icon: Sparkles },
  { to: '/scene', key: 'scene', icon: Clapperboard },
  { to: '/games', key: 'games', icon: BookOpenText },
  { to: '/alphabet', key: 'alphabet', icon: CaseUpper },
] as const;

export function Home() {
  const { t } = useTranslation();

  return (
    <div>
      <p className="mb-4 text-lg text-zinc-400 [html:not(.dark)_&]:text-zinc-500">
        {t('home.subtitle')}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tiles.map(({ to, key, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="card flex min-h-[112px] items-center gap-4 p-5 transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-spot-400/15">
              <Icon className="h-7 w-7 text-spot-400" aria-hidden />
            </span>
            <span>
              <span className="block text-lg font-bold">{t(`home.${key}.title`)}</span>
              <span className="block text-sm text-zinc-400 [html:not(.dark)_&]:text-zinc-500">
                {t(`home.${key}.desc`)}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
