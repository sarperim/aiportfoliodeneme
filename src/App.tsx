import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, Check, Compass, Mail, X } from 'lucide-react';
import {
  CORE_STACK,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type Project,
} from './data/portfolio';
import { ProjectModal } from './components/ProjectModal';

type CopySource = 'header' | 'hero' | 'footer' | 'modal' | null;

const SECTION_TRANSITION = {
  duration: 0.22,
  ease: [0.2, 0, 0, 1] as const,
};

export function App() {
  const [copiedSource, setCopiedSource] = useState<CopySource>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeStack, setActiveStack] = useState<string | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback((source: Exclude<CopySource, null>) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedSource(source);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedSource(null);
    }, 1800);
  }, []);

  const toggleStackFilter = (skill: string) => {
    setActiveStack((current) => (current === skill ? null : skill));
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle dusk horizon bar echoing the twilight ridge palette */}
      <div
        className="h-1 w-full bg-gradient-to-r from-light-primary-container via-light-secondary to-dusk-rose"
        aria-hidden="true"
      />

      <div className="min-h-screen flex flex-col justify-between max-w-4xl mx-auto px-page-margin py-gutter-xl md:py-section">
        {/* Compact Header */}
        <header className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-xl border-b border-light-outline-variant">
          <a
            href="#top"
            className="flex flex-wrap items-baseline gap-x-gutter-sm gap-y-gutter-xs group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
          >
            <span className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
              {PROFILE.name}
            </span>
            <span className="text-label-sm text-light-secondary">
              {PROFILE.title}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-gutter-md sm:gap-gutter-lg"
          >
            <a
              href="#work"
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              Work
            </a>
            <a
              href="#experience"
              className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              Experience
            </a>
            <button
              id="nav-contact-btn"
              type="button"
              onClick={() => handleCopyEmail('header')}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-md sm:px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              {copiedSource === 'header' && (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {copiedSource === 'header' ? 'Copied!' : 'Get in touch'}
              </span>
            </button>
          </nav>
        </header>

        {/* Main Content */}
        <main id="top" className="flex flex-col gap-section py-section">
          {/* Unified Engineering Profile Hero */}
          <motion.section
            aria-labelledby="hero-heading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SECTION_TRANSITION}
            className="flex flex-col items-start gap-gutter-lg"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container px-gutter-md py-gutter-xs text-label-sm text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PROFILE.focusBadge}</span>
            </a>

            <h1
              id="hero-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl"
            >
              {PROFILE.headline}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => handleCopyEmail('hero')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              >
                {copiedSource === 'hero' ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copiedSource === 'hero'
                    ? `Copied ${PROFILE.email}`
                    : 'Email me'}
                </span>
              </button>

              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-gutter-sm font-label text-label-lg text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>View experience</span>
              </a>

              <div className="flex items-center gap-gutter-md pl-gutter-xs">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.section>

          {/* Selected Work */}
          <motion.section
            id="work"
            aria-labelledby="work-heading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SECTION_TRANSITION, delay: 0.05 }}
            className="flex flex-col gap-gutter-lg scroll-mt-gutter-xl"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-md">
              <div className="flex items-baseline gap-gutter-md">
                <h2
                  id="work-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Selected work
                </h2>
                {activeStack && (
                  <button
                    type="button"
                    onClick={() => setActiveStack(null)}
                    className="inline-flex items-center gap-gutter-xs rounded-sm bg-light-surface-container px-gutter-sm py-gutter-xs text-label-sm text-light-primary transition-colors duration-state-change hover:bg-light-surface-variant cursor-pointer"
                  >
                    <span>Filtered: {activeStack}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
              <span className="text-label-sm text-light-secondary tabular-nums">
                2023–2026
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {PROJECTS.map((project) => {
                const isMatched =
                  !activeStack || project.tags.includes(activeStack);
                return (
                  <article
                    key={project.id}
                    className={`relative group h-full w-full text-left flex flex-col gap-gutter-sm rounded border p-gutter-lg transition-all duration-state-change ease-state-change focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-light-primary ${
                      activeStack && isMatched
                        ? 'border-light-primary bg-light-surface-container-low'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary hover:bg-light-surface-container-low'
                    } ${activeStack && !isMatched ? 'opacity-45' : 'opacity-100'}`}
                  >
                    <header className="flex w-full items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left focus:outline-none after:absolute after:inset-0 after:content-[''] cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <p className="text-label-sm text-light-secondary">
                          {project.meta}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-[18px] w-[18px] shrink-0 text-light-on-surface-variant group-hover:text-light-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
                        aria-hidden="true"
                      />
                    </header>
                    <div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {project.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.section>

          {/* Experience & Core Stack */}
          <motion.section
            id="experience"
            aria-labelledby="experience-heading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SECTION_TRANSITION, delay: 0.1 }}
            className="flex flex-col gap-gutter-lg scroll-mt-gutter-xl"
          >
            <h2
              id="experience-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Experience
            </h2>

            <div className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {EXPERIENCE.map((item) => {
                const isMatched =
                  !activeStack || item.tags.includes(activeStack);
                return (
                  <div
                    key={item.id}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-gutter-sm py-gutter-md items-baseline transition-opacity duration-state-change ${
                      activeStack && !isMatched ? 'opacity-45' : 'opacity-100'
                    }`}
                  >
                    <span className="md:col-span-3 text-label-sm text-light-secondary tabular-nums">
                      {item.period}
                    </span>
                    <div className="md:col-span-9 flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {item.role} · {item.company}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Stack & Focus Chips */}
            <div
              className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
              role="group"
              aria-label="Filter highlights by core stack"
            >
              <span className="text-label-sm text-light-on-surface-variant pr-gutter-xs">
                Core stack:
              </span>
              {CORE_STACK.map((skill) => {
                const isActive = activeStack === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => toggleStackFilter(skill)}
                    className={`inline-flex items-center gap-gutter-xs rounded-sm border px-gutter-sm py-gutter-xs text-label-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                      isActive
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-secondary hover:text-light-secondary'
                    }`}
                  >
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </motion.section>
        </main>

        {/* Minimal Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
          <span className="font-body text-body-md text-light-on-surface-variant">
            {PROFILE.location}
          </span>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => handleCopyEmail('footer')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
            >
              {copiedSource === 'footer' && (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {copiedSource === 'footer'
                  ? `Copied ${PROFILE.email}`
                  : PROFILE.email}
              </span>
            </button>
          </div>
        </footer>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCopyEmail={() => handleCopyEmail('modal')}
        emailCopied={copiedSource === 'modal'}
        email={PROFILE.email}
      />
    </MotionConfig>
  );
}

export default App;
