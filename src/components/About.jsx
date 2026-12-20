import { GraduationCap, Code2, Cpu, Database, Brain } from 'lucide-react';
import { ABOUT_INTERESTS, PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const INTEREST_ICONS = {
  code: <Code2 className="w-6 h-6 text-emerald-500" />,
  database: <Database className="w-6 h-6 text-cyan-500" />,
  cpu: <Cpu className="w-6 h-6 text-blue-500" />,
  brain: <Brain className="w-6 h-6 text-purple-500" />,
};

export default function About() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-dark-surface text-gray-900 dark:text-gray-100 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-gray-900 dark:text-white">
              {t.title}
            </h2>
            <div className="mt-2 h-1.5 w-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mx-auto" />
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Content Layout */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Bio Card */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-xl relative overflow-hidden">
                {/* Decorative circle */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-emerald-500/10 blur-xl" />

                <div className="flex items-center gap-3 sm:gap-4 mb-6">
                  <div className="p-3.5 bg-emerald-100 dark:bg-emerald-500/10 rounded-2xl text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-gray-900 dark:text-white">
                      {PROFILE.name}
                    </h3>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                      {t.bioSubtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {t.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>
                      {paragraph.strong ? (
                        <>
                          {paragraph.before}
                          <strong>{paragraph.strong}</strong>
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
              <h3 className="text-2xl font-bold font-heading mb-6 text-gray-900 dark:text-white text-center lg:text-left">
                {t.interestsTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_INTERESTS.map((interest, index) => (
                  <div
                    key={index}
                    className="p-5 sm:p-6 rounded-2xl bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="mb-4 inline-flex p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-gray-100 dark:border-slate-700/60 shadow-sm">
                      {INTEREST_ICONS[interest.iconKey]}
                    </div>
                    <h4 className="text-lg font-bold font-heading mb-2 text-gray-900 dark:text-white">
                      {interest.title[lang]}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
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
