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
    <footer className="bg-white dark:bg-dark-surface border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-1">
              {PROFILE.name}
              <span className="text-blue-600 dark:text-blue-400">.</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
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
                className="text-xs font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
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
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-dark-card border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              aria-label={t.backToTop}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 border-t border-slate-200 dark:border-slate-800" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {PROFILE.name}. {t.rights}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t.github}
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t.linkedin}
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t.instagram}
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t.email}
            </a>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
