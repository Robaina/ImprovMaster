import { useTranslation } from 'react-i18next';
import { useRegisterSW } from 'virtual:pwa-register/react';

/** PWA update flow: unobtrusive banner when a new version is deployed. */
export function UpdatePrompt() {
  const { t } = useTranslation();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4">
      <div className="card mx-auto flex max-w-md items-center justify-between gap-3">
        <p className="text-sm font-semibold">{t('pwa.updateReady')}</p>
        <div className="flex gap-2">
          <button type="button" className="btn-secondary text-sm" onClick={() => setNeedRefresh(false)}>
            {t('pwa.dismiss')}
          </button>
          <button
            type="button"
            className="btn-primary min-h-[44px] px-4 text-sm"
            onClick={() => updateServiceWorker(true)}
          >
            {t('pwa.reload')}
          </button>
        </div>
      </div>
    </div>
  );
}
