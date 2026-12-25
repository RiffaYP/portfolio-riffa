import { Code2, Wrench, BookOpen, ChevronRight, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_TOOLS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const CATEGORY_ICONS = {
  code: <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
  wrench: <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
  book: <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
};

export default function Skills() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].skills;

  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 border-t border-slate-200/70 dark:border-slate-800/70 transition-colors"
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

        {/* Skills Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, catIndex) => (
              <div
                key={catIndex}
                className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 flex-shrink-0">
                      {CATEGORY_ICONS[category.iconKey]}
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white truncate">
                      {category.title[lang]}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums flex-shrink-0">
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Skills List */}
                <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="py-3 first:pt-1 last:pb-0 -mx-2 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors group flex items-start gap-2.5"
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {skill.name}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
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
          <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold font-heading text-slate-900 dark:text-white">
                {t.toolsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              {SKILL_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-[#0c1426] border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-500/45 transition-colors"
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
