import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Share, Smartphone, X } from 'lucide-react';
import { usePersistentState } from '../lib/storage';

/** Chrome's install-prompt event; not yet in the TS DOM lib. */
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari's non-standard flag
    (navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function isIos(): boolean {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    // iPadOS 13+ masquerades as macOS but has a touchscreen
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

/**
 * Dismissable "install this app" banner.
 * - Android/Chrome/Edge: captures `beforeinstallprompt` and offers a real
 *   Install button that triggers the native dialog.
 * - iOS: browsers can't prompt, so it shows Share → Add to Home Screen
 *   instructions instead.
 * Hidden when already running as an installed app, and stays hidden once
 * dismissed (persisted) or after installation.
 */
export function InstallBanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = usePersistentState<boolean>(
    'improv.installBannerDismissed',
    false,
  );
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios] = useState(() => isIos() && !isStandalone());

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault(); // keep Chrome's mini-infobar from competing with ours
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstallEvent(null);
      setDismissed(true);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [setDismissed]);

  const show = !dismissed && !isStandalone() && (installEvent !== null || ios);
  if (!show) return null;

  const onInstall = async () => {
    if (!installEvent) return;
    setInstallEvent(null); // the event is single-use
    await installEvent.prompt();
    const { outcome } = await installEvent.userChoice;
    if (outcome === 'accepted') setDismissed(true);
  };

  return (
    <div
      role="region"
      aria-label={t('install.message')}
      className="mb-3 flex items-center gap-3 rounded-2xl bg-spot-400/10 p-3 ring-1 ring-spot-400/30"
    >
      <Smartphone className="h-6 w-6 shrink-0 text-spot-400" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-snug">{t('install.message')}</p>
        {ios && !installEvent && (
          <p className="mt-0.5 flex flex-wrap items-center gap-1 text-sm leading-snug text-zinc-300 [html:not(.dark)_&]:text-zinc-600">
            {t('install.iosBefore')}
            <Share className="inline h-4 w-4 text-spot-400" aria-label={t('install.iosShare')} />
            {t('install.iosAfter')}
          </p>
        )}
      </div>
      {installEvent && (
        <button
          type="button"
          className="btn-primary min-h-[44px] shrink-0 px-4 text-sm"
          onClick={onInstall}
        >
          {t('install.action')}
        </button>
      )}
      <button
        type="button"
        className="btn-icon shrink-0"
        aria-label={t('install.dismiss')}
        onClick={() => setDismissed(true)}
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
}
