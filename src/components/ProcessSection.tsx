import { CSSProperties, KeyboardEvent, MouseEvent, TouchEvent, useEffect, useId, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tiltDeg: string;
  gridPositionClass: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Research',
    description:
      'I start by understanding the product goals, user workflows and technical requirements, then plan the architecture, data model and feature scope before writing code.',
    tiltDeg: '2.5deg',
    gridPositionClass: 'lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-2',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'I design clean database schemas, a clear API structure and intuitive, accessible interfaces, so the product is easy to use and easy to maintain.',
    tiltDeg: '-2.5deg',
    gridPositionClass: 'lg:col-span-5 lg:col-start-2 lg:row-start-2 lg:-mt-4',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'I build responsive frontends with React and Next.js and secure, reliable backends with Node.js and Express on SQL or NoSQL databases (MERN and PERN), adding AI features where they genuinely help.',
    tiltDeg: '2deg',
    gridPositionClass: 'lg:col-span-5 lg:col-start-7 lg:row-start-3 lg:-mt-4',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'I optimize for performance and reliability, deploy to production, and keep improving the product after release based on feedback and real usage.',
    tiltDeg: '-2deg',
    gridPositionClass: 'lg:col-span-5 lg:col-start-2 lg:row-start-4 lg:-mt-4',
  },
];

const CONNECTOR_PATHS = [
  {
    d: 'M 650 130 C 480 140, 390 215, 340 275',
    defaultStroke: 'rgba(124, 92, 255, 0.42)',
    connectsCards: [0, 1],
  },
  {
    d: 'M 480 415 C 620 435, 700 475, 760 520',
    defaultStroke: 'rgba(45, 212, 191, 0.52)',
    connectsCards: [1, 2],
  },
  {
    d: 'M 605 645 C 470 670, 410 715, 355 755',
    defaultStroke: 'rgba(244, 114, 182, 0.48)',
    connectsCards: [2, 3],
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const uid = useId().replace(/:/g, '');
  const lineGradId = `process-line-grad-${uid}`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleTouchStart = (index: number, e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (touch) {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${touch.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${touch.clientY - rect.top}px`);
    }
    setHoveredIndex(index);
  };

  const toggleActiveCard = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleActiveCard(index);
    }
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-light relative overflow-x-clip"
    >
      <style>{`
        .process-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transform: rotate(var(--tilt, 0deg)) translateY(0) scale(1);
          transition:
            transform 300ms ease-out,
            box-shadow 300ms ease-out,
            background-color 300ms ease-out;
          will-change: transform;
        }

        .process-card:focus-visible {
          outline: 2px solid #7C5CFF;
          outline-offset: 4px;
        }

        .process-card-spotlight {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          background: radial-gradient(
            220px circle at var(--mx, 50%) var(--my, 50%),
            rgba(45, 212, 191, 0.35) 0%,
            rgba(124, 92, 255, 0.35) 48%,
            rgba(244, 114, 182, 0.35) 82%,
            transparent 100%
          );
          transition: opacity 300ms ease-out;
          z-index: 0;
        }

        .process-card-gradient-border {
          position: absolute;
          inset: 0;
          padding: 1px;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          background: linear-gradient(135deg, #2DD4BF, #7C5CFF, #F472B6);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: opacity 300ms ease-out;
          z-index: 2;
        }

        .process-card-active-border {
          position: absolute;
          inset: 0;
          padding: 2px;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          background: linear-gradient(135deg, #2DD4BF, #7C5CFF, #F472B6);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: opacity 250ms ease-out;
          z-index: 3;
        }

        .process-card.is-active-card {
          border-color: transparent;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 14px 36px rgba(124, 92, 255, 0.22),
            0 0 28px rgba(45, 212, 191, 0.2),
            0 0 22px rgba(244, 114, 182, 0.16);
        }

        .process-card.is-active-card .process-card-active-border {
          opacity: 1;
        }

        .process-card-number {
          background: linear-gradient(90deg, #2DD4BF 0%, #7C5CFF 42%, #F472B6 76%, #2DD4BF 100%);
          background-size: 220% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          transition: background-position 300ms ease-out;
        }

        .process-card-title {
          color: #07070D;
          transition: color 300ms ease-out;
        }

        @media (hover: hover) {
          .process-card:hover {
            transform: rotate(0deg) translateY(-8px) scale(1.03);
            background: rgba(255, 255, 255, 0.78);
            border-color: transparent;
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.95),
              0 18px 42px rgba(124, 92, 255, 0.18),
              0 0 26px rgba(45, 212, 191, 0.18);
          }

          .process-card.is-active-card:hover {
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.95),
              0 20px 46px rgba(124, 92, 255, 0.26),
              0 0 32px rgba(45, 212, 191, 0.24),
              0 0 24px rgba(244, 114, 182, 0.18);
          }

          .process-card:hover .process-card-spotlight,
          .process-card:hover .process-card-gradient-border {
            opacity: 1;
          }

          .process-card:hover .process-card-number {
            background-position: 100% 50%;
          }

          .process-card:hover .process-card-title {
            background: linear-gradient(90deg, #2DD4BF, #7C5CFF, #F472B6);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          }
        }

        .process-card:active {
          transform: rotate(0deg) translateY(-8px) scale(1.03);
          background: rgba(255, 255, 255, 0.78);
          border-color: transparent;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 18px 42px rgba(124, 92, 255, 0.18),
            0 0 26px rgba(45, 212, 191, 0.18);
        }

        .process-card:active .process-card-spotlight,
        .process-card:active .process-card-gradient-border {
          opacity: 1;
        }

        .process-card:active .process-card-number {
          background-position: 100% 50%;
        }

        .process-card:active .process-card-title {
          background: linear-gradient(90deg, #2DD4BF, #7C5CFF, #F472B6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        @media (prefers-reduced-motion: reduce) {
          .process-card,
          .process-card:hover,
          .process-card:active {
            transform: rotate(var(--tilt, 0deg)) !important;
          }
          .process-card-active-border {
            transition: none !important;
          }
        }
      `}</style>

      <div
        ref={sectionRef}
        className="relative mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 py-14 lg:py-20"
      >
        <div className="relative">
          {/* Winding dashed curved connector lines behind cards on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1120 920"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full z-0"
          >
            <defs>
              <linearGradient id={lineGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2DD4BF" />
                <stop offset="50%" stopColor="#7C5CFF" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
            </defs>

            {CONNECTOR_PATHS.map((path, idx) => {
              const isHighlighted =
                hoveredIndex !== null && path.connectsCards.includes(hoveredIndex);

              return (
                <path
                  key={idx}
                  d={path.d}
                  stroke={isHighlighted ? `url(#${lineGradId})` : path.defaultStroke}
                  strokeWidth={isHighlighted ? 3.5 : 2.5}
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                  style={{
                    transition: 'stroke 300ms ease-out, stroke-width 300ms ease-out, filter 300ms ease-out',
                    filter: isHighlighted
                      ? 'drop-shadow(0 0 8px rgba(124, 92, 255, 0.5))'
                      : 'none',
                  }}
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-y-10 items-start">
            {/* Top-left header block */}
            <div className="lg:col-span-6 lg:row-start-1 space-y-4 pb-2 lg:pb-8">
              <div className="inline-flex items-center gap-2 glass !rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#7C5CFF]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>My Process</span>
              </div>

              <h2
                id="process-heading"
                className="font-display-anton text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.03] tracking-tight text-[#07070D] [text-wrap:balance]"
              >
                Here&apos;s how I turn ideas into real-world applications
              </h2>

              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#07070D]/72">
                I follow a structured, creative and technical approach to turn ideas into robust, fast full-stack products.
              </p>
            </div>

            {/* 4 Tilted Frosted-Glass Process Cards fading in sequentially on scroll */}
            {PROCESS_STEPS.map((step, index) => {
              const isHovered = hoveredIndex === index;
              const isActive = activeIndex === index;
              const isMobileLineActive =
                hoveredIndex !== null && (hoveredIndex === index || hoveredIndex === index - 1);

              return (
                <div
                  key={step.number}
                  className={`${step.gridPositionClass} relative`}
                >
                  {/* Compact mobile dashed connector */}
                  {index > 0 && (
                    <div
                      aria-hidden="true"
                      className={`lg:hidden mx-auto -mt-5 mb-3 h-6 w-[2px] transition-opacity duration-300 ${
                        isMobileLineActive ? 'opacity-100' : 'opacity-65'
                      }`}
                      style={{
                        backgroundImage: isMobileLineActive
                          ? 'repeating-linear-gradient(to bottom, #2DD4BF 0 4px, transparent 4px 8px, #7C5CFF 8px 12px, transparent 12px 16px, #F472B6 16px 20px, transparent 20px 24px)'
                          : 'repeating-linear-gradient(to bottom, rgba(124, 92, 255, 0.5) 0 5px, transparent 5px 10px)',
                      }}
                    />
                  )}

                  <div
                    className={`transition-all duration-500 ease-out ${
                      visible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-7'
                    }`}
                    style={{
                      transitionDelay: visible ? `${index * 160}ms` : '0ms',
                    }}
                  >
                    <article
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      onClick={() => toggleActiveCard(index)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onMouseMove={handleMouseMove}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onTouchStart={(e) => handleTouchStart(index, e)}
                      onTouchEnd={() => setHoveredIndex(null)}
                      onTouchCancel={() => setHoveredIndex(null)}
                      className={`glass process-card p-6 sm:p-8 ${
                        isActive ? 'is-active-card' : ''
                      }`}
                      style={{ '--tilt': step.tiltDeg } as CSSProperties}
                    >
                      {/* Cursor-following radial spotlight layer */}
                      <div aria-hidden="true" className="process-card-spotlight" />

                      {/* 1px hover gradient border layer */}
                      <div aria-hidden="true" className="process-card-gradient-border" />

                      {/* 2px active click/tap gradient border layer with 250ms fade-in */}
                      <div aria-hidden="true" className="process-card-active-border" />

                      {/* Card foreground content */}
                      <div className="relative z-10">
                        {/* Small frosted pin dot at top center matching reference */}
                        <div
                          aria-hidden="true"
                          className="mx-auto -mt-2 mb-4 h-3 w-3 rounded-full bg-white border border-[#7C5CFF]/35 shadow-sm"
                        />

                        <div className="space-y-3">
                          <span className="inline-block font-display-anton text-3xl sm:text-4xl process-card-number tabular-nums leading-none">
                            {step.number}
                          </span>

                          <h3
                            className={`text-xl sm:text-2xl font-extrabold tracking-tight process-card-title ${
                              isHovered ? 'gradient-text' : ''
                            }`}
                          >
                            {step.title}
                          </h3>

                          <p className="text-sm sm:text-base leading-[1.65] text-[#07070D]/75">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
