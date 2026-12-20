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
    <footer className="bg-white dark:bg-dark-surface border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-heading font-extrabold text-xl bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent mb-1">
              {PROFILE.name}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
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
                className="text-xs font-semibold hover:text-emerald-500 dark:hover:text-cyan-400 transition-colors"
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
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-emerald-500 hover:text-white dark:hover:bg-cyan-500 text-gray-700 dark:text-gray-300 shadow-sm hover:shadow transition-all cursor-pointer"
              aria-label={t.backToTop}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200 dark:border-gray-800" />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {PROFILE.name}. {t.rights}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-500 transition-colors"
            >
              {t.github}
            </a>
            <span>•</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-500 transition-colors"
            >
              {t.linkedin}
            </a>
            <span>•</span>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors"
            >
              {t.instagram}
            </a>
            <span>•</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-emerald-500 transition-colors"
            >
              {t.email}
            </a>
            <span>•</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
