import { Code2, Wrench, BookOpen, ChevronRight, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_TOOLS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const CATEGORY_ICONS = {
  code: <Code2 className="w-6 h-6 text-emerald-500" />,
  wrench: <Wrench className="w-6 h-6 text-cyan-500" />,
  book: <BookOpen className="w-6 h-6 text-emerald-500" />,
};

export default function Skills() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].skills;

  return (
    <section
      id="skills"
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

        {/* Skills Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((category, catIndex) => (
              <div
                key={catIndex}
                className={`p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-dark-card/60 backdrop-blur-md border shadow-xl transition-all duration-300 ${category.colorClass}`}
              >
                {/* Category Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 rounded-2xl ${category.iconBgClass} shadow-sm flex-shrink-0`}>
                    {CATEGORY_ICONS[category.iconKey]}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white">
                    {category.title[lang]}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className={`p-4 rounded-xl bg-gray-50 dark:bg-slate-800/90 border backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group flex items-start space-x-3 ${category.itemBorderClass}`}
                    >
                      <div className="mt-1 flex-shrink-0">
                        <ChevronRight className={`w-4 h-4 group-hover:translate-x-0.5 transition-transform ${category.chevronColorClass}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {skill.name}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {skill.desc[lang]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Tools & Lingkungan Kerja Bar */}
        <Reveal delay={180}>
          <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-white/90 dark:bg-dark-card/60 backdrop-blur-md border border-gray-200 dark:border-gray-800 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="p-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-heading text-gray-900 dark:text-white">
                {t.toolsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              {SKILL_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono font-medium px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-slate-800/90 border border-gray-200 dark:border-cyan-500/20 text-gray-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
