import { GraduationCap, School, MapPin, Calendar, BookOpen } from 'lucide-react';
import { EDUCATIONS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const EDUCATION_ICONS = {
  graduation: <GraduationCap className="w-6 h-6 text-emerald-500" />,
  school: <School className="w-6 h-6 text-cyan-500" />,
};

export default function Education() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].education;

  return (
    <section
      id="education"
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

        {/* Education Cards Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {EDUCATIONS.map((edu) => (
              <div
                key={edu.id}
                className="p-6 sm:p-8 rounded-3xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-gray-800 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
              >
                {/* Top Accent line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500" />

                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="p-3 bg-white dark:bg-slate-900/70 rounded-2xl shadow-md text-emerald-500 dark:text-cyan-400 flex-shrink-0">
                        {EDUCATION_ICONS[edu.iconKey]}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-cyan-400">
                          {edu.tag[lang]}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold font-heading text-gray-900 dark:text-white mt-0.5 break-words">
                          {edu.institution}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {edu.degree[lang]}
                    </div>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-gray-500 dark:text-gray-400">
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
                  <ul className="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400 list-disc list-outside pl-4 leading-relaxed">
                    {edu.details[lang].map((detail, idx) => (
                      <li key={idx}>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Course Focus Badges */}
                <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 flex items-center">
                    <BookOpen className={`w-3.5 h-3.5 mr-1 ${edu.accentColorClass}`} />
                    {edu.coursesLabel[lang]}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses[lang].map((course, idx) => (
                      <span
                        key={idx}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950/75 border text-gray-800 dark:text-slate-100 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 ${edu.badgeClass}`}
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
