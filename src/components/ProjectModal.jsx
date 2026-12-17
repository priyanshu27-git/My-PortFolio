import { useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, Lock, X } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

export const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previousFocusedElement = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move keyboard focus into the dialog when it opens.
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (
        previousFocusedElement &&
        typeof previousFocusedElement.focus === "function"
      ) {
        previousFocusedElement.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-background/80 backdrop-blur-md transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-summary"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-2xl glow-border"
      >
        {/* Pinned Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-8 pb-4 sm:pb-5 border-b border-border/60 shrink-0">
          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Case Study
            </span>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-3xl font-bold text-foreground mt-1"
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-xs sm:text-base text-secondary-foreground mt-1">
                {project.subtitle}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} case study`}
            className="shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full glass text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-8 pt-5 sm:pt-6">
          {/* Preview Image */}
          <div className="relative overflow-hidden rounded-xl border border-border aspect-video mb-6">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Summary */}
          <p
            id="project-modal-summary"
            className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6"
          >
            {project.description}
          </p>

          {/* Architecture & Highlights */}
          {project.highlights?.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
                Architecture &amp; Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border/60 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Live Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            {project.isPrivateRepo || !project.githubUrl ? (
              <span className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary/70 border border-border text-sm text-muted-foreground">
                <Lock className="w-4 h-4" aria-hidden="true" />
                Private Repo
              </span>
            ) : (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <SiGithub className="w-4 h-4" />
                GitHub Repository
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
