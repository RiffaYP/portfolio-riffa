import { useEffect, useRef } from 'react';
import { X, ExternalLink, Video, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import ProjectIllustration from './ProjectIllustration';
import { useLanguage } from '../hooks/useLanguage';
import { TRANSLATIONS } from '../data/translations';

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
    />
  </svg>
);

export default function ProjectModal({ project, onClose }) {
  const { lang } = useLanguage();
  const projectsT = TRANSLATIONS[lang].projects;
  const t = projectsT.modal;
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const container = dialogRef.current;
        if (!container) return;
        const focusable = container.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !container.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !container.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const features = project.features?.[lang] || [];
  const highlights = project.highlights?.[lang];
  const role = project.role?.[lang];
  const desc = project.desc?.[lang];
  const label = project.label?.[lang];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800 shadow-2xl text-slate-900 dark:text-slate-100 animate-modal-panel"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-blue-50 dark:bg-blue-500/12 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-500/25">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-500/30">
                  <Sparkles className="w-3 h-3" />
                  {projectsT.featured}
                </span>
              )}
              {label && (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {label}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold font-heading text-slate-900 dark:text-white leading-tight break-words"
            >
              {project.title}
            </h3>
            {role && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                {t.roleLabel}: <span className="text-slate-700 dark:text-slate-200">{role}</span>
              </p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="p-2 rounded-lg bg-slate-100 dark:bg-[#0c1426] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 sm:py-5 space-y-5 sm:space-y-6 flex-1">
          {/* Illustration */}
          <div className="relative overflow-hidden w-full rounded-xl p-3 sm:p-4 bg-blue-50/75 dark:bg-[#0c1426] border border-blue-100 dark:border-blue-500/20 flex items-center justify-center [&_svg]:h-24 sm:[&_svg]:h-32">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-45 dark:opacity-25 bg-[radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:16px_16px] text-blue-300/70 dark:text-blue-400/40 pointer-events-none"
            />
            <div className="relative z-10 w-full">
              <ProjectIllustration projectId={project.id} />
            </div>
          </div>

          {/* Overview */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              {t.overviewTitle}
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {desc}
            </p>
          </div>

          {/* Key Features */}
          {features.length > 0 && (
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {t.featuresTitle}
              </h4>
              <ul className="space-y-2.5">
                {features.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Highlights */}
          {highlights && (
            <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-[#0c1426] border border-blue-100 dark:border-blue-500/20">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                {t.highlightsTitle}
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {highlights}
              </p>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              {t.techTitle}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#0c1426] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1426]/60 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors inline-flex items-center gap-1.5 shadow-sm shadow-blue-600/20"
              >
                {t.openWebsite}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white transition-colors inline-flex items-center gap-1.5"
              >
                {GITHUB_ICON}
                {t.openGithub}
              </a>
            )}
            {project.video && (
              <a
                href={project.video}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white transition-colors inline-flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                {t.watchDemo}
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
