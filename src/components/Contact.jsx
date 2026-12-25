import { useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Send, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';
import Reveal from './Reveal';

export default function Contact() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].contact;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'success', 'error', or null
  const copyTimerRef = useRef(null);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika izin clipboard ditolak browser
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (status === 'error') setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      return;
    }

    const emailTo = PROFILE.email;
    const emailSubject = encodeURIComponent(trimmedSubject || t.defaultSubject);

    const emailBody = encodeURIComponent(
      `${t.bodyName}: ${trimmedName}\n` +
      `${t.bodyEmail}: ${trimmedEmail}\n\n` +
      `${t.bodyMessage}:\n${trimmedMessage}`
    );

    // Buka email client menggunakan mailto
    window.location.href = `mailto:${emailTo}?subject=${emailSubject}&body=${emailBody}`;

    // Tampilkan notifikasi setelah memicu pengalihan mailto
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section
      id="contact"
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

        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

            {/* Contact Information Cards (Left) */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-4">
                {t.infoTitle}
              </h3>

              {/* Email Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth flex items-center justify-between gap-3 group">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                  <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {t.emailTitle}
                    </h4>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 select-all break-all sm:break-normal">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 flex-shrink-0 rounded-lg bg-slate-50 dark:bg-[#0c1426] border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500/50 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer flex items-center justify-center"
                  title={t.copyTitle}
                  aria-label={t.copyAria}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* GitHub Card */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/45 card-depth flex items-center gap-3 sm:gap-4 transition-colors group"
              >
                <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {t.githubTitle}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors break-words">
                    {PROFILE.githubLabel}
                  </p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/45 card-depth flex items-center gap-3 sm:gap-4 transition-colors group"
              >
                <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {t.linkedinTitle}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors break-words">
                    {PROFILE.linkedinLabel}
                  </p>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/45 card-depth flex items-center gap-3 sm:gap-4 transition-colors group"
              >
                <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {t.instagramTitle}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors break-words">
                    {PROFILE.instagramLabel}
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth flex items-center gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-500/12 border border-blue-100 dark:border-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {t.locationTitle}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 break-words">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              {/* Campus Address Note */}
              <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-[#0c1426] border border-blue-100 dark:border-slate-800 border-l-2 border-l-blue-500/60 dark:border-l-blue-400/50 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {PROFILE.location} — {PROFILE.campusAddress}
              </div>

            </div>

            {/* Form (Right) */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-card border border-slate-200/95 dark:border-slate-800 card-depth">
                <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white mb-6">
                  {t.formTitle}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {t.nameLabel}
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0c1426] border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder={t.namePlaceholder}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {t.emailLabel}
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0c1426] border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                        placeholder={t.emailPlaceholder}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {t.subjectLabel}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0c1426] border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                      placeholder={t.subjectPlaceholder}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0c1426] border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-none"
                      placeholder={t.messagePlaceholder}
                      required
                    />
                  </div>

                  {/* Status Messages */}
                  {status === 'success' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-medium"
                    >
                      {t.successMessage}
                    </div>
                  )}
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-400 text-xs sm:text-sm font-medium"
                    >
                      {t.errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-sm shadow-blue-600/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {t.submitButton}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
