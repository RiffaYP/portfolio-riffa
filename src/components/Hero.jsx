import { Terminal, FileText, ArrowRight, Brain, Code, Database, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { scrollToSection } from '../utils/scroll';
import { useLanguage } from '../hooks/useLanguage';

export default function Hero() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;

  const handleViewProjects = (e) => {
    e.preventDefault();
    scrollToSection('#projects');
  };



  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-20 overflow-hidden bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors"
    >
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-emerald-500/5 dark:bg-emerald-600/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-cyan-500/5 dark:bg-cyan-600/5 blur-3xl" />

      {/* Floating Tech Icons in Background */}
      <div className="hidden lg:block absolute top-1/3 left-12 animate-float text-emerald-500/10 dark:text-emerald-500/5">
        <Code className="w-10 h-10" />
      </div>
      <div className="hidden lg:block absolute bottom-1/4 left-1/4 animate-float [animation-delay:2s] text-cyan-500/10 dark:text-cyan-500/5">
        <Database className="w-8 h-8" />
      </div>
      <div className="hidden lg:block absolute top-1/4 right-1/4 animate-float [animation-delay:4s] text-cyan-500/5 dark:text-cyan-500/3">
        <Brain className="w-9 h-9" />
      </div>
      <div className="hidden lg:block absolute bottom-1/3 right-12 animate-float [animation-delay:1s] text-emerald-500/5 dark:text-emerald-500/3">
        <Cpu className="w-10 h-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold text-xs uppercase tracking-wider animate-pulse-slow">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              {t.greeting} <br />
              <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-bold font-heading text-gray-700 dark:text-gray-300">
              {t.role}
            </p>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.intro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                onClick={handleViewProjects}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all text-center flex items-center justify-center gap-2 group cursor-pointer"
              >
                {t.viewProjects}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-emerald-500 dark:text-cyan-400" />
                {t.downloadCv}
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold bg-gray-900 hover:bg-gray-800 dark:bg-gray-900 dark:hover:bg-gray-950 text-white border border-gray-800 dark:border-gray-900 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                {t.github}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-white dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 hover:border-sky-500/60 hover:text-sky-600 dark:hover:border-sky-400/60 dark:hover:text-sky-300 shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-white dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 hover:border-pink-500/60 hover:text-pink-600 dark:hover:border-pink-400/60 dark:hover:text-pink-300 shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          {/* Hero Right Code Visual */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none relative mb-14 lg:mb-0">
            {/* Soft Glow behind the card */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 blur-xl opacity-40" />
            <div className="relative w-full rounded-2xl bg-slate-950 border border-cyan-500/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-900">
                <div className="flex items-center space-x-1.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-400 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                  <span>riffa_profile.js</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Code Editor Body */}
              <div className="p-4 sm:p-5 pb-16 sm:pb-20 md:pb-24 lg:pb-20 font-mono text-xs sm:text-sm text-gray-300 leading-relaxed overflow-x-auto">
                <pre>
                  <code>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">student</span> = &#123;
                    <br />
                    &nbsp;&nbsp;name:{' '}
                    <span className="text-emerald-400">
                      'Riffa Yudika Permana'
                    </span>
                    ,<br />
                    &nbsp;&nbsp;major:{' '}
                    <span className="text-emerald-400">
                      'Informatics Engineering'
                    </span>
                    ,<br />
                    &nbsp;&nbsp;university:{' '}
                    <span className="text-emerald-400">
                      'Universitas Lampung'
                    </span>
                    ,<br />
                    &nbsp;&nbsp;expectedGrad:{' '}
                    <span className="text-cyan-400">2028</span>,<br />
                    &nbsp;&nbsp;interests: [<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-emerald-400">'Web Dev'</span>,{' '}
                    <span className="text-emerald-400">'Programming'</span>,
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-emerald-400">'Databases'</span>,{' '}
                    <span className="text-emerald-400">'Computer Systems'</span>
                    ,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-emerald-400">'Software Development'</span>
                    <br />
                    &nbsp;&nbsp;],
                    <br />
                    &nbsp;&nbsp;skills: &#123;
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;languages: [<span className="text-yellow-400">'C++'</span>, <span className="text-yellow-400">'Java'</span>, <span className="text-yellow-400">'Python'</span>, <span className="text-yellow-400">'PHP'</span>, <span className="text-yellow-400">'JS'</span>],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;frameworks: [<span className="text-teal-400">'React'</span>, <span className="text-teal-400">'Tailwind'</span>, <span className="text-teal-400">'Laravel'</span>, <span className="text-teal-400">'Flutter'</span>],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;graphics: [<span className="text-cyan-400">'Three.js'</span>, <span className="text-cyan-400">'Canvas'</span>, <span className="text-cyan-400">'raylib'</span>]
                    <br />
                    &nbsp;&nbsp;&#125;,
                    <br />
                    &nbsp;&nbsp;openToCollaborate:{' '}
                    <span className="text-orange-400">true</span>
                    <br />
                    &#125;;
                    <br />
                    <br />
                    <span className="text-gray-500">{t.terminalComment}</span>
                    <br />
                    <span className="text-purple-400">console</span>.
                    <span className="text-blue-400">log</span>(
                    <span className="text-blue-400">student</span>.
                    <span className="text-emerald-400">name</span> +{' '}
                    <span className="text-emerald-400">&apos;{t.terminalOutput}&apos;</span>);
                  </code>
                </pre>
              </div>
            </div>

            {/* Floating Profile Image */}
            <div className="absolute -bottom-10 right-2 sm:right-4 lg:-bottom-12 lg:-right-4 xl:-right-8 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-2xl border-2 border-emerald-500/35 dark:border-cyan-500/30 bg-slate-950 p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] z-20 animate-float [animation-delay:1.5s]">
              <div className="w-full h-full rounded-xl overflow-hidden">
                <img
                  src="/profile-riffa.jpeg"
                  alt="Riffa Yudika Permana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
