import { ClipboardList, Award, Calendar, CircleDot } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const EXPERIENCE_ICONS = {
  clipboard: <ClipboardList className="w-4.5 h-4.5" />,
  award: <Award className="w-4.5 h-4.5" />,
};

export default function Experience() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].experience;

  return (
    <section
      id="experience"
      className="py-20 bg-zinc-50 dark:bg-dark-bg text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/70 dark:border-zinc-800/70 transition-colors"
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

        {/* Timeline Layout */}
        <Reveal delay={100}>
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2 hidden md:block" />
            <div className="absolute left-5 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 md:hidden" />

            {/* Timeline Items */}
            <div className="space-y-8 md:space-y-10">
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
                    <div className="absolute left-5 md:left-1/2 w-10 h-10 rounded-full bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center -translate-x-1/2 z-10">
                      <span className="text-emerald-600 dark:text-emerald-400">{EXPERIENCE_ICONS[exp.iconKey]}</span>
                    </div>

                    {/* Empty spacer for desktop layout */}
                    <div className="w-full md:w-1/2 hidden md:block" />

                    {/* Experience Card */}
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] ml-12 md:ml-0 p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono font-medium uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/20">
                          {exp.type[lang]}
                        </span>
                        <div className="flex items-center text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          <Calendar className="w-3.5 h-3.5 mr-1" />
                          {exp.period}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold font-heading text-zinc-900 dark:text-zinc-50 min-w-0 break-words">
                        {exp.role[lang]}
                      </h3>
                      <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-4 min-w-0 break-words">
                        {exp.organization[lang]}
                      </h4>

                      {/* Bullet Achievements */}
                      <ul className="space-y-2 mb-4">
                        {exp.bullets[lang].map((bullet, bIdx) => (
                          <li key={bIdx} className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 flex items-start space-x-2 leading-relaxed">
                            <CircleDot className="w-3 h-3 text-emerald-500 mt-1.5 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.alignment?.[lang] && (
                        <p className="pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed italic">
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
