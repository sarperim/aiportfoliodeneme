import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Moon, Sun } from 'lucide-react';
import {
  COMMUNITY,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  STACK_FILTERS,
  STACK_ITEMS,
  type StackCategory,
} from './data/portfolio';

const CARD_EASE = [0.16, 1, 0.3, 1] as const;

const cardMotion = (delay: number) => ({
  initial: { opacity: 0.92, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.22, delay, ease: CARD_EASE },
});

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [activeStackCategory, setActiveStackCategory] =
    useState<StackCategory>('all');
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('sarperim-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setEmailCopied(true);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setEmailCopied(false);
    }, 1800);
  }, []);

  const visibleStackItems =
    activeStackCategory === 'all'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === activeStackCategory);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full px-gutter-lg py-gutter-xl md:px-gutter-xl md:py-section">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          {/* Top Utility Bar */}
          <header className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {PROFILE.domain}
              </span>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary">
                <span
                  className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary"
                  aria-hidden="true"
                />
                <span className="font-label text-label-md">
                  {PROFILE.status}
                </span>
              </span>
            </div>

            <nav
              className="flex items-center gap-gutter-sm"
              aria-label="Hızlı erişim ve tema"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md">İletişim</span>
              </a>

              <button
                id="theme-toggle"
                type="button"
                onClick={handleToggleTheme}
                aria-pressed={isDark}
                aria-label="Koyu veya açık temaya geç"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface transition-all duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
                ) : (
                  <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
                )}
              </button>
            </nav>
          </header>

          {/* Main Bento Grid */}
          <main className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* 1. Hero / Profile Card (8 cols) */}
            <motion.article
              {...cardMotion(0)}
              className="md:col-span-6 lg:col-span-8 flex flex-col justify-between gap-gutter-xl p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                    {PROFILE.discipline}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {PROFILE.location}
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {PROFILE.name}
                </h1>

                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                  {PROFILE.bio}
                </p>
              </div>

              <footer className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                >
                  <span className="font-label text-label-md">
                    GitHub&apos;da İncele
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change ease-state-change hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                >
                  <span className="font-label text-label-md">LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change ease-state-change hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                >
                  <span className="font-label text-label-md">
                    {PROFILE.websiteLabel}
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </footer>
            </motion.article>

            {/* 2. Education & Quick Snapshot Card (4 cols) */}
            <motion.article
              {...cardMotion(0.02)}
              className="md:col-span-6 lg:col-span-4 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  {EDUCATION.label}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {EDUCATION.school}
                </h2>
              </header>

              <div className="flex flex-col gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                  <p className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                    {EDUCATION.degree}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-balance">
                    {EDUCATION.details}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                    <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      {EDUCATION.languagesLabel}
                    </span>
                    <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {EDUCATION.languagesValue}
                    </span>
                  </div>
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                    <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      {EDUCATION.focusLabel}
                    </span>
                    <span className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {EDUCATION.focusValue}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* 3 & 4. Featured GitHub Projects (6 cols each) */}
            {PROJECTS.map((project, index) => (
              <motion.article
                key={project.id}
                {...cardMotion(0.04 + index * 0.02)}
                className="md:col-span-3 lg:col-span-6 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-card-hover ease-card-hover hover:border-light-primary dark:hover:border-dark-primary"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div>
                      <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                        {project.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-primary dark:text-dark-primary">
                      {project.badge}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-gutter-xs">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
                  {project.primaryLink ? (
                    <a
                      href={project.primaryLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary rounded-sm"
                    >
                      <span>{project.primaryLink.label}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.secondaryText}
                    </span>
                  )}

                  <a
                    href={project.repoLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-gutter-xs font-label text-label-md rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                      project.repoLink.emphasize
                        ? 'text-light-primary dark:text-dark-primary hover:underline'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change'
                    }`}
                  >
                    <span>{project.repoLink.label}</span>
                    {project.repoLink.emphasize && (
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </a>
                </footer>
              </motion.article>
            ))}

            {/* 5. Tech Stack Card with Interactive Filter (5 cols) */}
            <motion.article
              {...cardMotion(0.08)}
              className="md:col-span-6 lg:col-span-5 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    Teknoloji Yığını
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Diller, frameworkler ve altyapı araçları
                  </p>
                </header>

                {/* Interactive Category Filter Chips */}
                <div
                  className="flex flex-wrap gap-gutter-xs"
                  role="group"
                  aria-label="Teknoloji kategorisi filtrele"
                >
                  {STACK_FILTERS.map((filter) => {
                    const active = activeStackCategory === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setActiveStackCategory(filter.id)}
                        aria-pressed={active}
                        className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary cursor-pointer ${
                          active
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                {/* Stack Tags */}
                <div id="stack-grid" className="flex flex-wrap gap-gutter-sm">
                  {visibleStackItems.map((item) => (
                    <span
                      key={item.label}
                      className="px-gutter-md py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>

              <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                + React / TypeScript / React Native
              </p>
            </motion.article>

            {/* 6. Experience Card (7 cols) */}
            <motion.article
              {...cardMotion(0.1)}
              className="md:col-span-6 lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Deneyim
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Kurumsal stajlar ve ürün teslimatları
                </p>
              </header>

              <div className="grid grid-cols-1 gap-gutter-md">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-gutter-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                        {exp.role}
                      </h3>
                      <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                        {exp.period}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>

            {/* 7. Community & Leadership Card (8 cols) */}
            <motion.article
              {...cardMotion(0.12)}
              className="md:col-span-4 lg:col-span-8 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  {COMMUNITY.eyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {COMMUNITY.title}
                </h2>
              </header>

              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                {COMMUNITY.description}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                {COMMUNITY.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-gutter-md py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>

            {/* 8. Contact & Stack Signature Card (4 cols) */}
            <motion.article
              {...cardMotion(0.14)}
              className="md:col-span-2 lg:col-span-4 flex flex-col justify-between gap-gutter-lg p-card-padding rounded-bento bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  İletişim
                </h2>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant break-all">
                  {PROFILE.email}
                </p>
              </header>

              <div className="flex flex-col gap-gutter-sm">
                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-gutter-sm w-full px-gutter-lg py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary cursor-pointer"
                >
                  {emailCopied ? (
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span id="copy-email-label" className="font-label text-label-md">
                    {emailCopied ? 'Kopyalandı!' : 'E-postayı Kopyala'}
                  </span>
                </button>
                <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
                  {PROFILE.stackSignature}
                </p>
              </div>
            </motion.article>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
