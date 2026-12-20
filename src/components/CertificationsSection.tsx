import { KeyboardEvent as ReactKeyboardEvent, useEffect, useId, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';
import pakAngelsCertificateImg from '../assets/certificates/pak-angels-ai-certificate.jpeg';
import seoInternshipCertificateImg from '../assets/certificates/seo-internship-5xdigital-certificate.jpeg';
import { RevealSection } from './RevealSection';

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  dates: string;
  focus: string;
  image?: string;
  imageAlt?: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'navttc-fullstack',
    title: '3-Month Full Stack Training',
    issuer: 'NAVTTC × MetaPi, Islamabad',
    dates: 'Training Program',
    focus: 'Full stack web development: React, Node.js & databases',
  },
  {
    id: 'agentic-ai',
    title: 'Generative & Agentic AI',
    issuer: '3-Month Course',
    dates: 'Aug 2026 – Oct 2026',
    focus: 'LLM APIs, RAG, voice AI, tool calling & AI guardrails',
    image: pakAngelsCertificateImg,
    imageAlt: 'Certificate: Generative & Agentic AI Program',
  },
  {
    id: 'nsct-2026',
    title: 'National Skill Competency Test (NSCT) 2026',
    issuer: 'HEC, PSEB & P@SHA',
    dates: '78.2 Percentile',
    focus: 'National skills assessment — Information Technology',
  },
  {
    id: 'codewithharry',
    title: 'Full Stack Web Development',
    issuer: 'CodeWithHarry',
    dates: 'Course',
    focus: 'HTML, CSS, JavaScript, React & Node.js fundamentals',
  },
  {
    id: 'technical-seo',
    title: 'SEO Certification',
    issuer: '5xDigital · 7-month internship',
    dates: 'Jun 2025 – Dec 2025',
    focus: 'On-page & off-page SEO, keyword research & Search Console',
    image: seoInternshipCertificateImg,
    imageAlt: 'Certificate: SEO, 5xDigital',
  },
];

const GALLERY_CERTIFICATES = CERTIFICATES.filter(
  (cert): cert is CertificateItem & { image: string; imageAlt: string } => Boolean(cert.image)
);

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

export function CertificationsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const uid = useId().replace(/:/g, '');
  const bgGradId = `cert-bg-${uid}`;

  const totalGallery = GALLERY_CERTIFICATES.length;
  const activeCert = lightboxIndex !== null ? GALLERY_CERTIFICATES[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && totalGallery > 1) {
        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % totalGallery));
      } else if (e.key === 'ArrowLeft' && totalGallery > 1) {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + totalGallery) % totalGallery
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, totalGallery]);

  const openGalleryAtCert = (certId: string) => {
    const idx = GALLERY_CERTIFICATES.findIndex((c) => c.id === certId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handleCardKeyDown = (certId: string, e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGalleryAtCert(certId);
    }
  };

  const showPrev = () => {
    if (totalGallery <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + totalGallery) % totalGallery
    );
  };

  const showNext = () => {
    if (totalGallery <= 1) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % totalGallery));
  };

  return (
    <>
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="relative overflow-hidden"
      >
        {/* Top wave transitioning from dark mesh into the gradient-wave header band */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden leading-none select-none -mb-px"
        >
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className="block h-14 sm:h-20 lg:h-24 w-full"
          >
            <defs>
              <linearGradient id={`${bgGradId}-top`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(45, 212, 191, 0.28)" />
                <stop offset="50%" stopColor="rgba(124, 92, 255, 0.34)" />
                <stop offset="100%" stopColor="rgba(244, 114, 182, 0.28)" />
              </linearGradient>
            </defs>
            <path
              d="M0,58 C280,104 560,12 880,60 C1120,96 1300,24 1440,46 L1440,110 L0,110 Z"
              fill={`url(#${bgGradId}-top)`}
            />
          </svg>
        </div>

        {/* Gradient-wave band */}
        <div
          className="relative"
          style={{
            background:
              'linear-gradient(135deg, rgba(45, 212, 191, 0.24) 0%, rgba(124, 92, 255, 0.34) 50%, rgba(244, 114, 182, 0.24) 100%)',
          }}
        >
          <Sparkle4 className="hidden sm:block absolute top-8 left-12 lg:left-24 h-6 w-6 text-[#FFB48A]/65" />
          <Sparkle4 className="hidden sm:block absolute bottom-10 right-12 lg:right-24 h-7 w-7 text-[#2DD4BF]/65" />

          <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 py-12 lg:py-16">
            <div className="mx-auto max-w-2xl text-center space-y-4">
              <h2
                id="certifications-heading"
                className="font-display-anton text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F5FA]"
              >
                Training &amp; Certifications
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#F5F5FA]/80">
                Training behind my full stack development, with additional programs in AI and SEO.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => totalGallery > 0 && setLightboxIndex(0)}
                  className="btn-glass-pill inline-flex items-center gap-2 px-6 py-2.5 text-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                >
                  <Award className="h-4 w-4 text-[#2DD4BF]" aria-hidden="true" />
                  View All Certificates
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
              {CERTIFICATES.map((cert) => {
                const hasImage = Boolean(cert.image);

                return (
                  <article
                    key={cert.id}
                    role={hasImage ? 'button' : undefined}
                    tabIndex={hasImage ? 0 : undefined}
                    onClick={hasImage ? () => openGalleryAtCert(cert.id) : undefined}
                    onKeyDown={
                      hasImage ? (e) => handleCardKeyDown(cert.id, e) : undefined
                    }
                    aria-label={hasImage ? `Open ${cert.imageAlt}` : undefined}
                    className={`glass glass-interactive p-5 flex flex-col justify-between gap-4 ${
                      hasImage
                        ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]'
                        : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/22 bg-white/10 text-[#2DD4BF]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-sm sm:text-base font-extrabold text-[#F5F5FA] leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#FFB48A]">
                          {cert.issuer}
                        </p>
                        <p className="text-[11px] font-medium text-[#2DD4BF]">
                          {cert.dates}
                        </p>
                        <p className="text-xs leading-relaxed text-[#A1A1B5] pt-0.5">
                          {cert.focus}
                        </p>
                      </div>
                    </div>

                    {cert.image && (
                      <div className="overflow-hidden rounded-xl border border-white/18 bg-[#07070D]/55">
                        <img
                          src={cert.image}
                          alt={cert.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-32 w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </RevealSection>

          {/* Bottom wave transitioning cleanly from the gradient-wave section into #F4F1FF */}
          <div
            aria-hidden="true"
            className="relative w-full overflow-hidden leading-none select-none -mb-px"
          >
            <svg
              viewBox="0 0 1440 100"
              preserveAspectRatio="none"
              className="block h-12 sm:h-16 lg:h-20 w-full"
            >
              <path
                d="M0,56 C320,10 640,94 980,44 C1180,14 1340,68 1440,52 L1440,100 L0,100 Z"
                fill="#F4F1FF"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Certificate Lightbox & Gallery */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070D]/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="glass relative w-full max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
                  {activeCert.issuer} · {activeCert.dates}
                </p>
                <h3
                  id="certificate-lightbox-title"
                  className="text-lg sm:text-xl font-extrabold tracking-tight text-[#F5F5FA]"
                >
                  {activeCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close certificate lightbox"
                className="btn-glass-pill h-9 w-9 shrink-0 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center rounded-2xl border border-white/12 bg-[#07070D]/70 p-2 sm:p-3 overflow-hidden">
              {totalGallery > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous certificate"
                  className="btn-glass-pill absolute left-3 z-10 h-10 w-10 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <img
                src={activeCert.image}
                alt={activeCert.imageAlt}
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />

              {totalGallery > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next certificate"
                  className="btn-glass-pill absolute right-3 z-10 h-10 w-10 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {totalGallery > 1 && (
              <div className="flex items-center justify-between gap-4 text-xs text-[#A1A1B5]">
                <span>{activeCert.focus}</span>
                <span className="font-semibold tabular-nums text-[#F5F5FA]">
                  {(lightboxIndex ?? 0) + 1} / {totalGallery}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
