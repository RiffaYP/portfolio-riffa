import { GraduationCap, Code2, Cpu, Database, Brain } from 'lucide-react';
import { ABOUT_INTERESTS, PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const ICON_CLASS =
  'w-5 h-5 text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors';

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
      className="py-20 bg-white dark:bg-dark-surface text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/70 dark:border-zinc-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-zinc-900 dark:text-zinc-50">
              {t.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Content Layout */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* Left Bio Card */}
            <div className="lg:col-span-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-dark-card border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-3 sm:gap-4 mb-6 pb-5 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-zinc-900 dark:text-zinc-50">
                      {PROFILE.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {t.bioSubtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {t.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      {paragraph.strong ? (
                        <>
                          {paragraph.before}
                          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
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
              <h3 className="text-lg font-bold font-heading mb-4 text-zinc-900 dark:text-zinc-100">
                {t.interestsTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_INTERESTS.map((interest, index) => (
                  <div
                    key={index}
                    className="group p-5 rounded-2xl bg-zinc-50 dark:bg-dark-card border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/40 transition-colors"
                  >
                    <div className="mb-4 inline-flex p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      {INTEREST_ICONS[interest.iconKey]}
                    </div>
                    <h4 className="text-base font-bold font-heading mb-1.5 text-zinc-900 dark:text-zinc-50">
                      {interest.title[lang]}
                    </h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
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
