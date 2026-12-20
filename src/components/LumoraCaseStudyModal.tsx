import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Atom,
  CheckCircle2,
  Database,
  ExternalLink,
  FileCode2,
  Layers,
  Lock,
  Maximize2,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import lumoraHeroImg from '../assets/projects/lumora-hero.png';
import {
  LUMORA_ABANDONMENT_REASONS,
  LUMORA_API_GROUPS,
  LUMORA_CITATIONS,
  LUMORA_COMPETITORS,
  LUMORA_MARKET_STATS,
  LUMORA_MONGO_COLLECTIONS,
  LUMORA_WORKFLOWS,
  WorkflowStep,
} from '../data/lumoraCaseStudy';

interface LumoraCaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const JUMP_LINKS = [
  { id: 'cs-overview', label: 'Overview' },
  { id: 'cs-market', label: 'Market' },
  { id: 'cs-product', label: 'Product & UX' },
  { id: 'cs-architecture', label: 'Architecture' },
  { id: 'cs-status', label: 'Status' },
  { id: 'cs-visuals', label: 'Screenshots' },
];

const METHOD_COLORS: Record<string, string> = {
  GET: 'border-[#2DD4BF]/40 bg-[#2DD4BF]/12 text-[#2DD4BF]',
  POST: 'border-[#7C5CFF]/45 bg-[#7C5CFF]/15 text-[#C4B5FD]',
  PUT: 'border-[#FFB48A]/45 bg-[#FFB48A]/14 text-[#FFB48A]',
  PATCH: 'border-[#FFB48A]/45 bg-[#FFB48A]/14 text-[#FFB48A]',
  DELETE: 'border-[#F472B6]/45 bg-[#F472B6]/14 text-[#F472B6]',
};

function SectionHeader({
  num,
  eyebrow,
  title,
  accent = '#2DD4BF',
}: {
  num: string;
  eyebrow?: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
        <span className="tabular-nums" style={{ color: accent }}>
          {num}
        </span>
        {eyebrow && <span className="text-[#A1A1B5]">· {eyebrow}</span>}
      </div>
      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F5F5FA]">
        {title}
      </h3>
    </div>
  );
}

function SystemArchitectureDiagram() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#07070D]/75 p-4 sm:p-6">
      <svg
        viewBox="0 0 880 280"
        fill="none"
        role="img"
        aria-label="LUMORA full-stack system architecture connecting React TypeScript client, Node.js Express API with authentication middleware, and MongoDB database"
        className="w-full min-w-[680px] h-auto"
      >
        <defs>
          <linearGradient id="lumora-arch-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="50%" stopColor="#7C5CFF" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Client Layer */}
        <rect
          x="20"
          y="36"
          width="225"
          height="206"
          rx="18"
          fill="rgba(45, 212, 191, 0.07)"
          stroke="rgba(45, 212, 191, 0.45)"
          strokeWidth="1.5"
        />
        <text x="40" y="66" fill="#2DD4BF" fontSize="11" fontWeight="700" letterSpacing="1.2">
          CLIENT LAYER
        </text>
        <text x="40" y="90" fill="#F5F5FA" fontSize="16" fontWeight="800">
          React + TypeScript
        </text>
        {[
          'Editorial Storefront UI',
          'Shop / Collections / Search',
          'Cart & Bag State',
          'Account & Auth Views',
          'Admin Catalog & Orders UI',
        ].map((item, idx) => (
          <g key={item} transform={`translate(38, ${110 + idx * 24})`}>
            <circle cx="5" cy="5" r="2.5" fill="#2DD4BF" />
            <text x="16" y="9" fill="#A1A1B5" fontSize="11.5">
              {item}
            </text>
          </g>
        ))}

        {/* Arrow 1 */}
        <line
          x1="248"
          y1="138"
          x2="318"
          y2="138"
          stroke="url(#lumora-arch-line)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <polygon points="318,133 328,138 318,143" fill="#7C5CFF" />
        <text x="285" y="124" textAnchor="middle" fill="#A1A1B5" fontSize="10" fontWeight="600">
          HTTPS / JSON
        </text>

        {/* Server Layer */}
        <rect
          x="332"
          y="24"
          width="244"
          height="230"
          rx="18"
          fill="rgba(124, 92, 255, 0.09)"
          stroke="rgba(124, 92, 255, 0.5)"
          strokeWidth="1.5"
        />
        <text x="352" y="54" fill="#C4B5FD" fontSize="11" fontWeight="700" letterSpacing="1.2">
          APPLICATION LAYER
        </text>
        <text x="352" y="78" fill="#F5F5FA" fontSize="16" fontWeight="800">
          Node.js + Express
        </text>

        {[
          { label: 'Auth & Security Middleware', sub: 'Token checks · Role guard' },
          { label: 'Product & Catalog Routes', sub: 'CRUD · Search · Inventory' },
          { label: 'Order Processing Service', sub: 'Price verify · Status updates' },
          { label: 'Error & Validation Layer', sub: 'Structured JSON responses' },
        ].map((box, idx) => (
          <g key={box.label} transform={`translate(350, ${96 + idx * 38})`}>
            <rect
              x="0"
              y="0"
              width="208"
              height="31"
              rx="8"
              fill="rgba(255, 255, 255, 0.05)"
              stroke="rgba(255, 255, 255, 0.14)"
            />
            <text x="10" y="13.5" fill="#F5F5FA" fontSize="10.5" fontWeight="700">
              {box.label}
            </text>
            <text x="10" y="25" fill="#A1A1B5" fontSize="9.2">
              {box.sub}
            </text>
          </g>
        ))}

        {/* Arrow 2 */}
        <line
          x1="578"
          y1="138"
          x2="646"
          y2="138"
          stroke="url(#lumora-arch-line)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <polygon points="646,133 656,138 646,143" fill="#F472B6" />
        <text x="615" y="124" textAnchor="middle" fill="#A1A1B5" fontSize="10" fontWeight="600">
          ODM / Queries
        </text>

        {/* Data Layer */}
        <rect
          x="660"
          y="46"
          width="200"
          height="186"
          rx="18"
          fill="rgba(244, 114, 182, 0.07)"
          stroke="rgba(244, 114, 182, 0.45)"
          strokeWidth="1.5"
        />
        <text x="680" y="76" fill="#F472B6" fontSize="11" fontWeight="700" letterSpacing="1.2">
          DATA LAYER
        </text>
        <text x="680" y="100" fill="#F5F5FA" fontSize="16" fontWeight="800">
          MongoDB
        </text>
        {['users (accounts & roles)', 'products (catalog)', 'orders (snapshots)', 'carts (active bags)'].map(
          (col, idx) => (
            <g key={col} transform={`translate(678, ${120 + idx * 24})`}>
              <rect
                x="0"
                y="0"
                width="164"
                height="18"
                rx="6"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(244,114,182,0.28)"
              />
              <text x="10" y="12.5" fill="#F5F5FA" fontSize="10.2" fontWeight="600">
                {col}
              </text>
            </g>
          )
        )}
      </svg>
    </div>
  );
}

export function LumoraCaseStudyModal({ isOpen, onClose }: LumoraCaseStudyModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowStep['id']>('discovery');
  const [activeCollection, setActiveCollection] = useState<string>('users');
  const [zoomedImage, setZoomedImage] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setZoomedImage(false);
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (zoomedImage) {
          setZoomedImage(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, zoomedImage]);

  if (!isOpen) return null;

  const selectedWorkflow =
    LUMORA_WORKFLOWS.find((w) => w.id === activeWorkflow) || LUMORA_WORKFLOWS[0];
  const selectedCollection =
    LUMORA_MONGO_COLLECTIONS.find((c) => c.name === activeCollection) ||
    LUMORA_MONGO_COLLECTIONS[0];

  const jumpTo = (id: string) => {
    const target = scrollContainerRef.current?.querySelector(`#${id}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lumora-case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070D]/86 p-2 sm:p-5 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        ref={scrollContainerRef}
        className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto glass !bg-[#07070D]/92 scroll-smooth"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Editorial Header + Jump Navigation */}
        <div className="sticky top-0 z-30 border-b border-white/15 bg-[#07070D]/92 backdrop-blur-xl px-5 sm:px-8 py-4 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                <span className="text-[#2DD4BF]">Case Study · 02</span>
                <span className="text-[#A1A1B5]">·</span>
                <span className="text-[#FFB48A]">Personal Project</span>
                <span className="text-[#A1A1B5]">·</span>
                <span className="text-[#F472B6]">Full Stack E-commerce</span>
              </div>
              <h2
                id="lumora-case-study-title"
                className="font-display-anton text-2xl sm:text-4xl uppercase tracking-tight text-[#F5F5FA]"
              >
                LUMORA
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close LUMORA case study"
              className="btn-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Case study sections"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {JUMP_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => jumpTo(link.id)}
                className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#A1A1B5] hover:border-[#2DD4BF]/50 hover:text-[#F5F5FA] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content Body */}
        <div className="px-5 sm:px-8 lg:px-10 py-8 space-y-14">
          {/* HERO BANNER */}
          <div id="cs-overview" className="scroll-mt-32 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Editorial Lifestyle Commerce
                </p>
                <p className="text-2xl sm:text-3xl font-extrabold leading-[1.18] tracking-tight text-[#F5F5FA]">
                  Making curated shopping feel{' '}
                  <span className="gradient-text">calm, transparent,</span> and engineered end to end.
                </p>
                <p className="text-sm sm:text-base leading-[1.7] text-[#A1A1B5]">
                  A modern full-stack e-commerce platform for small-batch linen tailoring,
                  vegetable-tanned leather goods, and clean botanical essentials — featuring a
                  seamless shopping experience, secure authentication, product management, and order
                  processing built with React, TypeScript, Node.js, Express, and MongoDB.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { label: 'React', icon: <Atom className="h-3.5 w-3.5 text-[#2DD4BF]" /> },
                    { label: 'TypeScript', icon: <FileCode2 className="h-3.5 w-3.5 text-[#7C5CFF]" /> },
                    { label: 'Node.js', icon: <Server className="h-3.5 w-3.5 text-[#2DD4BF]" /> },
                    { label: 'Express', icon: <Workflow className="h-3.5 w-3.5 text-[#FFB48A]" /> },
                    { label: 'MongoDB', icon: <Database className="h-3.5 w-3.5 text-[#F472B6]" /> },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/16 bg-white/6 px-3 py-1 text-xs font-semibold text-[#F5F5FA]/90"
                    >
                      {item.icon}
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setZoomedImage(true)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-white/18 bg-[#07070D] text-left cursor-zoom-in"
                >
                  <img
                    src={lumoraHeroImg}
                    alt="LUMORA live storefront hero showing navigation, editorial serif headline, arched lifestyle portrait, and trust strip"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#07070D]/80 px-3 py-1 text-[11px] font-semibold text-[#F5F5FA] backdrop-blur-md">
                    <Maximize2 className="h-3 w-3 text-[#2DD4BF]" aria-hidden="true" />
                    Inspect Screenshot
                  </span>
                </button>
              </div>
            </div>

            {/* 01 Overview, 02 Product Vision, 03 Problem Statement */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="01" title="Project Overview" accent="#2DD4BF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  LUMORA is a full-stack personal e-commerce build designed to pair editorial
                  brand storytelling with a complete commerce backend: catalog browsing, cart
                  interactions, user authentication, product management, and order processing over
                  MongoDB.
                </p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="02" title="Product Vision" accent="#7C5CFF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Deliver a clutter-free lifestyle storefront where product quality, shipping
                  thresholds, and return confidence are instantly clear—backed by an extensible
                  MERN + TypeScript codebase rather than locked SaaS templates.
                </p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="03" title="Problem Statement" accent="#F472B6" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Shoppers face cluttered catalogs, hidden shipping/return fees, and high checkout
                  friction—while small lifestyle brands rely on rigid template themes that make
                  custom product and order workflows costly to scale.
                </p>
              </div>
            </div>
          </div>

          {/* 04 MARKET RESEARCH & 05-08 STRATEGY */}
          <div id="cs-market" className="scroll-mt-32 border-t border-white/12 pt-10 space-y-10">
            <div className="space-y-4">
              <SectionHeader
                num="04"
                eyebrow="Cited Industry Data"
                title="Market Research & Industry Analysis"
                accent="#2DD4BF"
              />
              <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#A1A1B5]">
                Rather than relying on unverified claims, LUMORA&apos;s product decisions are
                contextualized against current e-commerce benchmarks from Baymard Institute,
                Shopify, Statista, eMarketer, and McKinsey &amp; Company.
              </p>

              {/* Market Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {LUMORA_MARKET_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-3"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                        {stat.label}
                      </p>
                      <span className="font-display-anton text-2xl sm:text-3xl gradient-text tabular-nums shrink-0">
                        {stat.value}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${stat.percentBar}%`,
                          background:
                            'linear-gradient(90deg, #2DD4BF 0%, #7C5CFF 52%, #F472B6 100%)',
                        }}
                      />
                    </div>
                    <p className="text-xs leading-relaxed text-[#A1A1B5]">{stat.detail}</p>
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2DD4BF] hover:underline"
                    >
                      Source: {stat.source}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Cart Abandonment Friction Breakdown */}
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-[#F5F5FA]">
                    Top UX &amp; Policy Drivers of Cart Abandonment (Baymard Institute)
                  </h4>
                  <span className="text-[11px] font-medium text-[#A1A1B5]">
                    Multiple reasons per shopper possible
                  </span>
                </div>
                <div className="space-y-3.5">
                  {LUMORA_ABANDONMENT_REASONS.map((item) => (
                    <div key={item.reason} className="space-y-1">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-[#F5F5FA]">{item.reason}</span>
                        <span className="font-bold tabular-nums text-[#FFB48A] shrink-0">
                          {item.range}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#F472B6]"
                          style={{ width: `${item.barWidth}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[#A1A1B5]">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#FFB48A]/28 bg-[#FFB48A]/[0.06] p-4 text-xs sm:text-sm leading-relaxed text-[#F5F5FA]/88">
                <strong className="text-[#FFB48A]">Industry trend note (McKinsey 2024–2025):</strong>{' '}
                Online fashion faces tighter discretionary spending, rising digital customer
                acquisition costs, high return rates (often 25%–50%), and growing scrutiny around
                sustainability claims and supply-chain traceability—rewarding brands that emphasize
                transparency, calm curation, and durable product positioning over discount clutter.
              </div>
            </div>

            {/* 05 Target Audience */}
            <div className="space-y-4">
              <SectionHeader num="05" title="Target Audience" accent="#7C5CFF" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    role: 'Design-Conscious Shoppers',
                    detail:
                      'Mobile-first buyers seeking minimalist apparel, leather goods, and botanical essentials with clear pricing, shipping thresholds, and simple return policies.',
                  },
                  {
                    role: 'Returning Customers',
                    detail:
                      'Signed-in shoppers who value account-protected order history, saved bag state, and reliable fulfillment status visibility.',
                  },
                  {
                    role: 'Store Operators / Admins',
                    detail:
                      'Small-batch brand operators needing straightforward product catalog CRUD, stock visibility, and structured order processing without plugin bloat.',
                  },
                ].map((persona) => (
                  <div
                    key={persona.role}
                    className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2"
                  >
                    <p className="text-sm font-extrabold text-[#F5F5FA]">{persona.role}</p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#A1A1B5]">
                      {persona.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 06 Competitor Analysis */}
            <div className="space-y-4">
              <SectionHeader num="06" title="Competitor Analysis" accent="#F472B6" />
              <div className="overflow-x-auto rounded-2xl border border-white/14 bg-white/[0.03]">
                <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-white/12 bg-white/[0.04] text-[11px] font-bold uppercase tracking-wider text-[#A1A1B5]">
                    <tr>
                      <th className="px-4 py-3">Segment</th>
                      <th className="px-4 py-3">Examples</th>
                      <th className="px-4 py-3">Strengths</th>
                      <th className="px-4 py-3">Common Gaps</th>
                      <th className="px-4 py-3 text-[#2DD4BF]">LUMORA Positioning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {LUMORA_COMPETITORS.map((row) => (
                      <tr key={row.category} className="align-top">
                        <td className="px-4 py-3 font-bold text-[#F5F5FA]">{row.category}</td>
                        <td className="px-4 py-3 text-[#A1A1B5]">{row.examples}</td>
                        <td className="px-4 py-3 text-[#A1A1B5]">{row.strengths}</td>
                        <td className="px-4 py-3 text-[#A1A1B5]">{row.limitations}</td>
                        <td className="px-4 py-3 text-[#F5F5FA]/90">{row.lumoraAngle}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#A1A1B5]">
                Note: LUMORA is a personal full-stack portfolio project—this comparison frames its
                product positioning and engineering trade-offs, not commercial market share.
              </p>
            </div>

            {/* 07 Market Gap & Positioning + 08 Proposed Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader
                  num="07"
                  title="Market Gap & Product Positioning"
                  accent="#FFB48A"
                />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Between noisy mass marketplaces and expensive, plugin-heavy SaaS templates lies a
                  practical opportunity for independent brands: calm, editorial storefronts that
                  put shipping, return, and security trust signals above the fold while retaining
                  full custom code ownership over catalog and order logic.
                </p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="08" title="Proposed Solution" accent="#2DD4BF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  LUMORA unites a React + TypeScript editorial shopping experience with a Node.js,
                  Express, and MongoDB backend—delivering structured discovery, authenticated user
                  accounts, product catalog management, and end-to-end order processing in one
                  cohesive architecture.
                </p>
              </div>
            </div>
          </div>

          {/* 09 FEATURES & WORKFLOWS + 15 UI/UX */}
          <div id="cs-product" className="scroll-mt-32 border-t border-white/12 pt-10 space-y-10">
            <div className="space-y-4">
              <SectionHeader
                num="09"
                eyebrow="Interactive Walkthrough"
                title="Key Features & Functional Workflows"
                accent="#2DD4BF"
              />
              <div className="flex flex-wrap gap-2">
                {LUMORA_WORKFLOWS.map((wf) => (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setActiveWorkflow(wf.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      activeWorkflow === wf.id
                        ? 'btn-primary-pill'
                        : 'border border-white/16 bg-white/5 text-[#A1A1B5] hover:text-[#F5F5FA]'
                    }`}
                  >
                    {wf.label}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 sm:p-6 space-y-5">
                <p className="text-sm text-[#F5F5FA]/90">{selectedWorkflow.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {selectedWorkflow.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-white/12 bg-[#07070D]/60 p-4 space-y-1.5"
                    >
                      <span className="text-[11px] font-bold tabular-nums text-[#2DD4BF]">
                        Step 0{idx + 1}
                      </span>
                      <p className="text-sm font-bold text-[#F5F5FA]">{step.title}</p>
                      <p className="text-xs leading-relaxed text-[#A1A1B5]">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 15 UI/UX Design Decisions */}
            <div className="space-y-4">
              <SectionHeader
                num="15"
                eyebrow="Observed from Real Screenshot"
                title="UI/UX Design Decisions"
                accent="#F472B6"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Editorial Serif + Clean Sans Hierarchy',
                    text: 'The storefront pairs a high-contrast editorial display serif ("Live Beautifully. Shop Effortlessly.") with clean sans-serif navigation and UI labels—creating warmth and visual differentiation from generic store grids.',
                  },
                  {
                    title: 'Calm Organic Palette',
                    text: 'Deep forest green anchors brand identity, primary CTAs ("Shop Collection"), and botanical rosette marks against a warm alabaster/cream surface so lifestyle photography pops naturally.',
                  },
                  {
                    title: 'Above-the-Fold Trust Strip',
                    text: 'Free shipping $50.00+, 30-day easy returns with prepaid labels, and protected checkout appear immediately beneath primary actions—directly targeting Baymard’s top abandonment drivers.',
                  },
                  {
                    title: 'Low-Friction Utility Header',
                    text: 'Top navigation organizes Shop, Collections, New Arrivals, Deals, and About on center axis while grouping Currency (USD $), Search, Account, and Shopping Bag counter cleanly on the right.',
                  },
                ].map((d) => (
                  <div
                    key={d.title}
                    className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-1.5"
                  >
                    <p className="text-sm font-extrabold text-[#F5F5FA]">{d.title}</p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#A1A1B5]">{d.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 10-14 & 16 ENGINEERING & ARCHITECTURE */}
          <div
            id="cs-architecture"
            className="scroll-mt-32 border-t border-white/12 pt-10 space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="10" title="Frontend Architecture" accent="#2DD4BF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Built with <strong className="text-[#F5F5FA]">React</strong> and{' '}
                  <strong className="text-[#F5F5FA]">TypeScript</strong> to enforce typed props,
                  product/order interfaces, and modular component boundaries across navigation,
                  discovery, cart/bag badge state, account flows, and admin catalog screens.
                </p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="11" title="Backend Architecture" accent="#7C5CFF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Powered by <strong className="text-[#F5F5FA]">Node.js</strong> and{' '}
                  <strong className="text-[#F5F5FA]">Express</strong> structured around RESTful
                  routes separating authentication, product catalog management, and order
                  processing—keeping pricing checks, validation, and access control on the server.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A1A1B5]">
                <Layers className="h-3.5 w-3.5 text-[#7C5CFF]" aria-hidden="true" />
                <span>Full-Stack System Architecture Diagram</span>
              </div>
              <SystemArchitectureDiagram />
            </div>

            {/* 12 Database Design */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <SectionHeader
                  num="12"
                  eyebrow="MongoDB Document Model"
                  title="Database Design"
                  accent="#F472B6"
                />
                <span className="text-[11px] font-medium text-[#A1A1B5]">
                  Representative schema for verified MERN stack (source repo not mounted here)
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {LUMORA_MONGO_COLLECTIONS.map((col) => (
                  <button
                    key={col.name}
                    type="button"
                    onClick={() => setActiveCollection(col.name)}
                    className={`rounded-full px-3.5 py-1 text-xs font-bold cursor-pointer transition-colors ${
                      activeCollection === col.name
                        ? 'border border-[#F472B6]/60 bg-[#F472B6]/16 text-[#F5F5FA]'
                        : 'border border-white/14 bg-white/5 text-[#A1A1B5] hover:text-[#F5F5FA]'
                    }`}
                  >
                    {col.name}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-3">
                <p className="text-sm font-bold text-[#F5F5FA]">{selectedCollection.name}</p>
                <p className="text-xs sm:text-sm text-[#A1A1B5]">{selectedCollection.purpose}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedCollection.keyFields.map((field) => (
                    <code
                      key={field}
                      className="rounded-lg border border-white/14 bg-[#07070D]/80 px-2.5 py-1 text-[11px] text-[#2DD4BF]"
                    >
                      {field}
                    </code>
                  ))}
                </div>
                <p className="text-xs text-[#A1A1B5] pt-1">
                  <strong className="text-[#F5F5FA]">Relationships:</strong>{' '}
                  {selectedCollection.relationships}
                </p>
              </div>
            </div>

            {/* 13 API Integration */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <SectionHeader
                  num="13"
                  eyebrow="Illustrative REST Contract"
                  title="API Integration"
                  accent="#2DD4BF"
                />
                <span className="text-[11px] font-medium text-[#A1A1B5]">
                  Mapped to confirmed auth, catalog &amp; order capabilities
                </span>
              </div>

              <div className="space-y-3">
                {LUMORA_API_GROUPS.map((group) => (
                  <div
                    key={group.domain}
                    className="overflow-x-auto rounded-2xl border border-white/14 bg-white/[0.03]"
                  >
                    <p className="border-b border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F5FA]">
                      {group.domain}
                    </p>
                    <table className="w-full min-w-[560px] text-left text-xs">
                      <tbody className="divide-y divide-white/8">
                        {group.endpoints.map((ep) => (
                          <tr key={`${ep.method}-${ep.path}`}>
                            <td className="px-4 py-2.5 w-20">
                              <span
                                className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                                  METHOD_COLORS[ep.method] || ''
                                }`}
                              >
                                {ep.method}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 font-semibold text-[#F5F5FA] whitespace-nowrap">
                              {ep.path}
                            </td>
                            <td className="px-4 py-2.5 text-[#FFB48A] whitespace-nowrap">
                              {ep.access}
                            </td>
                            <td className="px-4 py-2.5 text-[#A1A1B5]">{ep.purpose}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>

            {/* 14 Authentication & Security + 16 Challenges & Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-3">
                <SectionHeader num="14" title="Authentication & Security" accent="#7C5CFF" />
                <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1B5]">
                  {[
                    'Protected customer and administrative routes gated by server-side auth middleware.',
                    'Client-side TypeScript typing paired with backend payload validation before database writes.',
                    'Separation between public storefront reads and authenticated product/order mutations.',
                    'Authoritative server-side order total handling to prevent client-tampered pricing.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Lock className="h-3.5 w-3.5 text-[#7C5CFF] mt-1 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-3">
                <SectionHeader num="16" title="Technical Challenges & Solutions" accent="#FFB48A" />
                <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1B5]">
                  {[
                    'Balancing rich editorial visuals with fast catalog scanning using structured hierarchy and clear navigation categories.',
                    'Keeping historical orders accurate when catalog items change by snapshotting product details and unit pricing inside order records.',
                    'Maintaining type consistency across storefront UI, API payloads, and backend business rules via TypeScript.',
                    'Isolating storefront shopping state from privileged product/order management routes.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#FFB48A] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 17-19 ROLE, STATUS & ROADMAP */}
          <div id="cs-status" className="scroll-mt-32 border-t border-white/12 pt-10 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="17" title="My Role & Responsibilities" accent="#2DD4BF" />
                <p className="text-sm leading-relaxed text-[#A1A1B5]">
                  Full Stack Developer (Personal Project). Designed and implemented the React +
                  TypeScript editorial storefront, Node.js + Express backend APIs, MongoDB data
                  layer, authentication flows, product management, and order processing end to end.
                </p>
              </div>
              <div className="rounded-2xl border border-white/14 bg-white/[0.04] p-5 space-y-2.5">
                <SectionHeader num="19" title="Future Improvements" accent="#F472B6" />
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#A1A1B5]">
                  <li>• Live multi-currency exchange conversion and localized shipping rules.</li>
                  <li>• Integrated payment gateway webhooks (e.g., Stripe) with automated receipts.</li>
                  <li>• Automated test suite (unit + API integration) and Lighthouse CI tracking.</li>
                  <li>• Order notification emails, size/fit guidance, and analytics dashboard.</li>
                </ul>
              </div>
            </div>

            {/* 18 Development Status & Transparent Verification Matrix */}
            <div className="space-y-4">
              <SectionHeader
                num="18"
                eyebrow="Honest Technical Verification"
                title="Development Status & Scope Matrix"
                accent="#7C5CFF"
              />
              <div className="overflow-x-auto rounded-2xl border border-white/14 bg-white/[0.03]">
                <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-white/12 bg-white/[0.04] text-[11px] font-bold uppercase tracking-wider text-[#A1A1B5]">
                    <tr>
                      <th className="px-4 py-3">Capability / Detail</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Verification Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#F5F5FA]">
                        Editorial storefront UI, navigation &amp; trust strip
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#2DD4BF]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Implemented
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#A1A1B5]">
                        Directly verified via provided real application screenshot.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#F5F5FA]">
                        Shopping experience, auth, product management &amp; order processing
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#2DD4BF]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Implemented
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#A1A1B5]">
                        Confirmed by project owner on React, TypeScript, Node.js, Express &amp; MongoDB stack.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#F5F5FA]">
                        Exact schema field names, route paths &amp; live deployment URL
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FFB48A]/40 bg-[#FFB48A]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#FFB48A]">
                          Repo / URL Pending
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#A1A1B5]">
                        Source repository and live URL were not attached here; schema/API tables above are labeled as representative.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#F5F5FA]">
                        Traffic, revenue, Lighthouse scores &amp; conversion metrics
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/8 px-2.5 py-0.5 text-[11px] font-bold text-[#A1A1B5]">
                          Not Claimed
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#A1A1B5]">
                        No unverified performance metrics, customer counts, or business results are fabricated.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 20 SCREENSHOTS & DEMONSTRATION */}
          <div id="cs-visuals" className="scroll-mt-32 border-t border-white/12 pt-10 space-y-6">
            <SectionHeader
              num="20"
              eyebrow="Real Application Visual"
              title="Project Screenshots and Demonstration"
              accent="#2DD4BF"
            />
            <div className="overflow-hidden rounded-2xl border border-white/16 bg-[#07070D]/70 p-3 sm:p-4 space-y-3">
              <button
                type="button"
                onClick={() => setZoomedImage(true)}
                className="group relative block w-full overflow-hidden rounded-xl cursor-zoom-in"
              >
                <img
                  src={lumoraHeroImg}
                  alt="LUMORA storefront hero screenshot featuring editorial typography, collection links, USD currency selector, cart counter, and free shipping / returns / protected checkout trust strip"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#07070D]/80 px-3 py-1 text-xs font-semibold text-[#F5F5FA] backdrop-blur-md">
                  <Maximize2 className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  Expand View
                </span>
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#A1A1B5]">
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  Storefront Hero — Navigation, editorial serif headline, bag counter &amp; trust bar
                </span>
                <span>Additional admin/checkout screenshots can be added as captured</span>
              </div>
            </div>

            {/* Sources & Citations */}
            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-5 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F5FA]">
                Market Research Sources &amp; Citations
              </h4>
              <ul className="space-y-2 text-xs text-[#A1A1B5]">
                {LUMORA_CITATIONS.map((cite) => (
                  <li key={cite.url} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <a
                      href={cite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#2DD4BF] hover:underline"
                    >
                      {cite.title}
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    <span className="text-[11px]">{cite.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/14 pt-6">
              <span
                aria-disabled="true"
                className="btn-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm opacity-70 cursor-default"
              >
                Live Site (URL pending)
                <ArrowUpRight className="h-4 w-4 text-[#A1A1B5]" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={onClose}
                className="btn-primary-pill px-6 py-2.5 text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded LUMORA screenshot"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#07070D]/92 p-4 backdrop-blur-md"
          onClick={(e) => {
            e.stopPropagation();
            setZoomedImage(false);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomedImage(false);
            }}
            aria-label="Close expanded screenshot"
            className="btn-glass-pill fixed top-5 right-5 z-[61] h-10 w-10 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={lumoraHeroImg}
            alt="LUMORA full-resolution storefront screenshot"
            className="max-h-[90vh] max-w-[94vw] rounded-2xl border border-white/18 object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
