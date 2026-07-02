import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Lightbulb, MessageSquareQuote, Users } from 'lucide-react';
import { activeLang } from '../i18n';
import { gameCategories, games } from '../content/games';
import type { GameCategory } from '../content/games';

/** Render howToPlay text: \n\n paragraphs, "- " lines become bullets. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('\n\n').map((block, i) => {
        const lines = block.split('\n');
        const bullets = lines.filter((l) => l.startsWith('- '));
        if (bullets.length > 0 && bullets.length === lines.length) {
          return (
            <ul key={i} className="my-2 list-disc space-y-1 pl-5">
              {bullets.map((l, j) => (
                <li key={j}>{l.slice(2)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="my-2">
            {block}
          </p>
        );
      })}
    </>
  );
}

export function GameDetail() {
  const { t } = useTranslation();
  const lang = activeLang();
  const { id } = useParams();
  const game = games.find((g) => g.id === id);

  if (!game) return <Navigate to="/games" replace />;

  return (
    <article className="flex flex-col gap-4">
      <Link
        to="/games"
        className="flex min-h-[44px] w-fit items-center gap-2 font-semibold text-zinc-400 hover:text-zinc-200 [html:not(.dark)_&]:text-zinc-500"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden />
        {t('games.backToLibrary')}
      </Link>

      <header>
        <h1 className="text-3xl font-black">{game.name[lang]}</h1>
        <p className="mt-1 text-lg text-zinc-400 [html:not(.dark)_&]:text-zinc-500">
          {game.tagline[lang]}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-stage-800 px-3 py-1 text-sm font-semibold [html:not(.dark)_&]:bg-zinc-200">
            <Users className="h-4 w-4" aria-hidden />
            {t('games.players')}: {game.players[lang]}
          </span>
          {game.categories.map((c) => (
            <span
              key={c}
              className="rounded-full bg-spot-400/10 px-3 py-1 text-sm font-semibold text-spot-400"
            >
              {gameCategories[c as GameCategory]?.[lang] ?? c}
            </span>
          ))}
        </div>
      </header>

      <section className="card">
        <h2 className="mb-1 text-lg font-bold">{t('games.howToPlay')}</h2>
        <div className="leading-relaxed text-zinc-200 [html:not(.dark)_&]:text-zinc-700">
          <RichText text={game.howToPlay[lang]} />
        </div>
      </section>

      {game.tips && (
        <section className="card border-l-4 border-spot-400">
          <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
            <Lightbulb className="h-5 w-5 text-spot-400" aria-hidden />
            {t('games.tips')}
          </h2>
          <div className="leading-relaxed text-zinc-200 [html:not(.dark)_&]:text-zinc-700">
            <RichText text={game.tips[lang]} />
          </div>
        </section>
      )}

      {game.example && (
        <section className="card">
          <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
            <MessageSquareQuote className="h-5 w-5 text-spot-400" aria-hidden />
            {t('games.example')}
          </h2>
          <div className="leading-relaxed text-zinc-300 [html:not(.dark)_&]:text-zinc-600">
            <RichText text={game.example[lang]} />
          </div>
        </section>
      )}

      {game.helperLink && (
        <Link to={game.helperLink} className="btn-primary">
          {t('games.openHelper')}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      )}
    </article>
  );
}
