import { ArrowUpRight, Sparkles } from 'lucide-react';
import { experience, experienceIntro, ExperienceKind } from '../data/portfolio';
import { RevealSection } from './RevealSection';

const KIND_LABELS: Record<ExperienceKind, string> = {
  freelance: 'Freelance',
  training: 'Training Program',
  internship: 'Internship',
  seo: 'SEO',
  learning: 'Learning',
};

const FALLBACK_EXPERIENCE_SUMMARY: Record<string, string> = {
  'frontend-internship':
    'Built responsive frontend components and production UI pages using HTML, CSS, JavaScript, and React in collaborative team workflows.',
};

export function ExperienceSection() {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative">
      <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-2xl text-center space-y-4 pb-12 lg:pb-16">
          <div className="inline-flex items-center gap-2 glass !rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F472B6]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Experience</span>
          </div>

          <h2
            id="experience-heading"
            className="font-display-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#F5F5FA] [text-wrap:balance]"
          >
            Experience
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#A1A1B5]">
            {experienceIntro}
          </p>
        </div>

        {/* Glowing vertical gradient timeline spine with alternating .glass cards */}
        <div className="relative">
          {/* Glowing aura behind center/left timeline line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[6px] rounded-full bg-gradient-to-b from-[#2DD4BF] via-[#7C5CFF] to-[#F472B6] opacity-40 blur-sm"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[13px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#2DD4BF] via-[#7C5CFF] to-[#F472B6]"
          />

          <ol className="space-y-8 md:space-y-10">
            {experience.map((item, idx) => {
              const isLeftSide = idx % 2 === 0;
              const hasOrg = Boolean(item.organization?.trim());
              const hasDates = Boolean(item.dates?.trim());
              const hasLocation = Boolean(item.location?.trim());
              const hasBullets = Boolean(item.bullets && item.bullets.length > 0);
              const fallbackSummary = FALLBACK_EXPERIENCE_SUMMARY[item.id];
              const validSites = (item.liveSites || [])
                .filter((s) => Boolean(s.url?.trim()))
                .slice(0, 3);
              const hasLiveSites = validSites.length > 0;
              const hasResult = Boolean(item.result?.trim());

              return (
                <li
                  key={item.id}
                  className="relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:items-start"
                >
                  {/* Glowing node on the vertical timeline spine */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] md:left-1/2 md:-translate-x-1/2 top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#07070D] bg-gradient-to-br from-[#2DD4BF] via-[#7C5CFF] to-[#F472B6] shadow-[0_0_16px_rgba(45,212,191,0.75)]"
                  />

                  <div
                    className={
                      isLeftSide
                        ? 'md:col-start-1 md:pr-10'
                        : 'md:col-start-2 md:pl-10'
                    }
                  >
                    <div className="glass glass-interactive p-6 sm:p-7 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                            <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[#2DD4BF]">
                              {KIND_LABELS[item.kind]}
                            </span>
                            <span className="text-[#FFB48A] tabular-nums">
                              0{idx + 1}.
                            </span>
                          </div>

                          <h3 className="pt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#F5F5FA]">
                            {item.role}
                            {hasOrg && (
                              <span className="font-semibold text-[#A1A1B5]">
                                {' '}
                                · {item.organization}
                              </span>
                            )}
                          </h3>
                        </div>

                        {(hasDates || hasLocation) && (
                          <div className="text-left sm:text-right text-xs font-semibold text-[#A1A1B5] space-y-0.5 tabular-nums">
                            {hasDates && (
                              <p className="text-[#F5F5FA]">{item.dates}</p>
                            )}
                            {hasLocation && <p>{item.location}</p>}
                          </div>
                        )}
                      </div>

                      {hasBullets ? (
                        <ul className="space-y-2 text-sm leading-[1.65] text-[#A1A1B5]">
                          {item.bullets!.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C5CFF]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        fallbackSummary && (
                          <p className="text-sm leading-[1.65] text-[#A1A1B5]">
                            {fallbackSummary}
                          </p>
                        )
                      )}

                      {hasLiveSites && (
                        <div className="border-t border-white/15 pt-4 space-y-3">
                          <p className="text-xs font-semibold text-[#A1A1B5]">
                            Live sites worked on
                          </p>
                          <div className="grid grid-cols-1 gap-2.5">
                            {validSites.map((site, sIdx) => (
                              <a
                                key={sIdx}
                                href={site.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group glass !rounded-2xl p-3 hover:border-[#2DD4BF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                              >
                                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#F5F5FA] group-hover:text-[#2DD4BF]">
                                  <span className="truncate">
                                    {site.label?.trim() || site.url.replace(/^https?:\/\//, '')}
                                  </span>
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                </div>
                                {site.roleDescription?.trim() && (
                                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1B5]">
                                    {site.roleDescription}
                                  </p>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {hasResult && (
                        <div className="border-t border-white/15 pt-3 text-sm">
                          <span className="text-xs font-semibold text-[#A1A1B5] mr-2">
                            Result:
                          </span>
                          <span className="font-bold text-[#2DD4BF]">{item.result}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </RevealSection>
    </section>
  );
}
