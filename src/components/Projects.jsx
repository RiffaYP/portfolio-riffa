import { useState } from 'react';
import { ExternalLink, Dumbbell, Joystick, Wind, BookOpen, Users, Video, Gamepad2, Swords, Crosshair } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';
import ProjectIllustration from './ProjectIllustration';
import Reveal from './Reveal';

const PROJECT_ICONS = {
  crosshair: <Crosshair className="w-8 h-8 text-emerald-500" />,
  gamepad: <Gamepad2 className="w-8 h-8 text-cyan-500" />,
  swords: <Swords className="w-8 h-8 text-indigo-500" />,
  dumbbell: <Dumbbell className="w-8 h-8 text-emerald-500" />,
  joystick: <Joystick className="w-8 h-8 text-cyan-500" />,
  wind: <Wind className="w-8 h-8 text-blue-500" />,
  book: <BookOpen className="w-8 h-8 text-indigo-500" />,
};

export default function Projects() {
  const [filter, setFilter] = useState('Semua');

  const visibleProjects = filter === 'Semua' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-dark-surface text-gray-900 dark:text-gray-100 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-gray-900 dark:text-white">
              Portofolio Proyek
            </h2>
            <div className="mt-2 h-1.5 w-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full mx-auto" />
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Koleksi proyek perangkat lunak yang saya bangun secara mandiri maupun terstruktur untuk mengeksplorasi ilmu komputer praktis.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface ${
                  filter === cat
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {visibleProjects.map((project) => {
            const hasRepo = !!project.repo;
            const hasVideo = !!project.video;
            const hasLive = !!project.live;
            const primaryUrl = project.live || project.repo || project.video;
            const githubIcon = (
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            );

            return (
              <article
                key={project.id}
                className={`p-5 sm:p-6 rounded-3xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-gray-800 shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${project.glowClass} group`}
              >
                <div>
                  {/* Illustration Frame */}
                  <div className="w-full rounded-2xl bg-white dark:bg-slate-900/60 p-4 border border-gray-100 dark:border-gray-800 flex items-center justify-center mb-6">
                    <ProjectIllustration projectId={project.id} />
                  </div>

                  {/* Info */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="max-w-[70%] px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                      {project.category}
                    </span>
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900/60 shadow-sm">
                      {PROJECT_ICONS[project.iconKey]}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white mb-2">
                    {primaryUrl ? (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-emerald-600 dark:hover:text-cyan-400 transition-colors rounded-sm"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Action and Tech Badge list */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono px-2.5 py-1 rounded bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    {hasLive && hasRepo ? (
                      <>
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-emerald-600 dark:text-gray-300 dark:hover:text-cyan-400 transition-colors rounded-lg py-1"
                        >
                          {githubIcon}
                          <span>GitHub</span>
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 text-xs font-bold rounded-xl bg-gray-900 hover:bg-emerald-600 dark:bg-gray-800 dark:hover:bg-cyan-600 text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                        >
                          Buka Website
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    ) : hasLive ? (
                      <>
                        <div className="text-sm font-semibold flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                          <ExternalLink className="w-4 h-4" />
                          <span>Demo Langsung</span>
                        </div>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 text-xs font-bold rounded-xl bg-gray-900 hover:bg-emerald-600 dark:bg-gray-800 dark:hover:bg-cyan-600 text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                        >
                          Buka Website
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    ) : hasRepo ? (
                      <>
                        <div className="text-sm font-semibold flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                          {githubIcon}
                          <span>GitHub</span>
                        </div>

                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 text-xs font-bold rounded-xl bg-gray-900 hover:bg-emerald-600 dark:bg-gray-800 dark:hover:bg-cyan-600 text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                        >
                          Lihat Repositori
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    ) : hasVideo ? (
                      <>
                        <div className="text-sm font-semibold flex items-center gap-1.5 text-red-600 dark:text-red-400">
                          <Video className="w-4.5 h-4.5 text-red-500" />
                          <span>Demo Video</span>
                        </div>

                        <a
                          href={project.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 text-xs font-bold rounded-xl bg-gray-900 hover:bg-indigo-600 dark:bg-gray-800 dark:hover:bg-indigo-600 text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                        >
                          Tonton Demo Proyek
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    ) : (
                      <>
                        <div className="text-sm font-semibold flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                          <Users className="w-4 h-4" />
                          <span>{project.label || 'Proyek Kelompok'}</span>
                        </div>

                        <div className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-100 dark:bg-dark-card text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-800">
                          Tanpa Repositori
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        </Reveal>

      </div>
    </section>
  );
}
