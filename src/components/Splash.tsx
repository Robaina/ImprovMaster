import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Drama } from 'lucide-react';

const APP_NAME = 'ImprovMaster';
const HOLD_MS = 2600; // total time the splash stays before auto-dismissing
const EXIT_MS = 750; // curtain-opening exit transition

/**
 * Intro splash: a spotlight fades up on the logo, the wordmark pops in letter
 * by letter, then the screen parts like stage curtains to reveal the app.
 * Tap / press any key to skip. Under prefers-reduced-motion it shows briefly
 * with no animation.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const [exiting, setExiting] = useState(false);
  const finished = useRef(false);
  const reduced = useRef(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  ).current;

  useEffect(() => {
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      setExiting(true);
      // Global reduced-motion CSS collapses the exit transition, so skip the wait.
      window.setTimeout(onDone, reduced ? 50 : EXIT_MS);
    };
    const hold = window.setTimeout(finish, reduced ? 900 : HOLD_MS);
    const onKey = () => finish();
    const onTap = () => finish();
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onTap);
    return () => {
      window.clearTimeout(hold);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onTap);
    };
  }, [onDone, reduced]);

  return (
    <div
      className={`splash ${exiting ? 'splash-exit' : ''}`}
      role="presentation"
      aria-hidden={exiting}
    >
      {/* Curtain halves — they slide apart on exit to reveal the app */}
      <div className="splash-half splash-half-l" aria-hidden />
      <div className="splash-half splash-half-r" aria-hidden />

      <div className="splash-content">
        <div className="splash-spotlight" aria-hidden />
        <Drama className="splash-mask h-24 w-24 text-spot-400" aria-hidden />
        <p className="splash-word text-3xl font-black tracking-tight text-zinc-50">
          {APP_NAME.split('').map((ch, i) => (
            <span key={i} className="splash-letter" style={{ animationDelay: `${550 + i * 55}ms` }}>
              {ch}
            </span>
          ))}
        </p>
        <p className="splash-tagline text-base font-semibold text-zinc-400">{t('app.tagline')}</p>
      </div>
    </div>
  );
}
