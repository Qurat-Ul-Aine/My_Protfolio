import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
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
  if (key.includes('mongo')) return <Database className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />;
  return null;
}

const AI_KEYWORDS = [
  'ai',
  'llm',
  'rag',
  'agent',
  'openai',
  'gemini',
  'anthropic',
  'langchain',
  'vector',
  'embedding',
  'recommendation',
];

const BACKEND_KEYWORDS = [
  'node',
  'express',
  'prisma',
  'mysql',
  'postgres',
  'postgresql',
  'mongodb',
  'socket.io',
  'full-stack',
  'full stack',
  'api',
  'next.js',
  'nest',
  'django',
  'fastapi',
];

function inferProjectTags(project: Project): ProjectTag[] {
  const haystack = [
    project.title,
    project.tagline,
    project.description,
    ...project.stack,
    ...project.features,
  ]
    .join(' ')
    .toLowerCase();

  const tags: ProjectTag[] = [];
  if (AI_KEYWORDS.some((kw) => haystack.includes(kw))) {
    tags.push('AI');
  }
  if (BACKEND_KEYWORDS.some((kw) => haystack.includes(kw))) {
    tags.push('Full Stack');
  }
  if (
    haystack.includes('seo') ||
    haystack.includes('schema.org') ||
    haystack.includes('sitemap')
  ) {
    tags.push('Technical SEO');
  }
  if (tags.length === 0) {
    tags.push('Full Stack');
  }
  return tags;
}

function isUsableUrl(url?: string): url is string {
  const trimmed = url?.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('<') && trimmed.endsWith('>')) return false;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return false;
  return true;
}

function toModalProject(project: Project, tags: ProjectTag[]): ModalProject {
  return {
    id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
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

        <div className="space-y-6">
          {orderedProjects.map(({ project, tags }, index) => {
            const displayNumber = String(index + 1).padStart(2, '0');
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
                key={`${project.title}-${index}`}
                className="group glass glass-interactive p-6 sm:p-8 lg:p-10"
              >
                <div
                  className={
                    hasImage
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                      : 'space-y-5'
                  }
                >
                  {hasImage && (
                    <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-white/15 bg-[#07070D]/60">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.title]: true }))
                        }
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className={hasImage ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
                    {/* Big faded number + Title + optional badges */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <span
                          aria-hidden="true"
                          className="font-display-anton text-4xl sm:text-5xl text-white/18 tabular-nums select-none leading-none"
                        >
                          {displayNumber}
                        </span>

                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5FA] group-hover:text-[#2DD4BF] transition-colors [text-wrap:balance]">
                          {project.title}
                        </h3>

                        {project.badges && project.badges.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            {project.badges.map((badge, bIdx) => (
                              <span
                                key={badge}
                                className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                                  bIdx === 0
                                    ? 'border-[#2DD4BF]/35 bg-[#2DD4BF]/10 text-[#2DD4BF]'
                                    : 'border-[#FFB48A]/35 bg-[#FFB48A]/10 text-[#FFB48A]'
                                }`}
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {project.tagline && (
                        <p className="text-sm sm:text-base font-semibold text-[#2DD4BF]">
                          {project.tagline}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    {project.description && (
                      <p className="max-w-4xl text-sm sm:text-base leading-[1.7] text-[#A1A1B5]">
                        {project.description}
                      </p>
                    )}

                    {/* Optional Portals & Core modules chip rows */}
                    {project.chipGroups && project.chipGroups.length > 0 && (
                      <div className="space-y-3 pt-0.5">
                        {project.chipGroups.map((group) => (
                          <div key={group.label} className="space-y-1.5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1B5]">
                              {group.label}
                            </p>
                            <ul
                              aria-label={group.label}
                              className="flex flex-wrap items-center gap-1.5"
                            >
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="rounded-full border border-white/14 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-[#F5F5FA]/88"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Labeled mini-items */}
                    {project.miniItems && project.miniItems.length > 0 && (
                      <ul
                        aria-label="Project highlights"
                        className="max-w-4xl space-y-1.5 text-xs sm:text-sm leading-relaxed text-[#A1A1B5]"
                      >
                        {project.miniItems.map((item) => (
                          <li key={item.label} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]"
                            />
                            <span>
                              <strong className="font-semibold text-[#F5F5FA]">
                                {item.label}:
                              </strong>{' '}
                              {item.description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Optional small Highlights list */}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul
                        aria-label="Project highlights"
                        className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#F5F5FA]/82"
                      >
                        {project.highlights.map((item) => (
                          <li key={item} className="inline-flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech chips */}
                    {project.stack.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {project.stackLabel && (
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1B5]">
                            {project.stackLabel}
                          </p>
                        )}
                        <ul
                          aria-label={project.stackLabel || 'Technologies used'}
                          className="flex flex-wrap items-center gap-2"
                        >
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
                                <span>{tech}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {/* Action buttons */}
                    {(hasLive ||
                      showLivePending ||
                      showApkButton ||
                      showDemoVideoButton ||
                      hasGithub ||
                      canOpenCaseStudy) && (
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {hasLive ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                          >
                            {project.liveLabel || 'Live Demo'}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          showLivePending && (
                            <span
                              aria-disabled="true"
                              title="Live deployment URL pending"
                              className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap opacity-70 cursor-default"
                            >
                              {project.liveLabel || 'Live Site'}
                              <ArrowUpRight className="h-4 w-4 text-[#A1A1B5]" aria-hidden="true" />
                            </span>
                          )
                        )}

                        {showApkButton &&
                          (hasApk ? (
                            <a
                              href={project.apkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                            >
                              <Download className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                              Download APK
                            </a>
                          ) : (
                            <span
                              aria-disabled="true"
                              title={project.apkUrl}
                              className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap opacity-65 cursor-default"
                            >
                              <Download className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                              Download APK
                            </span>
                          ))}

                        {showDemoVideoButton &&
                          (hasDemoVideo ? (
                            <a
                              href={project.demoVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                            >
                              <Play className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                              Demo Video
                            </a>
                          ) : (
                            <span
                              aria-disabled="true"
                              title={project.demoVideoUrl}
                              className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap opacity-65 cursor-default"
                            >
                              <Play className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                              Demo Video
                            </span>
                          ))}

                        {hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                          >
                            <Github className="h-4 w-4 text-[#F5F5FA]" aria-hidden="true" />
                            GitHub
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
                            className={`${
                              hasLive ? 'btn-glass-pill' : 'btn-primary-pill'
                            } inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]`}
                          >
                            <FileText className="h-4 w-4" aria-hidden="true" />
                            Case Study
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {profile.githubUrl && (
          <div className="mt-12 flex justify-center">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-pill inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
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
