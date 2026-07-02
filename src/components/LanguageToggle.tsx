import { useTranslation } from 'react-i18next';

/**
 * ES ⇄ EN slider. Both labels are always visible; the pill slides to the
 * active side.
 */
export function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const isEn = i18n.resolvedLanguage === 'en';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEn}
      aria-label={t('nav.language')}
      onClick={() => i18n.changeLanguage(isEn ? 'es' : 'en')}
      className="relative grid h-11 w-28 grid-cols-2 items-center rounded-full bg-stage-800 text-sm font-bold ring-1 ring-white/10 [html:not(.dark)_&]:bg-zinc-200 [html:not(.dark)_&]:ring-zinc-300"
    >
      <span
        aria-hidden
        className={`absolute top-1 h-9 w-[52px] rounded-full bg-spot-400 shadow transition-transform duration-200 motion-reduce:transition-none ${
          isEn ? 'translate-x-[56px]' : 'translate-x-1'
        }`}
      />
      <span className={`relative z-10 text-center ${isEn ? 'text-zinc-400 [html:not(.dark)_&]:text-zinc-500' : 'text-stage-950'}`}>
        ES
      </span>
      <span className={`relative z-10 text-center ${isEn ? 'text-stage-950' : 'text-zinc-400 [html:not(.dark)_&]:text-zinc-500'}`}>
        EN
      </span>
    </button>
  );
}
