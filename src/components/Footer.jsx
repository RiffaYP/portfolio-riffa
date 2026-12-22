import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { scrollToSection } from '../utils/scroll';
import { useLanguage } from '../hooks/useLanguage';

export default function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].footer;

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="bg-white dark:bg-dark-surface border-t border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100 mb-1">
              {PROFILE.name}
              <span className="text-emerald-600 dark:text-emerald-400">.</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.subtitle}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                {link.label[lang]}
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <div>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="p-2.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
              aria-label={t.backToTop}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 border-t border-zinc-200 dark:border-zinc-800" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-500 gap-4">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {PROFILE.name}. {t.rights}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t.github}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t.linkedin}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t.instagram}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {t.email}
            </a>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
