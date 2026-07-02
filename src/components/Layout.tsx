import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Drama, Heart, Home, Info, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../lib/storage';
import { InstallBanner } from './InstallBanner';
import { LanguageToggle } from './LanguageToggle';
import { UpdatePrompt } from './UpdatePrompt';

export function Layout() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the drawer on navigation.
  useEffect(() => setMenuOpen(false), [location.pathname]);

  // Close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/favorites', label: t('nav.favorites'), icon: Heart },
    { to: '/about', label: t('nav.about'), icon: Info },
  ];

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 pb-8 pt-3">
      <InstallBanner />
      <header className="mb-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 rounded-xl px-1 py-1">
          <Drama className="h-7 w-7 text-spot-400" aria-hidden />
          <span className="text-xl font-black tracking-tight">{t('app.name')}</span>
        </Link>
        <button
          type="button"
          className="btn-icon"
          aria-label={t('nav.menu')}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </header>

      {/* Hamburger drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 flex h-full w-72 max-w-[85vw] animate-pop-in flex-col gap-6 bg-stage-900 p-5 shadow-2xl [html:not(.dark)_&]:bg-white">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">{t('nav.menu')}</span>
              <button
                type="button"
                className="btn-icon"
                aria-label={t('nav.closeMenu')}
                onClick={() => setMenuOpen(false)}
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
                {t('nav.language')}
              </span>
              <LanguageToggle />
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
                {t('nav.theme')}
              </span>
              <button
                type="button"
                className="btn-secondary justify-start"
                aria-label={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" aria-hidden />
                ) : (
                  <Moon className="h-5 w-5" aria-hidden />
                )}
                {theme === 'dark' ? t('nav.light') : t('nav.dark')}
              </button>
            </div>

            <nav className="mt-2 flex flex-col gap-1" aria-label={t('nav.menu')}>
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center gap-3 rounded-xl px-3 font-semibold ${
                      isActive
                        ? 'bg-spot-400/15 text-spot-400'
                        : 'text-zinc-300 hover:bg-stage-800 [html:not(.dark)_&]:text-zinc-700 [html:not(.dark)_&]:hover:bg-zinc-100'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" aria-hidden />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <UpdatePrompt />
    </div>
  );
}
