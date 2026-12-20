import quratPortrait from '../assets/qurat-portrait.png';
import { buildCapabilities, heroSnapshotCards, profile } from '../data/portfolio';
import { RevealSection } from './RevealSection';
import { SkillsSection } from './SkillsSection';

function Sparkle4({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M16 1 C17.5 11.5 20.5 14.5 31 16 C20.5 17.5 17.5 20.5 16 31 C14.5 20.5 11.5 17.5 1 16 C11.5 14.5 14.5 11.5 16 1 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ReactLogoSvg() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="20" cy="20" r="3.4" fill="#2DD4BF" />
      <ellipse cx="20" cy="20" rx="16" ry="6.4" stroke="#2DD4BF" strokeWidth="1.9" />
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="6.4"
        stroke="#2DD4BF"
        strokeWidth="1.9"
        transform="rotate(60 20 20)"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="6.4"
        stroke="#2DD4BF"
        strokeWidth="1.9"
        transform="rotate(120 20 20)"
      />
    </svg>
  );
}

function NodeLogoSvg() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
      <path
        d="M20 4.5 L33.5 12.25 V27.75 L20 35.5 L6.5 27.75 V12.25 Z"
        stroke="#7C5CFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="rgba(124,92,255,0.12)"
      />
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fill="#7C5CFF"
        fontSize="11"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function NextLogoSvg() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="20" cy="20" r="14.5" stroke="#07070D" strokeWidth="2.1" />
      <path
        d="M14.5 27 V13.5 L28 29.5 M25.5 13.5 V21.5"
        stroke="#07070D"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ABOUT_TECH_BADGES = [
  { label: 'React', icon: <ReactLogoSvg /> },
  { label: 'Node.js', icon: <NodeLogoSvg /> },
  { label: 'Next.js', icon: <NextLogoSvg /> },
];

export function AboutAndCapabilitiesSection() {
  return (
    <div className="section-light relative overflow-x-clip">
      {/* Subtle 4-point sparkle accents matching reference About section */}
      <Sparkle4 className="hidden sm:block absolute top-14 right-10 lg:right-20 h-7 w-7 text-[#7C5CFF]/40" />
      <Sparkle4 className="hidden sm:block absolute bottom-20 left-8 lg:left-16 h-6 w-6 text-[#F472B6]/45" />

      {/* About Section on Light #F4F1FF: Tilted Lanyard ID-Badge + Hello! bio & 3 round glass tech icons */}
      <section id="about" aria-labelledby="about-heading">
        <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Tilted glass ID-badge card hanging from a lanyard */}
            <div className="lg:col-span-5 flex flex-col items-center">
              {/* Lanyard strap + clip hanging from top edge */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <div className="h-14 sm:h-16 w-4 bg-gradient-to-b from-[#07070D] via-[#07070D]/90 to-[#7C5CFF] rounded-b-sm shadow-sm" />
                <div className="h-3.5 w-8 -mt-1 rounded-md border border-[#07070D]/20 bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-center">
                  <div className="h-1 w-4 rounded-full bg-[#07070D]/35" />
                </div>
              </div>

              {/* Tilted glass ID-badge card */}
              <div className="glass glass-interactive -mt-1 w-full max-w-[290px] sm:max-w-[310px] -rotate-3 hover:rotate-0 transition-transform duration-300 p-3.5">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] bg-[#07070D]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 opacity-70 blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 42%, #2DD4BF 0%, #7C5CFF 56%, transparent 82%)',
                    }}
                  />
                  <img
                    src={quratPortrait}
                    alt={profile.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold tracking-tight text-[#07070D]">
                    {profile.name}
                  </span>
                  <span className="font-bold text-[#7C5CFF]">
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Right column: Hello! heading, bio from existing content, 3 round glass tech icons */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                <h2
                  id="about-heading"
                  className="font-display-anton text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#07070D]"
                >
                  Hello!
                </h2>

                {profile.about.length > 0 && (
                  <div className="space-y-3 text-base sm:text-lg leading-[1.68] text-[#07070D]/80">
                    {profile.about.map((paragraph, index) => (
                      <p
                        key={index}
                        className={
                          index === profile.about.length - 1
                            ? 'font-bold text-[#07070D]'
                            : undefined
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {profile.aboutFacts.length > 0 && (
                  <p className="text-xs sm:text-sm font-semibold text-[#07070D]/65">
                    {profile.aboutFacts.join(' · ')}
                  </p>
                )}
              </div>

              {/* 3 round glass tech icons (React, Node.js, Next.js) with labels */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                {ABOUT_TECH_BADGES.map((tech) => (
                  <div key={tech.label} className="flex flex-col items-center gap-2">
                    <div className="glass glass-interactive !rounded-full h-16 w-16 sm:h-18 sm:w-18 flex items-center justify-center">
                      {tech.icon}
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#07070D]">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Snapshot strip preserved cleanly */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {heroSnapshotCards.map((card) => (
              <div
                key={card.index}
                className="glass glass-interactive p-5 flex flex-col justify-between space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#07070D]/60">
                  <span>{card.label}</span>
                  <span className="tabular-nums text-[#7C5CFF]">{card.index}</span>
                </div>
                <p className="text-base font-extrabold tracking-tight leading-snug text-[#07070D]">
                  {card.title}
                </p>
                <p className="text-xs leading-relaxed text-[#07070D]/70">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* What I can build for your team on Light #F4F1FF */}
      {buildCapabilities.length > 0 && (
        <section id="capabilities" aria-labelledby="capabilities-heading">
          <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 pt-4 pb-14 lg:pt-6 lg:pb-16">
            <div className="max-w-2xl space-y-2 pb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7C5CFF]">How I help</p>
              <h2
                id="capabilities-heading"
                className="font-display-anton text-3xl sm:text-5xl uppercase tracking-tight text-[#07070D] [text-wrap:balance]"
              >
                What I can build for your team
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {buildCapabilities.map((item) => (
                <div
                  key={item.index}
                  className="glass glass-interactive flex flex-col justify-between p-6 sm:p-8 space-y-4"
                >
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-bold text-[#7C5CFF] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-[#07070D]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-[1.65] text-[#07070D]/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs sm:text-sm font-medium text-[#07070D]/65">
              Additionally: generative &amp; agentic AI features and technical SEO, added where they help.
            </p>
          </RevealSection>
        </section>
      )}
    </div>
  );
}

export { SkillsSection };

export function HelpAndSkillsSection() {
  return (
    <>
      <AboutAndCapabilitiesSection />
      <SkillsSection />
    </>
  );
}
