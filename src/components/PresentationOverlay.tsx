import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

/**
 * Near-fullscreen, huge-type presentation mode. Minimal chrome so the phone
 * can be held up and read from a distance in a dark venue.
 */
export function PresentationOverlay({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    // Lock scroll behind the overlay.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-stage-950 text-zinc-50"
    >
      <div className="flex justify-end p-3">
        <button
          type="button"
          className="btn-icon text-zinc-300"
          aria-label={t('common.exitPresentation')}
          onClick={onClose}
        >
          <X className="h-7 w-7" aria-hidden />
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center overflow-hidden p-6 pb-16">
        {children}
      </div>
    </div>
  );
}
