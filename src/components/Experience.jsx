import { ClipboardList, Award, Calendar, CircleDot } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const EXPERIENCE_ICONS = {
  clipboard: <ClipboardList className="w-5 h-5" />,
  award: <Award className="w-5 h-5 animate-pulse-slow" />,
};

export default function Experience() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].experience;

  return (
    <section
      id="experience"
      className="py-20 bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors"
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

        {/* Timeline Layout */}
        <Reveal delay={100}>
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 -translate-x-1/2 hidden md:block" />
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 md:hidden" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {EXPERIENCES.map((exp, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={exp.id}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Timeline Badge (Circle) */}
                    <div className="absolute left-5 md:left-1/2 w-10 h-10 rounded-full bg-white dark:bg-dark-card border-2 border-emerald-500 dark:border-cyan-400 flex items-center justify-center -translate-x-1/2 z-10 shadow-md">
                      <span className="text-emerald-500 dark:text-cyan-400">{EXPERIENCE_ICONS[exp.iconKey]}</span>
                    </div>

                    {/* Empty spacer for desktop layout */}
                    <div className="w-full md:w-1/2 hidden md:block" />

                    {/* Experience Card */}
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] ml-12 md:ml-0 p-5 sm:p-6 rounded-3xl bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-800 shadow-xl transition-transform hover:-translate-y-1 duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          {exp.type[lang]}
                        </span>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 font-medium">
                          <Calendar className="w-3.5 h-3.5 mr-1" />
                          {exp.period}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold font-heading text-gray-900 dark:text-white min-w-0 break-words">
                        {exp.role[lang]}
                      </h3>
                      <h4 className="text-sm font-semibold text-gray-500 dark:text-cyan-400/90 mb-4 min-w-0 break-words">
                        {exp.organization[lang]}
                      </h4>

                      {/* Bullet Achievements */}
                      <ul className="space-y-2 mb-4">
                        {exp.bullets[lang].map((bullet, bIdx) => (
                          <li key={bIdx} className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex items-start space-x-1.5 leading-relaxed">
                            <CircleDot className="w-3 h-3 text-cyan-500 mt-1 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.alignment?.[lang] && (
                        <p className="pt-3 border-t border-gray-200 dark:border-gray-800 text-xs text-emerald-700 dark:text-cyan-300/90 leading-relaxed italic">
                          {exp.alignment[lang]}
                        </p>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
