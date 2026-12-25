import { GraduationCap, Code2, Cpu, Database, Brain } from 'lucide-react';
import { ABOUT_INTERESTS, PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const ICON_CLASS = 'w-5 h-5 text-blue-600 dark:text-blue-400';

const INTEREST_ICONS = {
  code: <Code2 className={ICON_CLASS} />,
  database: <Database className={ICON_CLASS} />,
  cpu: <Cpu className={ICON_CLASS} />,
  brain: <Brain className={ICON_CLASS} />,
};

export default function About() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-dark-surface text-slate-900 dark:text-slate-100 border-t border-slate-200/70 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 tabular-nums">
                {t.eyebrow}
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-slate-900 dark:text-white">
              {t.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Content Layout */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* Left Bio Card */}
            <div className="lg:col-span-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth">
                <div className="flex items-center gap-3 sm:gap-4 mb-6 pb-5 border-b border-slate-200 dark:border-slate-800">
                  <div className="p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex-shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-white">
                      {PROFILE.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-blue-600/90 dark:text-blue-400/90 tabular-nums mt-0.5">
                      {t.bioSubtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {t.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      {paragraph.strong ? (
                        <>
                          {paragraph.before}
                          <strong className="font-semibold text-slate-900 dark:text-white">
                            {paragraph.strong}
                          </strong>
                          {paragraph.after}
                        </>
                      ) : (
                        paragraph.text
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Core Interests */}
            <div className="lg:col-span-6">
              <h3 className="text-lg font-bold font-heading mb-4 text-slate-900 dark:text-white">
                {t.interestsTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_INTERESTS.map((interest, index) => (
                  <div
                    key={index}
                    className="group p-5 rounded-2xl bg-slate-50/80 dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/45 card-depth transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="inline-flex p-2.5 rounded-lg bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20">
                        {INTEREST_ICONS[interest.iconKey]}
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-600 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h4 className="text-base font-bold font-heading mb-1.5 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {interest.title[lang]}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {interest.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
