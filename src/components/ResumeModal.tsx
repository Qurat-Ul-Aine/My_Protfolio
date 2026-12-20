import { useEffect, useRef, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const RESUME_SKILLS: { category: string; items: string }[] = [
  {
    category: 'Languages',
    items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3',
  },
  {
    category: 'Frontend',
    items: 'React.js, Next.js, Tailwind CSS, Responsive Design',
  },
  {
    category: 'Backend',
    items: 'Node.js, Express.js, REST APIs, JWT Authentication, Role-Based Access Control',
  },
  {
    category: 'Databases',
    items: 'PostgreSQL (Supabase, Neon), MongoDB, MySQL',
  },
  {
    category: 'Generative AI',
    items: 'LLM APIs, Prompt Engineering, RAG, Voice AI (Speech-to-Text, Text-to-Speech)',
  },
  {
    category: 'Agentic AI',
    items: 'AI Agents, Tool Use / Function Calling, Multi-Step Workflows, AI Guardrails',
  },
  {
    category: 'SEO',
    items: 'On-Page & Off-Page SEO, Keyword Research, Google Search Console, Competitor Analysis',
  },
  {
    category: 'Tools',
    items: 'Git, GitHub, VS Code, Postman, Vercel, Render, Hostinger',
  },
];

interface ResumeEntry {
  title: string;
  meta?: string;
  location?: string;
  bullets: string[];
}

const RESUME_EXPERIENCE: ResumeEntry[] = [
  {
    title: 'Freelance Full Stack Developer',
    meta: 'Remote · Dec 2025 – Present',
    bullets: [
      'Design, build, and deploy full-stack web applications for clients using React.js, Next.js, Node.js, Express, and PostgreSQL/MongoDB, from requirements to live launch.',
      'Built client websites and web apps, including e-commerce stores, landing pages, and role-based dashboards, with authentication, admin panels, and mobile-first interfaces.',
      'Integrated third-party APIs and Generative AI / LLM APIs into client applications.',
      'Applied on-page SEO best practices (semantic HTML, metadata, performance tuning) to every build so sites are discoverable from day one.',
      'Managed the full project lifecycle independently: scoping, communication, development, deployment, and post-launch fixes.',
    ],
  },
  {
    title: 'Web Development Intern',
    meta: 'indoLike, India · Aug 2025 – Sep 2025',
    bullets: [
      'Built responsive user interfaces with React.js, HTML, and JavaScript for production features.',
      'Improved front-end components to enhance user experience and page performance.',
    ],
  },
  {
    title: 'SEO Intern',
    meta: '5xDigital, Islamabad, Pakistan · Jun 2025 – Dec 2025',
    bullets: [
      'Performed on-page and off-page SEO for live client websites, including keyword research and content optimization.',
      'Monitored site performance with Google Search Console to guide optimization decisions.',
      'Conducted competitor analysis to shape SEO strategy and improve search visibility.',
    ],
  },
];

const RESUME_PROJECTS: ResumeEntry[] = [
  {
    title: 'digiMunshi — Voice-Only Urdu AI Khata for Shopkeepers',
    meta: 'Live Demo · Team hackathon project (48 hrs)',
    location: 'Voice AI Agent, Urdu Speech-to-Text/TTS, Guardrails, JWT',
    bullets: [
      'Co-built a voice-only AI ledger agent for Pakistani shopkeepers: speak natural Urdu to add udhaar, record payments, and check balances, with spoken replies and no typing. Shipped as a free Android app.',
      'Solves a real barrier: existing khata apps depend on typing, which keeps semi-literate shopkeepers on paper ledgers.',
      'Engineered AI guardrails: balance read-back, name disambiguation, unusual-amount flagging, and soft-delete with spoken confirmation.',
      'Added Urdu and Punjabi-accent voice recognition, WhatsApp receipts, cloud sync, and JWT-secured multi-tenant accounts.',
    ],
  },
  {
    title: 'Interviewly — AI Mock Interview Platform',
    meta: 'Live Demo · Next.js, Node.js, Generative AI, AI Agent, Speech-to-Text',
    bullets: [
      'Built a voice-based AI interview agent that generates role-specific questions and asks follow-ups in real time.',
      'Implemented AI-powered scoring on a transparent four-dimension rubric, with question-by-question review and sample answers.',
      'Added transcript correction with re-evaluation and progress tracking across interviews.',
    ],
  },
  {
    title: 'Life Ways Rehabilitation Center — Healthcare Platform',
    meta: 'app.lifewaysrehab.com · Live client project',
    location: 'React, Node.js/Express, Database, AI Integration',
    bullets: [
      'Built a full-stack platform with role-based dashboards for patients, doctors, and admins.',
      'Added appointment booking, video consultations, AI-powered doctor recommendations, and e-prescriptions.',
    ],
  },
  {
    title: 'E-Commerce Platform',
    meta: '',
    location: 'React, Node.js, Express',
    bullets: [
      'Built a full-stack store with authentication, shopping cart, and an admin panel.',
    ],
  },
  {
    title: 'SaaS Landing Page',
    meta: '',
    location: 'Next.js, Tailwind CSS, GSAP',
    bullets: [
      'Built an animated, fully responsive product landing page with GSAP scroll animations and micro-interactions.',
    ],
  },
];

const RESUME_EDUCATION = [
  {
    title: 'BS in Computer Science — Federal Urdu University, Islamabad',
    meta: '2022 – 2026',
    detail: 'CGPA: 3.64 / 4.00',
  },
];

const RESUME_CERTIFICATIONS = [
  '3-Month Full Stack Training — NAVTTC x MetaPi, Islamabad',
  'Generative & Agentic AI — 3-Month Course (Aug 2026 – Oct 2026)',
  'National Skill Competency Test (NSCT) 2026 — 78.2 Percentile (HEC, PSEB & P@SHA)',
  'Full Stack Web Development — CodeWithHarry',
  'SEO Certification — 5xDigital (7-month internship)',
];

async function downloadResumePdf(): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const left = 14;
  const right = 196;
  const maxWidth = right - left;
  const pageBottom = 285;
  let y = 18;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageBottom) {
      doc.addPage();
      y = 18;
    }
  };

  const drawTextLines = (
    text: string,
    x: number,
    width: number,
    lineHeight: number,
    color: [number, number, number] = [17, 24, 39],
    fontStyle: 'normal' | 'bold' = 'normal',
    fontSize = 9.5
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, width) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text(title, left, y);
    y += 1.5;
    doc.setDrawColor(45, 212, 191);
    doc.setLineWidth(0.35);
    doc.line(left, y, right, y);
    y += 4.8;
  };

  const drawBullet = (text: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(17, 24, 39);
    const lines = doc.splitTextToSize(text, maxWidth - 4.5) as string[];
    lines.forEach((line, idx) => {
      ensureSpace(4.1);
      if (idx === 0) {
        doc.text('•', left + 1, y);
      }
      doc.text(line, left + 4.5, y);
      y += 4.1;
    });
  };

  const drawEntry = (entry: ResumeEntry, options?: { showMeta?: boolean }) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(17, 24, 39);
    doc.text(entry.title, left, y);
    y += 4.2;

    if (options?.showMeta === false && entry.meta) {
      drawTextLines(entry.meta, left, maxWidth, 4, [75, 85, 99], 'normal', 8.8);
    } else if (entry.meta) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(75, 85, 99);
      const metaLines = doc.splitTextToSize(entry.meta, maxWidth - (entry.location ? 90 : 0)) as string[];
      metaLines.forEach((line) => {
        ensureSpace(4);
        doc.text(line, left, y);
        y += 4;
      });
      if (entry.location) {
        ensureSpace(4);
        doc.text(entry.location, right, y - metaLines.length * 4, { align: 'right' });
      }
    } else if (entry.location) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(75, 85, 99);
      doc.text(entry.location, right, y - 4.2, { align: 'right' });
    }

    for (const bullet of entry.bullets) {
      drawBullet(bullet);
    }
    y += 2.5;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39);
  doc.text('QURAT UL AIN', left, y);
  y += 6.5;

  drawTextLines(
    'Full Stack Developer | React · Next.js · Node.js | Generative & Agentic AI',
    left,
    maxWidth,
    4.4,
    [17, 24, 39],
    'bold',
    10
  );
  drawTextLines(
    'Islamabad, Pakistan · 0343 0081774 · qulain757@gmail.com · github.com/Qurat-Ul-Aine · linkedin.com/in/qurat-ul-ain',
    left,
    maxWidth,
    4.1,
    [75, 85, 99],
    'normal',
    9
  );

  // PROFESSIONAL SUMMARY
  drawSectionHeading('PROFESSIONAL SUMMARY');
  drawTextLines(
    'Full Stack Developer who ships production-ready web applications end to end, from React and Next.js interfaces to Node.js APIs and PostgreSQL/MongoDB databases. Trained in Generative and Agentic AI, with hands-on experience building AI agents and LLM-powered products, including digiMunshi, a voice-only Urdu AI khata with built-in guardrails that lets Pakistani shopkeepers manage credit hands-free, and a live healthcare platform for a rehabilitation center. Brings a Computer Science degree (CGPA 3.64/4.00) and practical SEO expertise to build fast, responsive, search-friendly products that solve real problems.',
    left,
    maxWidth,
    4.2,
    [17, 24, 39],
    'normal',
    9.3
  );

  // TECHNICAL SKILLS
  drawSectionHeading('TECHNICAL SKILLS');
  for (const row of RESUME_SKILLS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(17, 24, 39);
    const label = `${row.category}: `;
    const labelWidth = doc.getTextWidth(label);
    const firstLine = doc.splitTextToSize(row.items, maxWidth - labelWidth) as string[];
    ensureSpace(4.2);
    doc.text(label, left, y);
    doc.setFont('helvetica', 'normal');
    doc.text(firstLine[0] || '', left + labelWidth, y);
    y += 4.2;

    if (firstLine.length > 1) {
      const restText = firstLine.slice(1).join(' ');
      drawTextLines(restText, left, maxWidth, 4.2, [17, 24, 39], 'normal', 9.3);
    }
  }

  // PROFESSIONAL EXPERIENCE
  drawSectionHeading('PROFESSIONAL EXPERIENCE');
  for (const entry of RESUME_EXPERIENCE) {
    drawEntry(entry);
  }

  // FEATURED PROJECTS
  drawSectionHeading('FEATURED PROJECTS');
  for (const project of RESUME_PROJECTS) {
    drawEntry(project);
  }

  // EDUCATION
  drawSectionHeading('EDUCATION');
  for (const edu of RESUME_EDUCATION) {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(17, 24, 39);
    doc.text(edu.title, left, y);
    y += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    const eduMeta = edu.detail ? `${edu.meta} · ${edu.detail}` : edu.meta;
    doc.text(eduMeta, left, y);
    y += 5;
  }

  // CERTIFICATIONS
  drawSectionHeading('CERTIFICATIONS');
  for (const cert of RESUME_CERTIFICATIONS) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(17, 24, 39);
    const lines = doc.splitTextToSize(`• ${cert}`, maxWidth - 4.5) as string[];
    lines.forEach((line, idx) => {
      ensureSpace(4.1);
      doc.text(idx === 0 ? '•' : '', left + 1, y);
      doc.text(line.replace(/^•\s*/, ''), left + 4.5, y);
      y += 4.1;
    });
    y += 1;
  }

  doc.save('Qurat-Ul-Ain-Resume.pdf');
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [savingPdf, setSavingPdf] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    setSavedNotice(null);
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
  }, [isOpen, onClose]);

  const handleSavePdf = async () => {
    if (savingPdf) return;
    setSavingPdf(true);
    try {
      await downloadResumePdf();
      setSavedNotice('Downloaded Qurat-Ul-Ain-Resume.pdf');
      window.setTimeout(() => setSavedNotice(null), 3500);
    } finally {
      setSavingPdf(false);
    }
  };

  const handlePrint = () => {
    let beforePrintFired = false;
    const onBeforePrint = () => {
      beforePrintFired = true;
    };
    window.addEventListener('beforeprint', onBeforePrint, { once: true });

    try {
      window.print();
    } catch {
      beforePrintFired = false;
    }

    window.setTimeout(() => {
      window.removeEventListener('beforeprint', onBeforePrint);
      if (!beforePrintFired) {
        void handleSavePdf().then(() => {
          setSavedNotice('Print blocked by preview — saved PDF instead');
          window.setTimeout(() => setSavedNotice(null), 4000);
        });
      }
    }, 150);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="resume-modal-root fixed inset-0 z-50 overflow-y-auto bg-[#07070D]/85 backdrop-blur-xl px-4 pb-10 pt-0 sm:px-6"
      onClick={onClose}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        .resume-paper-sheet {
          font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;
          font-size: 10.5pt;
          line-height: 1.45;
          color: #111827;
          background-color: #FFFFFF;
          max-width: 820px;
          width: 100%;
          padding: 40px;
          margin: 20px auto 0;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          border-radius: 4px;
        }

        @media (max-width: 639px) {
          .resume-paper-sheet {
            padding: 24px;
          }
        }

        .resume-name {
          font-size: 26pt;
          line-height: 1.12;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #111827;
          margin: 0;
        }

        .resume-section-heading {
          font-size: 11pt;
          line-height: 1.3;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #111827;
          border-bottom: 1px solid #2DD4BF;
          padding-bottom: 3px;
          margin: 0 0 8px 0;
        }

        .resume-bullets {
          list-style-type: disc;
          padding-left: 18px;
          margin: 4px 0 0 0;
        }

        .resume-bullets li {
          margin: 2px 0;
        }

        @media print {
          @page {
            size: A4 portrait;
            margin: 14mm;
          }

          html,
          body {
            background: #FFFFFF !important;
            color: #111827 !important;
            margin: 0 !important;
            padding: 0 !important;
            height: auto !important;
            overflow: visible !important;
          }

          body #root > div > div:not(.resume-modal-root) {
            display: none !important;
          }

          .resume-modal-root {
            position: static !important;
            inset: auto !important;
            display: block !important;
            overflow: visible !important;
            background: #FFFFFF !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .resume-modal-scroller {
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .resume-modal-toolbar {
            display: none !important;
          }

          .resume-paper-sheet {
            max-width: none !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background: #FFFFFF !important;
            font-size: 10pt;
            line-height: 1.4;
          }

          .resume-entry,
          .resume-section {
            break-inside: avoid;
            page-break-inside: avoid;
          }
        }
      `}</style>

      <div
        ref={dialogRef}
        className="resume-modal-scroller mx-auto max-w-[820px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky toolbar above the paper sheet */}
        <div className="resume-modal-toolbar sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#07070D]/92 px-4 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
              Resume summary
            </p>
            {savedNotice && (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5FA]"
              >
                <Check className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                {savedNotice}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 text-xs cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <Printer className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={handleSavePdf}
              disabled={savingPdf}
              className="btn-primary-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs cursor-pointer whitespace-nowrap disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {savingPdf ? 'Saving PDF...' : 'Save PDF'}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="btn-glass-pill inline-flex h-9 w-9 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* White A4-style single-column paper sheet */}
        <article className="resume-paper-sheet">
          {/* Header */}
          <div className="mb-4">
            <h2 id="resume-modal-title" className="resume-name">
              QURAT UL AIN
            </h2>
            <p className="mt-1 font-semibold text-[#111827]">
              Full Stack Developer | React · Next.js · Node.js | Generative &amp; Agentic AI
            </p>
            <p className="mt-1 text-[#4B5563]">
              Islamabad, Pakistan · 0343 0081774 · qulain757@gmail.com · github.com/Qurat-Ul-Aine · linkedin.com/in/qurat-ul-ain
            </p>
          </div>

          {/* PROFESSIONAL SUMMARY */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">PROFESSIONAL SUMMARY</h3>
            <p className="m-0">
              Full Stack Developer who ships production-ready web applications end to end, from React and Next.js interfaces to
              Node.js APIs and PostgreSQL/MongoDB databases. Trained in Generative and Agentic AI, with hands-on
              experience building AI agents and LLM-powered products, including digiMunshi, a voice-only Urdu AI khata with
              built-in guardrails that lets Pakistani shopkeepers manage credit hands-free, and a live healthcare platform for a
              rehabilitation center. Brings a Computer Science degree (CGPA 3.64/4.00) and practical SEO expertise to build fast,
              responsive, search-friendly products that solve real problems.
            </p>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">TECHNICAL SKILLS</h3>
            <div className="space-y-1">
              {RESUME_SKILLS.map((row) => (
                <p key={row.category} className="m-0">
                  <strong className="font-semibold text-[#111827]">{row.category}:</strong>{' '}
                  {row.items}
                </p>
              ))}
            </div>
          </section>

          {/* PROFESSIONAL EXPERIENCE */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">PROFESSIONAL EXPERIENCE</h3>
            <div className="space-y-3">
              {RESUME_EXPERIENCE.map((entry) => (
                <div key={entry.title} className="resume-entry">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <strong className="font-bold text-[#111827]">{entry.title}</strong>
                    <span className="text-[#4B5563]">{entry.meta}</span>
                  </div>
                  <ul className="resume-bullets">
                    {entry.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURED PROJECTS */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">FEATURED PROJECTS</h3>
            <div className="space-y-3">
              {RESUME_PROJECTS.map((project) => (
                <div key={project.title} className="resume-entry">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <strong className="font-bold text-[#111827]">{project.title}</strong>
                    {project.meta && <span className="text-[#4B5563]">{project.meta}</span>}
                  </div>
                  {project.location && (
                    <p className="mt-0.5 mb-0.5 font-medium text-[#111827]">{project.location}</p>
                  )}
                  <ul className="resume-bullets">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">EDUCATION</h3>
            <div className="space-y-1">
              {RESUME_EDUCATION.map((edu) => (
                <div key={edu.title} className="resume-entry">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <strong className="font-bold text-[#111827]">{edu.title}</strong>
                    <span className="text-[#4B5563]">{edu.meta}</span>
                  </div>
                  <p className="mt-0.5 mb-0 text-[#4B5563]">{edu.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CERTIFICATIONS */}
          <section className="resume-section">
            <h3 className="resume-section-heading">CERTIFICATIONS</h3>
            <ul className="resume-bullets">
              {RESUME_CERTIFICATIONS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
