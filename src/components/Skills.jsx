import { Code2, Wrench, BookOpen, ChevronRight, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_TOOLS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

const CATEGORY_ICONS = {
  code: <Code2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  wrench: <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  book: <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
};

export default function Skills() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].skills;

  return (
    <section
      id="skills"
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

        {/* Skills Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, catIndex) => (
              <div
                key={catIndex}
                className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-zinc-200 dark:border-zinc-800"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-5 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex-shrink-0">
                    {CATEGORY_ICONS[category.iconKey]}
                  </div>
                  <h3 className="text-lg font-bold font-heading text-zinc-900 dark:text-zinc-50">
                    {category.title[lang]}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-500/40 transition-colors group flex items-start space-x-2.5"
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                          {skill.name}
                        </div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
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
          <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-dark-card border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 flex-shrink-0">
              <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-emerald-600 dark:text-emerald-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold font-heading text-zinc-900 dark:text-zinc-100">
                {t.toolsTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              {SKILL_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/40 transition-colors"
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
