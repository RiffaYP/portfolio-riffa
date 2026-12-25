import { GraduationCap, School, MapPin, Calendar, BookOpen } from 'lucide-react';
import { EDUCATIONS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const EDUCATION_ICONS = {
  graduation: <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
  school: <School className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
};

export default function Education() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].education;

  return (
    <section
      id="education"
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

        {/* Education Cards Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EDUCATIONS.map((edu) => (
              <div
                key={edu.id}
                className="p-6 sm:p-8 rounded-2xl bg-slate-50/80 dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/45 card-depth flex flex-col justify-between transition-colors"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="p-2.5 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl flex-shrink-0">
                        {EDUCATION_ICONS[edu.iconKey]}
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {edu.tag[lang]}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-white mt-0.5 break-words">
                          {edu.institution}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5">
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {edu.degree[lang]}
                    </div>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {edu.period[lang]}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2 mb-6 text-sm text-slate-600 dark:text-slate-300/90 list-disc list-outside pl-4 leading-relaxed">
                    {edu.details[lang].map((detail, idx) => (
                      <li key={idx}>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Course Focus Badges */}
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1.5 text-blue-600 dark:text-blue-400" />
                    {edu.coursesLabel[lang]}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses[lang].map((course, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white dark:bg-[#0c1426] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
