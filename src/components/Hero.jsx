import { useState } from 'react';
import { Terminal, FileText, ArrowRight, Play, Copy, Check } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { scrollToSection } from '../utils/scroll';
import { useLanguage } from '../hooks/useLanguage';

const buildProfileSnippet = (comment, output) =>
  [
    'const student = {',
    "  name: 'Riffa Yudika Permana',",
    "  major: 'Informatics Engineering',",
    "  university: 'Universitas Lampung',",
    '  expectedGrad: 2028,',
    '  interests: [',
    "    'Web Dev', 'Programming',",
    "    'Databases', 'Computer Systems',",
    "    'Software Development'",
    '  ],',
    '  skills: {',
    "    languages: ['C++', 'Java', 'Python', 'PHP', 'JS'],",
    "    frameworks: ['React', 'Tailwind', 'Laravel', 'Flutter'],",
    "    graphics: ['Three.js', 'Canvas', 'raylib']",
    '  },',
    '  openToCollaborate: true',
    '};',
    '',
    comment,
    `console.log(student.name + '${output}');`,
  ].join('\n');

export default function Hero() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;
  const [copiedCode, setCopiedCode] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [runCount, setRunCount] = useState(0);

  const handleViewProjects = (e) => {
    e.preventDefault();
    scrollToSection('#projects');
  };

  const handleCopyCode = async () => {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(buildProfileSnippet(t.terminalComment, t.terminalOutput));
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Abaikan jika izin clipboard ditolak browser
    }
  };

  const handleRunCode = () => {
    if (showOutput) {
      setShowOutput(false);
    } else {
      setRunCount((prev) => prev + 1);
      setShowOutput(true);
    }
  };

  const codeLines = [
    <><span className="text-zinc-400">const</span> <span className="text-zinc-100">student</span> = &#123;</>,
    <>&nbsp;&nbsp;name: <span className="text-emerald-400">&apos;Riffa Yudika Permana&apos;</span>,</>,
    <>&nbsp;&nbsp;major: <span className="text-emerald-400">&apos;Informatics Engineering&apos;</span>,</>,
    <>&nbsp;&nbsp;university: <span className="text-emerald-400">&apos;Universitas Lampung&apos;</span>,</>,
    <>&nbsp;&nbsp;expectedGrad: <span className="text-amber-300">2028</span>,</>,
    <>&nbsp;&nbsp;interests: [</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">&apos;Web Dev&apos;</span>, <span className="text-emerald-400">&apos;Programming&apos;</span>,</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">&apos;Databases&apos;</span>, <span className="text-emerald-400">&apos;Computer Systems&apos;</span>,</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">&apos;Software Development&apos;</span></>,
    <>&nbsp;&nbsp;],</>,
    <>&nbsp;&nbsp;skills: &#123;</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;languages: [<span className="text-zinc-200">&apos;C++&apos;</span>, <span className="text-zinc-200">&apos;Java&apos;</span>, <span className="text-zinc-200">&apos;Python&apos;</span>, <span className="text-zinc-200">&apos;PHP&apos;</span>, <span className="text-zinc-200">&apos;JS&apos;</span>],</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;frameworks: [<span className="text-zinc-200">&apos;React&apos;</span>, <span className="text-zinc-200">&apos;Tailwind&apos;</span>, <span className="text-zinc-200">&apos;Laravel&apos;</span>, <span className="text-zinc-200">&apos;Flutter&apos;</span>],</>,
    <>&nbsp;&nbsp;&nbsp;&nbsp;graphics: [<span className="text-zinc-200">&apos;Three.js&apos;</span>, <span className="text-zinc-200">&apos;Canvas&apos;</span>, <span className="text-zinc-200">&apos;raylib&apos;</span>]</>,
    <>&nbsp;&nbsp;&#125;,</>,
    <>&nbsp;&nbsp;openToCollaborate: <span className="text-emerald-300">true</span></>,
    <>&#125;;</>,
    <>&nbsp;</>,
    <><span className="text-zinc-500">{t.terminalComment}</span></>,
    <><span className="text-zinc-400">console</span>.<span className="text-zinc-100">log</span>(<span className="text-zinc-100">student</span>.<span className="text-emerald-400">name</span> + <span className="text-emerald-400">&apos;{t.terminalOutput}&apos;</span>);</>,
  ];

  const stats = [
    { value: PROJECTS.length, label: t.stats.projectsLabel },
    { value: SKILL_CATEGORIES[0].skills.length, label: t.stats.languagesLabel },
    { value: t.stats.campusValue, label: t.stats.campusLabel },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-20 overflow-hidden bg-zinc-50 dark:bg-dark-bg text-zinc-900 dark:text-zinc-100 transition-colors"
    >
      {/* Subtle Grid Background fading toward edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_40%,transparent_100%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono font-medium text-xs tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.1]">
              <span className="block text-xl sm:text-2xl font-medium font-sans text-zinc-500 dark:text-zinc-400 mb-2">
                {t.greeting}
              </span>
              {PROFILE.name}
              <span className="text-emerald-600 dark:text-emerald-400">.</span>
            </h1>

            <p className="text-lg sm:text-xl font-semibold font-heading text-zinc-700 dark:text-zinc-300">
              {t.role}
            </p>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t.intro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                onClick={handleViewProjects}
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-semibold bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors text-center flex items-center justify-center gap-2 group cursor-pointer"
              >
                {t.viewProjects}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                {t.downloadCv}
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3 rounded-xl font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white border border-zinc-900 dark:border-zinc-700 transition-colors flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                {t.github}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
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
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram
              </a>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800 max-w-md mx-auto lg:mx-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-dark-card border border-zinc-200 dark:border-zinc-800 text-center lg:text-left"
                >
                  <div className="font-heading font-extrabold text-base sm:text-xl text-zinc-900 dark:text-zinc-50 leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Right Code Visual */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none relative mb-14 lg:mb-0">
            <div className="relative w-full rounded-2xl bg-zinc-950 border border-zinc-800 shadow-xl overflow-hidden">
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800">
                <div className="flex items-center space-x-1.5 flex-shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-zinc-400 font-mono min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="truncate">riffa_profile.js</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleRunCode}
                    aria-label={t.terminal.runAria}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                      showOutput
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-zinc-800 hover:bg-emerald-500/15 text-emerald-400 border border-zinc-700 hover:border-emerald-500/40'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline">{t.terminal.run}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label={t.terminal.copyAria}
                    title={copiedCode ? t.terminal.copied : t.terminal.copyAria}
                    className="p-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-zinc-100 border border-zinc-700 transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Code Editor Body */}
              <div
                className={`p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs text-zinc-300 leading-relaxed overflow-x-auto ${
                  showOutput ? 'pb-4' : 'pb-16 sm:pb-20 md:pb-24 lg:pb-20'
                }`}
              >
                <div className="flex min-w-max">
                  {/* Line Numbers Gutter */}
                  <div
                    aria-hidden="true"
                    className="select-none text-zinc-600 text-right pr-3 border-r border-zinc-800 mr-3 flex flex-col"
                  >
                    {codeLines.map((_, idx) => (
                      <span key={idx}>{idx + 1}</span>
                    ))}
                  </div>
                  {/* Syntax-highlighted Code */}
                  <div className="flex flex-col">
                    {codeLines.map((line, idx) => (
                      <div key={idx}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Run Output Console */}
              {showOutput && (
                <div
                  key={runCount}
                  className="border-t border-zinc-800 bg-zinc-900/90 px-4 pt-3 pb-16 sm:pb-20 md:pb-24 lg:pb-20 font-mono text-xs animate-modal-panel"
                >
                  <div className="text-zinc-400 flex items-center gap-1.5">
                    <span className="text-emerald-400">$</span>
                    <span>node riffa_profile.js</span>
                  </div>
                  <div className="text-emerald-300 mt-1.5 break-words">
                    {PROFILE.name}
                    {t.terminalOutput}
                  </div>
                  <div className="text-zinc-400 mt-1 text-[11px]">
                    ✓ {t.terminal.exitOk}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Image */}
            <div className="absolute -bottom-10 right-2 sm:right-4 lg:-bottom-12 lg:-right-4 xl:-right-8 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-1 shadow-lg z-20">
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
