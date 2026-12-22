import { useState } from 'react';
import { ExternalLink, Dumbbell, Joystick, Wind, BookOpen, Users, Video, Gamepad2, Swords, Crosshair, Eye, Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import ProjectIllustration from './ProjectIllustration';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';

const ICON_CLASS = 'w-5 h-5 text-zinc-600 dark:text-zinc-400';

const PROJECT_ICONS = {
  crosshair: <Crosshair className={ICON_CLASS} />,
  gamepad: <Gamepad2 className={ICON_CLASS} />,
  swords: <Swords className={ICON_CLASS} />,
  dumbbell: <Dumbbell className={ICON_CLASS} />,
  joystick: <Joystick className={ICON_CLASS} />,
  wind: <Wind className={ICON_CLASS} />,
  book: <BookOpen className={ICON_CLASS} />,
};

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export default function Projects() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].projects;
  const [filter, setFilter] = useState('all');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const visibleProjects = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const selectedProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-dark-surface text-zinc-900 dark:text-zinc-100 border-t border-zinc-200/70 dark:border-zinc-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-8 sm:mb-10">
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

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECT_CATEGORIES.map((cat) => {
              const count =
                cat.key === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.key).length;
              const isSelected = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setFilter(cat.key)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isSelected
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <span>{cat.label[lang]}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-xs font-mono leading-none ${
                      isSelected
                        ? 'bg-white/20 dark:bg-zinc-950/15 text-white dark:text-zinc-950'
                        : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => {
              const hasRepo = !!project.repo;
              const hasVideo = !!project.video;
              const hasLive = !!project.live;
              const projectLabel = project.label?.[lang] || t.groupProjectFallback;

              return (
                <article
                  key={project.id}
                  className="p-5 sm:p-6 rounded-2xl bg-zinc-50 dark:bg-dark-card border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 flex flex-col justify-between transition-all duration-200 group"
                >
                  <div>
                    {/* Illustration Frame */}
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      aria-label={`${t.details}: ${project.title}`}
                      className="relative overflow-hidden w-full rounded-xl p-5 bg-white dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center mb-5 cursor-pointer transition-colors group-hover:border-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-35 dark:opacity-20 bg-[radial-gradient(circle_at_1px_1px,currentColor_1px,transparent_0)] [background-size:16px_16px] text-zinc-400/60 dark:text-zinc-500/40 pointer-events-none"
                      />
                      {project.featured && (
                        <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                          <Sparkles className="w-3 h-3" />
                          {t.featured}
                        </span>
                      )}
                      <div className="relative z-10 w-full">
                        <ProjectIllustration projectId={project.id} />
                      </div>
                      <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-900/90 dark:bg-zinc-100/95 text-white dark:text-zinc-950 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
                        <Eye className="w-3 h-3" />
                        {t.clickHint}
                      </span>
                    </button>

                    {/* Info */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                        {project.category}
                      </span>
                      <div className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                        {PROJECT_ICONS[project.iconKey]}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-zinc-900 dark:text-zinc-50 mb-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="text-left hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-sm cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {project.desc[lang]}
                    </p>
                  </div>

                  {/* Action and Tech Badge list */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer py-1 rounded-md"
                        >
                          <Eye className="w-4 h-4" />
                          <span>{t.details}</span>
                        </button>

                        {hasLive && hasRepo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors rounded-md py-1"
                          >
                            {GITHUB_ICON}
                            <span>GitHub</span>
                          </a>
                        )}

                        {!hasLive && !hasRepo && !hasVideo && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            <Users className="w-4 h-4" />
                            {projectLabel}
                          </span>
                        )}
                      </div>

                      {hasLive ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto px-3.5 py-2 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-emerald-600 dark:bg-zinc-100 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors inline-flex items-center gap-1.5"
                        >
                          {t.openWebsite}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : hasRepo ? (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto px-3.5 py-2 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-emerald-600 dark:bg-zinc-100 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors inline-flex items-center gap-1.5"
                        >
                          {t.viewRepo}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : hasVideo ? (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto px-3.5 py-2 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-emerald-600 dark:bg-zinc-100 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors inline-flex items-center gap-1.5"
                        >
                          <Video className="w-3.5 h-3.5" />
                          {t.watchVideo}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <div className="ml-auto px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                          {t.noRepo}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
