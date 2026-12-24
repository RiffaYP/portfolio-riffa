import { useState, useEffect, useRef } from 'react';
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
  const pendingScrollHrefRef = useRef(null);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 20 : false
  );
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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (pendingScrollHrefRef.current) {
        const targetHref = pendingScrollHrefRef.current;
        pendingScrollHrefRef.current = null;
        window.requestAnimationFrame(() => scrollToSection(targetHref));
      }
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (isOpen) {
      pendingScrollHrefRef.current = href;
      setIsOpen(false);
      return;
    }
    scrollToSection(href);
  };

  const themeLabel = isDark ? t.toggleThemeToLight : t.toggleThemeToDark;

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[1px]"
        />
      )}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'glassmorphism py-3'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-transparent pointer-events-none" aria-hidden="true">
          <div
            className="h-full w-full bg-blue-500 origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 gap-2">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="flex items-center space-x-2.5 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-dark-bg"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-600 group-hover:bg-blue-700 dark:group-hover:bg-blue-500 flex items-center justify-center font-heading font-extrabold text-white text-sm tracking-tight shadow-sm shadow-blue-600/25 transition-colors">
                  {PROFILE.initials}
                </div>
                <span className="font-heading font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                  {PROFILE.brand}
                  <span className="text-blue-600 dark:text-blue-400">.</span>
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
                    className={`px-3.5 py-1.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 font-semibold'
                        : 'font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {link.label[lang]}
                  </a>
                );
              })}
            </div>

            {/* Controls: Language Toggle, Theme Toggle & Mobile Toggle */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.toggleLangLabel}
                title={t.toggleLangLabel}
                className="h-9.5 min-w-[38px] inline-flex items-center justify-center px-2.5 rounded-lg text-xs font-mono font-bold tracking-wide bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {lang === 'id' ? 'ID' : 'EN'}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeLabel}
                title={themeLabel}
                className="h-9.5 min-w-[38px] inline-flex items-center justify-center p-2 rounded-lg bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {isDark ? (
                  <Sun className="w-4.5 h-4.5 text-amber-400" />
                ) : (
                  <Moon className="w-4.5 h-4.5 text-slate-700" />
                )}
              </button>

              {/* Mobile/Tablet Menu Button */}
              <div className="lg:hidden">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="h-9.5 min-w-[38px] inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors cursor-pointer"
                  aria-label={t.toggleMenu}
                  aria-expanded={isOpen}
                >
                  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          aria-hidden={!isOpen}
          className={`lg:hidden absolute top-full left-0 w-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-b border-slate-200 dark:border-slate-800 transition-all duration-200 ease-out origin-top ${
            isOpen ? 'opacity-100 transform scale-y-100' : 'opacity-0 transform scale-y-0 pointer-events-none'
          }`}
        >
          <div className="px-4 pt-2 pb-5 space-y-1 bg-white/95 dark:bg-[#0a101f]/95 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  tabIndex={isOpen ? 0 : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-4 py-2.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                      : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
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
