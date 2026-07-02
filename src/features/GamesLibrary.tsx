import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Users } from 'lucide-react';
import { activeLang } from '../i18n';
import { gameCategories, games } from '../content/games';
import type { GameCategory } from '../content/games';

/** Accent-insensitive lowercase for search ("adivinanza" matches "Adivinánza"). */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export function GamesLibrary() {
  const { t } = useTranslation();
  const lang = activeLang();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GameCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return games.filter((g) => {
      if (category !== 'all' && !g.categories.includes(category)) return false;
      if (!q) return true;
      const haystack = normalize(`${g.name[lang]} ${g.tagline[lang]} ${g.name.en} ${g.name.es}`);
      return haystack.includes(q);
    });
  }, [query, category, lang]);

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-black">{t('games.title')}</h1>
        <p className="mt-1 text-zinc-400 [html:not(.dark)_&]:text-zinc-500">{t('games.desc')}</p>
      </header>

      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('games.searchPlaceholder')}
          aria-label={t('common.search')}
          className="min-h-[48px] w-full rounded-xl bg-stage-800 pl-10 pr-4 text-base placeholder:text-zinc-500 [html:not(.dark)_&]:bg-zinc-200"
        />
      </div>

      {/* Category filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t('games.title')}>
        <FilterChip active={category === 'all'} onClick={() => setCategory('all')}>
          {t('common.all')}
        </FilterChip>
        {(Object.keys(gameCategories) as GameCategory[]).map((key) => (
          <FilterChip key={key} active={category === key} onClick={() => setCategory(key)}>
            {gameCategories[key][lang]}
          </FilterChip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-zinc-500">{t('games.noResults')}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((g) => (
            <li key={g.id}>
              <Link
                to={`/games/${g.id}`}
                className="card flex flex-col gap-1 p-4 transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-lg font-bold">{g.name[lang]}</span>
                  <span className="flex shrink-0 items-center gap-1 text-sm text-zinc-400">
                    <Users className="h-4 w-4" aria-hidden />
                    {g.players[lang]}
                  </span>
                </div>
                <span className="text-sm text-zinc-400 [html:not(.dark)_&]:text-zinc-500">
                  {g.tagline[lang]}
                </span>
                <span className="mt-1 flex flex-wrap gap-1.5">
                  {g.categories.map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-spot-400/10 px-2.5 py-0.5 text-xs font-semibold text-spot-400"
                    >
                      {gameCategories[c as GameCategory]?.[lang] ?? c}
                    </span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[44px] shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
        active
          ? 'bg-spot-400 text-stage-950'
          : 'bg-stage-800 text-zinc-300 hover:bg-stage-700 [html:not(.dark)_&]:bg-zinc-200 [html:not(.dark)_&]:text-zinc-700'
      }`}
    >
      {children}
    </button>
  );
}
