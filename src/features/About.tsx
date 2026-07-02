import { useTranslation } from 'react-i18next';
import { Drama } from 'lucide-react';

export function About() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-black">{t('about.title')}</h1>
      <div className="card flex flex-col gap-4 p-6">
        <Drama className="h-12 w-12 text-spot-400" aria-hidden />
        <p className="whitespace-pre-line leading-relaxed text-zinc-200 [html:not(.dark)_&]:text-zinc-700">
          {t('about.body')}
        </p>
        <p className="rounded-xl bg-spot-400/10 p-3 text-sm font-semibold text-spot-400">
          {t('about.install')}
        </p>
        <p className="text-sm text-zinc-500">{t('about.license')}</p>
      </div>
    </div>
  );
}
