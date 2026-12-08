import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Mail, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  email: string;
}

export function ProjectModal({
  project,
  onClose,
  onCopyEmail,
  emailCopied,
  email,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-note-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/35 px-gutter-md py-gutter-lg backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-lowest"
          >
            {/* Subtle dusk horizon bar */}
            <div
              className="h-1 w-full shrink-0 bg-gradient-to-r from-light-primary-container via-light-secondary to-dusk-rose"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-gutter-lg overflow-y-auto p-gutter-lg md:p-gutter-xl">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="text-label-sm text-light-secondary tabular-nums">
                    {project.year} · {project.role}
                  </span>
                  <h2
                    id="case-note-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    {project.title}
                  </h2>
                  <p className="text-label-sm text-light-on-surface-variant">
                    {project.meta}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case note"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {project.summary}
              </p>

              {/* Key Outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-light-primary tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-label-sm text-light-on-surface-variant">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Architecture & Product Notes */}
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-lg text-light-on-surface">
                  Case notes
                </h3>
                <ul className="flex flex-col gap-gutter-sm">
                  {project.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface-variant"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-light-secondary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  {emailCopied ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {emailCopied ? `Copied ${email}` : 'Discuss this project'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
