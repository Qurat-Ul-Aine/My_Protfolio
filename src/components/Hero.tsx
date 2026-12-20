import { ArrowDown, ArrowDownRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import HeroAvatar from './HeroAvatar';

interface HeroProps {
  onOpenResume?: () => void;
}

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

export function Hero({ onOpenResume }: HeroProps) {
  const hasResume = useResumeAvailable(profile.resumeUrl);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-x-clip"
    >
      {/* Subtle 4-point sparkle decorations */}
      <Sparkle4 className="hidden sm:block absolute top-14 left-[44%] h-5 w-5 text-[#2DD4BF]/55" />
      <Sparkle4 className="hidden md:block absolute top-24 right-10 h-6 w-6 text-[#FFB48A]/55" />
      <Sparkle4 className="hidden sm:block absolute bottom-20 right-8 lg:right-14 h-9 w-9 text-[#F472B6]/45" />

      <div className="relative mx-auto w-full max-w-[1180px] flex-1 flex flex-col justify-end px-5 sm:pl-16 lg:pl-16 xl:px-6 pt-6 pb-8 lg:pt-8 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto">
          {/* Bottom-left: Big white name intro, gradient-text role, tagline, 3 action pills */}
          <div className="relative z-10 order-last lg:order-first lg:col-span-6 lg:self-end lg:pb-8 flex flex-col justify-end hero-enter">
            <div className="space-y-3">
              <p className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.08] text-[#F5F5FA]">
                Hi, I&apos;m {profile.name},
              </p>

              <h1
                id="hero-heading"
                className="font-display-anton text-[clamp(2.85rem,5.4vw,4.75rem)] leading-[0.98] uppercase gradient-text [text-wrap:balance]"
              >
                Full Stack Developer
              </h1>

              <p className="max-w-lg pt-1 text-sm sm:text-base font-medium leading-relaxed text-[#A1A1B5]">
                MERN, PERN &amp; Next.js · Also: Generative &amp; Agentic AI · SEO
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-primary-pill inline-flex items-center gap-2 px-6 py-3 text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
              >
                View My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn-glass-pill inline-flex items-center gap-2 px-5 py-3 text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
              >
                <Mail className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                Contact Me
              </a>

              {hasResume ? (
                <a
                  href={profile.resumeUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-pill inline-flex items-center gap-2 px-5 py-3 text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                >
                  <Download className="h-4 w-4 text-[#FFB48A]" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="btn-glass-pill inline-flex items-center gap-2 px-5 py-3 text-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                  >
                    <Download className="h-4 w-4 text-[#FFB48A]" aria-hidden="true" />
                    Download Resume
                  </button>
                )
              )}
            </div>
          </div>

          {/* Right half: Large HeroAvatar with big soft radial teal->violet glow (blur 80px, ~60% opacity) behind hijab */}
          <div className="order-first lg:order-last lg:col-span-6 flex justify-center lg:justify-end hero-enter-delayed">
            <div className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[560px]">
              {/* Big soft glow directly behind avatar so black hijab stands out cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 sm:-inset-12 rounded-full opacity-60 blur-[80px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, #2DD4BF 0%, #7C5CFF 52%, rgba(244, 114, 182, 0.35) 80%, transparent 100%)',
                }}
              />
              <div className="relative z-10">
                <HeroAvatar />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-down arrow at bottom center */}
        <div className="mt-6 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="btn-glass-pill h-10 w-10 inline-flex items-center justify-center text-[#F5F5FA] hover:text-[#2DD4BF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
