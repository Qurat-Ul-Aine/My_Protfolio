import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  ChevronDown,
  Database,
  Download,
  FileCode2,
  FileText,
  Github,
  Play,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { profile, Project as ModalProject, ProjectTag } from '../data/portfolio';
import { Project, projects } from '../data/projects';
import { RevealSection } from './RevealSection';

interface ProjectsSectionProps {
  onSelectProject?: (project: ModalProject) => void;
  onOpenLumoraCaseStudy?: () => void;
}

function getStackIcon(tech: string) {
  const key = tech.toLowerCase();
  if (key.includes('react')) return <Atom className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />;
  if (key.includes('typescript')) return <FileCode2 className="h-3.5 w-3.5 text-[#7C5CFF]" aria-hidden="true" />;
  if (key.includes('node')) return <Server className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />;
  if (key.includes('express')) return <Workflow className="h-3.5 w-3.5 text-[#FFB48A]" aria-hidden="true" />;
  if (key.includes('mongo') || key.includes('postgres') || key.includes('supabase')) {
    return <Database className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />;
  }
  return null;
}

const AI_KEYWORDS = [
  'ai', 'llm', 'rag', 'agent', 'openai', 'gemini', 'anthropic',
  'langchain', 'vector', 'embedding', 'recommendation', 'vapi',
];

const BACKEND_KEYWORDS = [
  'node', 'express', 'prisma', 'mysql', 'postgres', 'postgresql',
  'mongodb', 'socket.io', 'full-stack', 'full stack', 'api',
  'next.js', 'nest', 'django', 'fastapi', 'supabase',
];

function inferProjectTags(project: Project): ProjectTag[] {
  const haystack = [
    project.title,
    project.tagline,
    project.description,
    ...project.stack,
    ...project.features,
  ].join(' ').toLowerCase();

  const tags: ProjectTag[] = [];
  if (AI_KEYWORDS.some((keyword) => haystack.includes(keyword))) tags.push('AI');
  if (BACKEND_KEYWORDS.some((keyword) => haystack.includes(keyword))) tags.push('Full Stack');
  if (haystack.includes('seo') || haystack.includes('schema.org') || haystack.includes('sitemap')) {
    tags.push('Technical SEO');
  }
  if (tags.length === 0) tags.push('Full Stack');
  return tags;
}

function isUsableUrl(url?: string): url is string {
  const trimmed = url?.trim();
  if (!trimmed || (trimmed.startsWith('<') && trimmed.endsWith('>'))) return false;
  return !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}

function projectId(title: string): string {
  return `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function toModalProject(project: Project, tags: ProjectTag[]): ModalProject {
  return {
    id: projectId(project.title),
    title: project.title,
    type: 'client',
    showClientName: true,
    tags,
    problem: project.tagline,
    stack: project.stack,
    liveUrl: isUsableUrl(project.liveUrl) ? project.liveUrl.trim() : undefined,
    liveLabel: project.liveLabel,
    githubUrl: isUsableUrl(project.githubUrl) ? project.githubUrl.trim() : undefined,
    screenshot: project.image?.trim() || undefined,
    caseStudy: {
      problem: project.description,
      approachAndDecisions: project.features,
      customSections: project.caseStudySections,
    },
  };
}

export function ProjectsSection({
  onSelectProject,
  onOpenLumoraCaseStudy,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const orderedProjects = useMemo(() => {
    const withMeta = projects.map((project, originalIndex) => ({
      project,
      originalIndex,
      tags: inferProjectTags(project),
    }));

    return [...withMeta].sort((a, b) => {
      if (a.project.title === 'Life Ways Rehabilitation Center') return -1;
      if (b.project.title === 'Life Ways Rehabilitation Center') return 1;
      if (a.project.featured !== b.project.featured) {
        return a.project.featured ? -1 : 1;
      }
      return a.originalIndex - b.originalIndex;
    });
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative">
      <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center space-y-4 pb-12">
          <div className="inline-flex items-center gap-2 glass !rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Featured Projects</span>
          </div>
          <h2
            id="projects-heading"
            className="font-display-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#F5F5FA] [text-wrap:balance]"
          >
            Work that speaks for itself
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#A1A1B5]">
            Full-stack applications built for clients and teams, from database schema to user interface.
          </p>
        </div>

        <div className="space-y-3">
          {orderedProjects.map(({ project, tags }, index) => {
            const id = projectId(project.title);
            const triggerId = `${id}-trigger`;
            const panelId = `${id}-details`;
            const isExpanded = expandedProject === id;
            const hasImage = Boolean(project.image?.trim()) && !failedImages[project.title];
            const hasLive = isUsableUrl(project.liveUrl);
            const showLivePending = !hasLive && Boolean(project.showLivePlaceholder);
            const hasApk = isUsableUrl(project.apkUrl);
            const showApkButton = Boolean(project.apkUrl?.trim());
            const hasDemoVideo = isUsableUrl(project.demoVideoUrl);
            const showDemoVideoButton = Boolean(project.demoVideoUrl?.trim());
            const hasGithub = isUsableUrl(project.githubUrl);
            const canOpenCaseStudy =
              project.showCaseStudy !== false &&
              (project.caseStudyId === 'lumora'
                ? Boolean(onOpenLumoraCaseStudy)
                : Boolean(onSelectProject));

            return (
              <article
                key={id}
                className={`glass overflow-hidden transition-colors duration-200 ${
                  isExpanded ? 'border-white/30' : 'hover:border-white/25'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => setExpandedProject(isExpanded ? null : id)}
                    className="flex w-full items-start gap-4 px-4 py-5 text-left sm:items-center sm:px-6 sm:py-6 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2DD4BF]"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden shrink-0 font-display-anton text-3xl leading-none text-white/25 tabular-nums sm:block"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span className="text-lg font-extrabold tracking-tight text-[#F5F5FA] transition-colors group-hover:text-[#2DD4BF] sm:text-xl">
                          {project.title}
                        </span>
                        {project.badges?.map((badge, badgeIndex) => (
                          <span
                            key={badge}
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold sm:text-xs ${
                              badgeIndex === 0
                                ? 'border-[#2DD4BF]/35 bg-[#2DD4BF]/10 text-[#2DD4BF]'
                                : 'border-[#FFB48A]/35 bg-[#FFB48A]/10 text-[#FFB48A]'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-[#A1A1B5]">
                        {project.tagline}
                      </span>
                      <span className="mt-3 flex flex-wrap gap-1.5" aria-label="Technology tags">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-[#F5F5FA]/85 sm:text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 text-[#2DD4BF] transition-transform duration-200 sm:mt-0 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isExpanded}
                  className="border-t border-white/12"
                >
                  <div className="space-y-7 px-4 py-6 sm:px-6 sm:py-8">
                    {(hasImage || project.description) && (
                      <div className={`grid gap-6 ${hasImage ? 'items-start lg:grid-cols-12' : ''}`}>
                        {hasImage && (
                          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#07070D]/60 lg:col-span-5">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setFailedImages((previous) => ({
                                  ...previous,
                                  [project.title]: true,
                                }))
                              }
                              className="aspect-[16/10] w-full object-cover object-top"
                            />
                          </div>
                        )}
                        {project.description && (
                          <div className={hasImage ? 'space-y-2 lg:col-span-7' : 'space-y-2'}>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
                              Project overview
                            </h4>
                            <p className="text-sm leading-[1.75] text-[#A1A1B5]">
                              {project.details?.overview || project.description}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {project.chipGroups?.map((group) => (
                      <div key={group.label} className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                          {group.label}
                        </h4>
                        <ul aria-label={group.label} className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/14 bg-white/5 px-3 py-1 text-xs font-medium text-[#F5F5FA]/88"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {project.miniItems && project.miniItems.length > 0 && (
                      <ul aria-label="Project highlights" className="space-y-3">
                        {project.miniItems.map((item) => (
                          <li key={item.label} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]" />
                            <span>
                              <strong className="text-[#F5F5FA]">{item.label}:</strong>{' '}
                              {item.description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.highlights && project.highlights.length > 0 && (
                      <ul aria-label="Project highlights" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#F5F5FA]/85">
                        {project.highlights.map((item) => (
                          <li key={item} className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.details?.evaluationCriteria && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                          Evaluation dimensions
                        </h4>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {project.details.evaluationCriteria.map(({ label, weight }) => (
                            <li
                              key={label}
                              className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm"
                            >
                              <span className="text-[#F5F5FA]">{label}</span>
                              <span className="font-bold tabular-nums text-[#2DD4BF]">{weight}%</span>
                            </li>
                          ))}
                        </ul>
                        {project.details.scoringNote && (
                          <p className="text-sm leading-relaxed text-[#A1A1B5]">
                            {project.details.scoringNote}
                          </p>
                        )}
                      </div>
                    )}

                    {project.features.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                          Key features
                        </h4>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1B5]">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C5CFF]" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.details?.engineeringHighlights && (
                      <DetailList title="Engineering & security" items={project.details.engineeringHighlights} />
                    )}
                    {project.details?.challenges && (
                      <DetailList title="Challenges & learning" items={project.details.challenges} />
                    )}

                    {project.details?.status && (
                      <div className="rounded-2xl border border-[#FFB48A]/25 bg-[#FFB48A]/[0.06] p-4 sm:p-5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFB48A]">
                          Project status
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#F5F5FA]/85">
                          {project.details.status}
                        </p>
                      </div>
                    )}
                    {project.details?.plannedFeatures && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                          Planned — not yet implemented
                        </h4>
                        <ul className="flex flex-wrap gap-2">
                          {project.details.plannedFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="rounded-full border border-[#FFB48A]/25 bg-[#FFB48A]/[0.06] px-3 py-1.5 text-xs font-medium text-[#FFB48A]"
                            >
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.stack.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                          {project.stackLabel || 'Technology stack'}
                        </h4>
                        <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => {
                            const icon = project.showStackIcons ? getStackIcon(tech) : null;
                            return (
                              <li
                                key={tech}
                                className={`rounded-full border border-white/16 bg-white/6 px-3.5 py-1 text-xs font-semibold text-[#F5F5FA]/90 ${
                                  icon ? 'inline-flex items-center gap-1.5' : ''
                                }`}
                              >
                                {icon}
                                {tech}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {project.caseStudySections?.map((section) => (
                      <div key={section.title} className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                            {section.title}
                          </h4>
                          {section.badgeText && (
                            <span className="rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#2DD4BF]">
                              {section.badgeText}
                            </span>
                          )}
                        </div>
                        {section.text && (
                          <p className="text-sm leading-relaxed text-[#A1A1B5]">{section.text}</p>
                        )}
                        {section.items && (
                          <ul className="space-y-2">
                            {section.items.map((item) => (
                              <li key={`${section.title}-${item.label || item.text}`} className="text-sm leading-relaxed text-[#A1A1B5]">
                                {item.label && <strong className="text-[#F5F5FA]">{item.label}: </strong>}
                                {item.text}
                              </li>
                            ))}
                          </ul>
                        )}
                        {section.chips && (
                          <ul className="flex flex-wrap gap-1.5">
                            {section.chips.map((chip) => (
                              <li key={chip} className="rounded-full border border-white/14 bg-white/5 px-3 py-1 text-xs text-[#F5F5FA]/85">
                                {chip}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                    <div className="flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                      {hasLive ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          {project.liveLabel || 'Live Demo'}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : showLivePending ? (
                        <span
                          aria-disabled="true"
                          className="btn-glass-pill inline-flex cursor-default items-center gap-2 px-5 py-2.5 text-xs opacity-70 sm:text-sm"
                        >
                          {project.liveLabel || 'Live Site'} — URL pending
                        </span>
                      ) : null}

                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          GitHub
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubRepositoryPending && (
                        <span
                          aria-disabled="true"
                          title="Add the project repository URL to src/data/projects.ts"
                          className="btn-glass-pill inline-flex cursor-default items-center gap-2 px-5 py-2.5 text-xs opacity-70 sm:text-sm"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          GitHub URL not provided
                        </span>
                      )}
                      {showApkButton && hasApk && (
                        <a href={project.apkUrl} target="_blank" rel="noopener noreferrer" className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm">
                          <Download className="h-4 w-4" aria-hidden="true" /> Download APK
                        </a>
                      )}
                      {showDemoVideoButton && hasDemoVideo && (
                        <a href={project.demoVideoUrl} target="_blank" rel="noopener noreferrer" className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm">
                          <Play className="h-4 w-4" aria-hidden="true" /> Demo Video
                        </a>
                      )}
                      {canOpenCaseStudy && (
                        <button
                          type="button"
                          onClick={() => {
                            if (project.caseStudyId === 'lumora' && onOpenLumoraCaseStudy) {
                              onOpenLumoraCaseStudy();
                            } else if (onSelectProject) {
                              onSelectProject(toModalProject(project, tags));
                            }
                          }}
                          className="btn-glass-pill inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-xs sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          Open detailed case study
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {profile.githubUrl && (
          <div className="mt-10 flex justify-center">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-pill inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <Github className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
              Explore All My Repositories
              <ArrowRight className="h-4 w-4 text-[#A1A1B5]" aria-hidden="true" />
            </a>
          </div>
        )}
      </RevealSection>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1B5]">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB48A]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
