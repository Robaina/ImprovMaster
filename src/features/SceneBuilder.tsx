import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Clapperboard,
  Copy,
  Dices,
  Expand,
  Heart,
  Lock,
  LockOpen,
  MapPin,
  RefreshCw,
  Target,
  Users,
} from 'lucide-react';
import { activeLang } from '../i18n';
import type { Bilingual } from '../content/types';
import { places } from '../content/places';
import { characters } from '../content/characters';
import { relationships } from '../content/relationships';
import { objectives } from '../content/objectives';
import { pickDifferent, pickMany } from '../lib/random';
import { copyText, haptic } from '../lib/feedback';
import { useFavorites } from '../lib/storage';
import { useToast } from '../components/Toast';
import { PresentationOverlay } from '../components/PresentationOverlay';

type FieldKey = 'place' | 'characters' | 'relationship' | 'objective';

type Scene = {
  place: Bilingual | null;
  characters: Bilingual[];
  relationship: Bilingual | null;
  objective: Bilingual | null;
};

const EMPTY_SCENE: Scene = { place: null, characters: [], relationship: null, objective: null };

const FIELD_META: Record<FieldKey, { icon: typeof MapPin; bank: readonly Bilingual[] }> = {
  place: { icon: MapPin, bank: places },
  characters: { icon: Users, bank: characters },
  relationship: { icon: Heart, bank: relationships },
  objective: { icon: Target, bank: objectives },
};

export function SceneBuilder() {
  const { t } = useTranslation();
  const lang = activeLang();
  const { showToast } = useToast();
  const { add } = useFavorites();

  const [scene, setScene] = useState<Scene>(EMPTY_SCENE);
  const [locks, setLocks] = useState<Record<FieldKey, boolean>>({
    place: false,
    characters: false,
    relationship: false,
    objective: false,
  });
  const [numCharacters, setNumCharacters] = useState(2);
  const [presenting, setPresenting] = useState(false);
  const [saved, setSaved] = useState(false);

  const started = scene.place !== null;

  /** Reroll every unlocked field (locked ones keep their value). */
  const generate = useCallback(() => {
    haptic();
    setSaved(false);
    setScene((prev) => ({
      place: locks.place && prev.place ? prev.place : pickDifferent(places, prev.place ?? undefined),
      characters:
        locks.characters && prev.characters.length > 0
          ? prev.characters
          : pickMany(characters, numCharacters),
      relationship:
        locks.relationship && prev.relationship
          ? prev.relationship
          : pickDifferent(relationships, prev.relationship ?? undefined),
      objective:
        locks.objective && prev.objective
          ? prev.objective
          : pickDifferent(objectives, prev.objective ?? undefined),
    }));
  }, [locks, numCharacters]);

  const rerollField = (key: FieldKey) => {
    haptic();
    setSaved(false);
    setScene((prev) => {
      if (key === 'characters') return { ...prev, characters: pickMany(characters, numCharacters) };
      const bank = FIELD_META[key].bank;
      return { ...prev, [key]: pickDifferent(bank, prev[key] ?? undefined) };
    });
  };

  const toggleLock = (key: FieldKey) =>
    setLocks((prev) => ({ ...prev, [key]: !prev[key] }));

  const sceneText = useCallback(
    (l: 'en' | 'es') => {
      if (!scene.place || !scene.relationship || !scene.objective) return '';
      const labels =
        l === 'es'
          ? { place: 'Lugar', characters: 'Personajes', relationship: 'Relación', objective: 'Objetivo' }
          : { place: 'Place', characters: 'Characters', relationship: 'Relationship', objective: 'Objective' };
      return [
        `${labels.place}: ${scene.place[l]}`,
        `${labels.characters}: ${scene.characters.map((c) => c[l]).join(' · ')}`,
        `${labels.relationship}: ${scene.relationship[l]}`,
        `${labels.objective}: ${scene.objective[l]}`,
      ].join('\n');
    },
    [scene],
  );

  const onCopyAll = async () => {
    const ok = await copyText(sceneText(lang));
    showToast(ok ? t('common.copied') : t('common.copyFailed'));
  };

  const onFavorite = () => {
    if (!started || saved) return;
    add({ kind: 'scene', text: { en: sceneText('en'), es: sceneText('es') } });
    setSaved(true);
    showToast(t('common.favorited'));
  };

  const fieldLabel: Record<FieldKey, string> = {
    place: t('scene.place'),
    characters: t('scene.characters'),
    relationship: t('scene.relationship'),
    objective: t('scene.objective'),
  };

  const fieldValue = (key: FieldKey): string => {
    if (key === 'characters') return scene.characters.map((c) => c[lang]).join(' · ');
    return scene[key]?.[lang] ?? '';
  };

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="text-2xl font-black">{t('scene.title')}</h1>
        <p className="mt-1 text-zinc-400 [html:not(.dark)_&]:text-zinc-500">{t('scene.desc')}</p>
      </header>

      {/* Number of characters */}
      <div className="flex items-center justify-between gap-3">
        <span id="numchars-label" className="font-semibold">
          {t('scene.numCharacters')}
        </span>
        <div role="group" aria-labelledby="numchars-label" className="flex gap-1.5">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={numCharacters === n}
              onClick={() => setNumCharacters(n)}
              className={`h-11 w-11 rounded-xl text-lg font-bold transition-colors ${
                numCharacters === n
                  ? 'bg-spot-400 text-stage-950'
                  : 'bg-stage-800 text-zinc-300 hover:bg-stage-700 [html:not(.dark)_&]:bg-zinc-200 [html:not(.dark)_&]:text-zinc-700'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* The scene card */}
      {started ? (
        <div className="card flex flex-col divide-y divide-white/5 p-0 [html:not(.dark)_&]:divide-zinc-100">
          {(Object.keys(FIELD_META) as FieldKey[]).map((key) => {
            const Icon = FIELD_META[key].icon;
            const locked = locks[key];
            return (
              <div key={key} className="flex items-start gap-3 p-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-spot-400" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-zinc-400 [html:not(.dark)_&]:text-zinc-500">
                    {fieldLabel[key]}
                  </p>
                  <p key={fieldValue(key)} className="animate-pop-in text-lg font-semibold leading-snug">
                    {fieldValue(key)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    className="btn-icon h-10 w-10"
                    aria-label={`${t('common.copy')}: ${fieldLabel[key]}`}
                    onClick={async () => {
                      const ok = await copyText(fieldValue(key));
                      showToast(ok ? t('common.copied') : t('common.copyFailed'));
                    }}
                  >
                    <Copy className="h-4 w-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className={`btn-icon h-10 w-10 ${locked ? 'text-spot-400' : ''}`}
                    aria-label={locked ? t('scene.unlock', { field: fieldLabel[key] }) : t('scene.lock', { field: fieldLabel[key] })}
                    aria-pressed={locked}
                    onClick={() => toggleLock(key)}
                  >
                    {locked ? <Lock className="h-5 w-5" aria-hidden /> : <LockOpen className="h-5 w-5" aria-hidden />}
                  </button>
                  <button
                    type="button"
                    className="btn-icon h-10 w-10"
                    aria-label={`${t('common.reroll')}: ${fieldLabel[key]}`}
                    disabled={locked}
                    onClick={() => rerollField(key)}
                  >
                    <RefreshCw className={`h-5 w-5 ${locked ? 'opacity-30' : ''}`} aria-hidden />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card flex min-h-[160px] items-center justify-center">
          <p className="text-lg text-zinc-500">{t('common.pressToStart')}</p>
        </div>
      )}

      <button type="button" className="btn-primary" onClick={generate}>
        {started ? <Dices className="h-6 w-6" aria-hidden /> : <Clapperboard className="h-6 w-6" aria-hidden />}
        {started ? t('scene.rerollUnlocked') : t('scene.generateScene')}
      </button>

      {started && (
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary text-sm" onClick={onCopyAll}>
            <Copy className="h-4 w-4" aria-hidden />
            {t('scene.copyAll')}
          </button>
          <button
            type="button"
            className={`btn-secondary text-sm ${saved ? 'text-spot-400' : ''}`}
            aria-pressed={saved}
            onClick={onFavorite}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden />
            {t('common.favorite')}
          </button>
          <button type="button" className="btn-secondary text-sm" onClick={() => setPresenting(true)}>
            <Expand className="h-4 w-4" aria-hidden />
            {t('common.presentation')}
          </button>
        </div>
      )}

      {presenting && started && (
        <PresentationOverlay onClose={() => setPresenting(false)}>
          <dl className="flex w-full max-w-2xl flex-col gap-6 text-center">
            {(Object.keys(FIELD_META) as FieldKey[]).map((key) => (
              <div key={key}>
                <dt className="text-sm font-bold uppercase tracking-widest text-spot-400">
                  {fieldLabel[key]}
                </dt>
                <dd className="mt-1 text-[clamp(1.4rem,5vw,2.8rem)] font-black leading-tight">
                  {fieldValue(key)}
                </dd>
              </div>
            ))}
          </dl>
        </PresentationOverlay>
      )}
    </div>
  );
}
