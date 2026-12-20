import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { scrollToSection } from '../utils/scroll';
import { useTheme } from '../hooks/useTheme';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useLanguage } from '../hooks/useLanguage';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { activeSection, scrollProgress } = useScrollSpy(SECTION_IDS);
  const { lang, toggleLang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToSection(href);
  };

  const themeLabel = isDark ? t.toggleThemeToLight : t.toggleThemeToDark;

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[1px]"
        />
      )}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'glassmorphism py-3 shadow-md'
            : 'bg-transparent py-5'
        }`}
      >
      {/* Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-transparent pointer-events-none" aria-hidden="true">
        <div
          className="h-full w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center space-x-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-dark-bg"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-heading font-extrabold text-white text-base sm:text-lg shadow-lg group-hover:scale-105 transition-transform">
                {PROFILE.initials}
              </div>
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
                {PROFILE.brand}
              </span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-2 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                    isActive
                      ? 'text-emerald-700 dark:text-cyan-300 bg-emerald-500/10 dark:bg-cyan-500/10 font-semibold'
                      : 'font-medium text-gray-700 hover:text-emerald-700 dark:text-gray-300 dark:hover:text-cyan-300'
                  }`}
                >
                  {link.label[lang]}
                </a>
              );
            })}
          </div>

          {/* Controls: Language Toggle, Theme Toggle & Mobile Toggle */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.toggleLangLabel}
              title={t.toggleLangLabel}
              className="px-2.5 py-2 rounded-xl text-xs font-bold tracking-wide bg-gray-100/80 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 text-gray-700 dark:text-gray-200 hover:border-emerald-500/40 dark:hover:border-cyan-500/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {lang === 'id' ? 'ID' : 'EN'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="p-2 sm:p-2.5 rounded-xl bg-gray-100/80 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700/80 hover:border-emerald-500/40 dark:hover:border-cyan-500/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* Mobile/Tablet Menu Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 sm:p-2.5 rounded-xl text-gray-700 hover:text-emerald-700 dark:text-gray-300 dark:hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
                aria-label={t.toggleMenu}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!isOpen}
        className={`lg:hidden absolute top-full left-0 w-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain glassmorphism shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 transform scale-y-100' : 'opacity-0 transform scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 bg-white/90 dark:bg-dark-surface/90">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                tabIndex={isOpen ? 0 : -1}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-3 rounded-xl text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? 'bg-emerald-500/15 dark:bg-cyan-500/15 text-emerald-700 dark:text-cyan-300 font-semibold'
                    : 'font-medium text-gray-800 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-gray-200 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300'
                }`}
              >
                {link.label[lang]}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
    </>
  );
}
