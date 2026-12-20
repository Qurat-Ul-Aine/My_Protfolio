import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function getAudienceLabel(project: Project): string {
  if (project.type === 'client') {
    if (project.showClientName === false) {
      return 'Client project (name withheld)';
    }
    return project.clientName?.trim()
      ? `Client work · ${project.clientName.trim()}`
      : 'Client work';
  }
  if (project.type === 'competition') {
    const res = project.competitionResult?.trim();
    return res ? `Competition · ${res}` : 'Competition';
  }
  return 'Personal project';
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  const cs = project.caseStudy || {};
  const audienceLabel = getAudienceLabel(project);

  const hasRole = Boolean(project.role?.trim());
  const hasStack = Boolean(project.stack && project.stack.length > 0);
  const hasAiLayer = Boolean(project.aiLayer?.trim());
  const hasMetaRow = hasRole || hasStack || hasAiLayer;

  const hasCustomSections = Boolean(cs.customSections && cs.customSections.length > 0);
  const hasProblem = Boolean(cs.problem?.trim());
  const hasApproach = Boolean(cs.approachAndDecisions && cs.approachAndDecisions.length > 0);
  const hasArchitecture = Boolean(cs.architectureImage?.trim() || cs.architectureNotes?.trim());
  const hasMetrics = Boolean(cs.metrics && cs.metrics.length > 0);
  const hasResult = Boolean(cs.result?.trim());
  const hasLessons = Boolean(cs.lessons && cs.lessons.length > 0);

  let sectionNum = 0;
  const nextNum = () => {
    sectionNum += 1;
    return `0${sectionNum}.`;
  };

  const sectionAccents = ['#2DD4BF', '#7C5CFF', '#F472B6', '#FFB48A'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070D]/80 p-4 sm:p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto glass !bg-[#07070D]/88 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1B5]">
              <span className="font-semibold text-[#F5F5FA]">{audienceLabel}</span>
              {project.tags.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#2DD4BF]">
                    {project.tags.join(' · ')}
                  </span>
                </>
              )}
              {project.inProgress && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#FFB48A]">In progress</span>
                </>
              )}
            </div>

            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5FA] [text-wrap:balance]"
            >
              {project.title}
            </h2>

            {project.problem?.trim() && (
              <p className="text-sm font-semibold text-[#2DD4BF]">
                {project.problem}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="btn-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {hasMetaRow && !hasCustomSections && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-white/15 pb-6 text-sm">
              {hasRole && (
                <div>
                  <dt className="text-xs font-bold text-[#A1A1B5]">Role</dt>
                  <dd className="mt-1 text-[#F5F5FA]">{project.role}</dd>
                </div>
              )}
              {hasStack && (
                <div>
                  <dt className="text-xs font-bold text-[#A1A1B5]">Stack</dt>
                  <dd className="mt-1 text-xs font-medium text-[#A1A1B5]">
                    {project.stack!.join(' · ')}
                  </dd>
                </div>
              )}
              {hasAiLayer && (
                <div className="sm:col-span-2 pt-1">
                  <dt className="text-xs font-bold text-[#A1A1B5]">AI layer</dt>
                  <dd className="mt-1 text-[#F5F5FA]">{project.aiLayer}</dd>
                </div>
              )}
            </dl>
          )}

          {hasCustomSections ? (
            <div className="space-y-6">
              {cs.customSections!.map((section, sIdx) => (
                <div
                  key={section.title}
                  className={sIdx > 0 ? 'border-t border-white/15 pt-5' : ''}
                >
                  <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                    <span
                      className="text-xs font-bold mr-2 tabular-nums"
                      style={{ color: sectionAccents[sIdx % sectionAccents.length] }}
                    >
                      {nextNum()}
                    </span>
                    {section.title}
                  </h3>

                  {section.text && (
                    <p className="mt-2 text-sm sm:text-base leading-[1.65] text-[#A1A1B5]">
                      {section.text}
                    </p>
                  )}

                  {section.items && section.items.length > 0 && (
                    <ul className="mt-2.5 space-y-2 text-sm sm:text-base leading-[1.6] text-[#A1A1B5]">
                      {section.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]"
                          />
                          <span>
                            {item.label && (
                              <strong className="font-semibold text-[#F5F5FA]">
                                {item.label}:{' '}
                              </strong>
                            )}
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.chips && section.chips.length > 0 && (
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {section.chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-full border border-white/16 bg-white/6 px-3 py-1 text-xs font-semibold text-[#F5F5FA]/90"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}

                  {(section.badgeText || section.liveUrl) && (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {section.badgeText && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 px-3 py-1 text-xs font-bold text-[#2DD4BF]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]"
                          />
                          {section.badgeText}
                        </span>
                      )}

                      {section.liveUrl && (
                        <a
                          href={section.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary-pill inline-flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm whitespace-nowrap"
                        >
                          {section.liveLabel || 'Live Site'}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {hasProblem && (
                <div>
                  <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                    <span className="text-xs font-bold text-[#2DD4BF] mr-2 tabular-nums">
                      {nextNum()}
                    </span>
                    Overview
                  </h3>
                  <p className="mt-2 text-base leading-[1.6] text-[#A1A1B5]">
                    {cs.problem}
                  </p>
                </div>
              )}

            {hasApproach && (
              <div className={hasProblem ? 'border-t border-white/15 pt-5' : ''}>
                <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                  <span className="text-xs font-bold text-[#7C5CFF] mr-2 tabular-nums">
                    {nextNum()}
                  </span>
                  Capabilities &amp; decisions
                </h3>
                <ol className="mt-2.5 space-y-2.5 text-base leading-[1.6] text-[#A1A1B5]">
                  {cs.approachAndDecisions!.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-xs font-bold text-[#FFB48A] pt-1.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {hasArchitecture && (
              <div className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                  <span className="text-xs font-bold text-[#F472B6] mr-2 tabular-nums">
                    {nextNum()}
                  </span>
                  Architecture
                </h3>
                {cs.architectureImage?.trim() && (
                  <div className="mt-3 overflow-hidden rounded-2xl border border-white/18 bg-white/5">
                    <img
                      src={cs.architectureImage}
                      alt={cs.architectureImageAlt || `${project.title} architecture diagram`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                )}
                {cs.architectureNotes?.trim() && (
                  <p className="mt-3 text-base leading-[1.6] text-[#A1A1B5]">
                    {cs.architectureNotes}
                  </p>
                )}
              </div>
            )}

            {hasMetrics && (
              <div className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                  <span className="text-xs font-bold text-[#2DD4BF] mr-2 tabular-nums">
                    {nextNum()}
                  </span>
                  Metrics
                </h3>

                <div className="mt-3 hidden md:block overflow-x-auto rounded-2xl border border-white/18 bg-white/5">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="border-b border-white/15 bg-white/5 text-xs font-bold text-[#A1A1B5]">
                      <tr>
                        <th className="px-4 py-2.5">Metric</th>
                        <th className="px-4 py-2.5">Before</th>
                        <th className="px-4 py-2.5">After</th>
                        <th className="px-4 py-2.5">Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {cs.metrics!.map((m, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2.5 font-semibold text-[#F5F5FA]">{m.label}</td>
                          <td className="px-4 py-2.5 text-xs tabular-nums text-[#A1A1B5]">
                            {m.before || '—'}
                          </td>
                          <td className="px-4 py-2.5 text-xs tabular-nums font-bold text-[#2DD4BF]">
                            {m.after}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-[#A1A1B5]">
                            {m.note || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 md:hidden">
                  {cs.metrics!.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/18 bg-white/5 p-4 space-y-2 text-sm"
                    >
                      <p className="font-bold text-[#F5F5FA]">{m.label}</p>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs tabular-nums">
                        {m.before && (
                          <div>
                            <span className="text-[#A1A1B5]">Before: </span>
                            <span className="text-[#F5F5FA]">{m.before}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-[#A1A1B5]">After: </span>
                          <span className="font-bold text-[#2DD4BF]">{m.after}</span>
                        </div>
                      </div>
                      {m.note && <p className="text-xs text-[#A1A1B5]">{m.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hasResult && (
              <div className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                  <span className="text-xs font-bold text-[#2DD4BF] mr-2 tabular-nums">
                    {nextNum()}
                  </span>
                  Result
                </h3>
                <p className="mt-2 text-base leading-[1.6] font-semibold text-[#2DD4BF]">
                  {cs.result}
                </p>
              </div>
            )}

            {hasLessons && (
              <div className="border-t border-white/15 pt-5">
                <h3 className="text-lg font-extrabold text-[#F5F5FA]">
                  <span className="text-xs font-bold text-[#F472B6] mr-2 tabular-nums">
                    {nextNum()}
                  </span>
                  Lessons
                </h3>
                <ul className="mt-2.5 space-y-2 text-base leading-[1.6] text-[#A1A1B5]">
                  {cs.lessons!.map((lesson, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-xs font-bold text-[#FFB48A] pt-1.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl?.trim() && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-pill inline-flex items-center gap-1.5 px-5 py-2 text-sm whitespace-nowrap"
                >
                  {project.liveLabel || 'Live demo'}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl?.trim() && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-pill inline-flex items-center gap-1.5 px-4 py-2 text-sm whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Repository
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="btn-glass-pill px-5 py-2 text-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
