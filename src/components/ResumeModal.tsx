import { useEffect, useRef, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const TECHNICAL_SKILLS = [
  {
    category: 'Frontend',
    items: 'HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), TypeScript, React.js, Next.js',
  },
  {
    category: 'Backend',
    items: 'Node.js, Express.js, REST APIs, Socket.io, JWT authentication',
  },
  {
    category: 'Databases',
    items: 'PostgreSQL, MongoDB, MySQL, Prisma ORM (MERN and PERN stacks)',
  },
  {
    category: 'Tools',
    items: 'Git and GitHub, Vite, Cloudinary, production deployment, AI-assisted coding workflows',
  },
  {
    category: 'Additional: AI',
    items: 'Generative AI, Agentic AI (tool calling), RAG and vector retrieval, prompt design, AI evaluation',
  },
  {
    category: 'Additional: SEO',
    items: 'Technical SEO, On-page SEO, Schema.org JSON-LD, Core Web Vitals (LCP, CLS, INP), sitemaps and indexation',
  },
];

async function downloadResumePdf(): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const left = 14;
  const right = 196;
  const maxWidth = right - left;
  let y = 18;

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
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title: string) => {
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
    doc.setFontSize(9.5);
    doc.setTextColor(17, 24, 39);
    const lines = doc.splitTextToSize(text, maxWidth - 4.5) as string[];
    lines.forEach((line, idx) => {
      if (idx === 0) {
        doc.text('•', left + 1, y);
      }
      doc.text(line, left + 4.5, y);
      y += 4.1;
    });
  };

  const drawEntryHeader = (title: string, rightText: string, subtitle?: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(17, 24, 39);
    doc.text(title, left, y);

    if (rightText) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(75, 85, 99);
      doc.text(rightText, right, y, { align: 'right' });
    }
    y += 4.2;

    if (subtitle) {
      drawTextLines(subtitle, left, maxWidth, 4.1, [75, 85, 99], 'normal', 9);
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39);
  doc.text('QURAT UL AIN', left, y);
  y += 6.5;

  drawTextLines(
    'Full Stack Developer · AI-Enabled Web Applications · Technical SEO',
    left,
    maxWidth,
    4.4,
    [17, 24, 39],
    'bold',
    9.8
  );
  drawTextLines(
    'Islamabad, Pakistan · qulain757@gmail.com · [portfolio URL] · [LinkedIn URL] · [GitHub URL]',
    left,
    maxWidth,
    4.1,
    [75, 85, 99],
    'normal',
    9
  );
  drawTextLines(
    'Open to remote worldwide, Pakistan and Gulf time zones',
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
    'Full Stack Developer (React, Next.js, Node.js, PostgreSQL, MongoDB) with additional experience in generative and agentic AI and technical SEO.',
    left,
    maxWidth,
    4.2,
    [17, 24, 39],
    'normal',
    9.5
  );

  // TECHNICAL SKILLS
  drawSectionHeading('TECHNICAL SKILLS');
  for (const row of TECHNICAL_SKILLS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 24, 39);
    const label = `${row.category}: `;
    const labelWidth = doc.getTextWidth(label);
    const firstLine = doc.splitTextToSize(row.items, maxWidth - labelWidth) as string[];
    doc.text(label, left, y);
    doc.setFont('helvetica', 'normal');
    doc.text(firstLine[0] || '', left + labelWidth, y);
    y += 4.2;

    if (firstLine.length > 1) {
      const restText = firstLine.slice(1).join(' ');
      drawTextLines(restText, left, maxWidth, 4.2, [17, 24, 39], 'normal', 9.5);
    }
  }

  // SELECTED PROJECT
  drawSectionHeading('SELECTED PROJECT');
  drawEntryHeader(
    'Life Ways Rehabilitation Center',
    '[Live: URL]',
    'One platform to run a rehabilitation center: appointments, telehealth, therapy and reports across 5 role-based portals'
  );
  drawTextLines(
    'React, TypeScript, Vite, Tailwind, shadcn/ui, Node.js, Express, Prisma, MySQL, Socket.io, Cloudinary',
    left,
    maxWidth,
    4.1,
    [75, 85, 99],
    'normal',
    9
  );
  y += 0.5;
  drawBullet(
    'Built a full-stack platform with a public website and 5 role-based portals (Admin, Doctor, Patient/Family, Staff, Intern) secured with JWT authentication.'
  );
  drawBullet(
    'Designed a Prisma schema of about 58 models and 18 backend API areas covering appointments, therapy plans, prescriptions, screening, messaging, and reports.'
  );
  drawBullet(
    'Implemented a Socket.io telehealth waiting room, smart doctor recommendation, notification and email workflows, and PDF report export.'
  );

  // EXPERIENCE
  drawSectionHeading('EXPERIENCE');
  drawEntryHeader('Full Stack Developer, Freelance', 'Apr 2026 – Present');
  y += 0.5;
  drawBullet(
    'Design and build complete web applications for clients, from requirements and database design to APIs, frontend and deployment.'
  );
  drawBullet(
    'Implement secure JWT authentication, role-based access, REST APIs and real-time features with Socket.io.'
  );
  drawBullet(
    'Handle media uploads, email workflows and production deployment, and maintain applications after release.'
  );

  y += 2;
  drawEntryHeader('Generative & Agentic AI Program, Pak Angels', 'Aug 2026 – Oct 2026');
  y += 0.5;
  drawBullet(
    'Completed the Generative and Agentic AI program organized by Pak Angels.'
  );
  drawBullet(
    'Built and deployed generative and agentic AI projects, including Digimunshi.'
  );
  drawBullet(
    'Worked with RAG, tool calling, structured JSON outputs, prompt design and AI evaluation.'
  );

  y += 2;
  drawEntryHeader('SEO Specialist', 'Jun 2025 – Feb 2026', '5x Digital, COMSATS');
  y += 0.5;
  drawBullet(
    'Audited crawlability, indexation, broken links and redirects, and page speed to prioritize technical fixes.'
  );
  drawBullet(
    'Optimized title tags, meta descriptions, heading hierarchy, and internal linking across [X] pages.'
  );
  drawBullet(
    'Mapped keywords to search intent and restructured content; added Schema.org JSON-LD for rich results.'
  );
  drawBullet('Tracked organic impressions, clicks, and technical health in regular reports.');

  y += 2;
  drawEntryHeader('Frontend Intern', 'Aug 2025 – Oct 2025', '[Indolike] · Part-time, remote');
  y += 0.5;
  drawBullet(
    'Built responsive frontend components and production UI pages using HTML, CSS, JavaScript and React in a collaborative remote team.'
  );

  // EDUCATION AND TRAINING
  drawSectionHeading('EDUCATION AND TRAINING');
  drawEntryHeader('[Degree]', '[Year]', '[University]');
  y += 1.5;
  drawTextLines(
    'Technical and On-Page SEO Track · Generative and Agentic AI Systems (Applied AI Engineering)',
    left,
    maxWidth,
    4.2,
    [17, 24, 39],
    'normal',
    9.5
  );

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
              Full Stack Developer · AI-Enabled Web Applications · Technical SEO
            </p>
            <p className="mt-1 text-[#4B5563]">
              Islamabad, Pakistan · qulain757@gmail.com · [portfolio URL] · [LinkedIn URL] · [GitHub URL]
            </p>
            <p className="mt-0.5 text-[#4B5563]">
              Open to remote worldwide, Pakistan and Gulf time zones
            </p>
          </div>

          {/* PROFESSIONAL SUMMARY */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">PROFESSIONAL SUMMARY</h3>
            <p className="m-0">
              Full Stack Developer (React, Next.js, Node.js, PostgreSQL, MongoDB) with additional experience in generative and agentic AI and technical SEO.
            </p>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">TECHNICAL SKILLS</h3>
            <div className="space-y-1">
              {TECHNICAL_SKILLS.map((row) => (
                <p key={row.category} className="m-0">
                  <strong className="font-semibold text-[#111827]">{row.category}:</strong>{' '}
                  {row.items}
                </p>
              ))}
            </div>
          </section>

          {/* SELECTED PROJECT */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">SELECTED PROJECT</h3>
            <div className="resume-entry">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <strong className="font-bold text-[#111827]">
                  Life Ways Rehabilitation Center
                </strong>
                <span className="text-[#4B5563]">[Live: URL]</span>
              </div>
              <p className="mt-0.5 mb-0.5 font-medium text-[#111827]">
                One platform to run a rehabilitation center: appointments, telehealth, therapy and reports across 5 role-based portals
              </p>
              <p className="mt-0.5 mb-1 text-[#4B5563]">
                React, TypeScript, Vite, Tailwind, shadcn/ui, Node.js, Express, Prisma, MySQL, Socket.io, Cloudinary
              </p>
              <ul className="resume-bullets">
                <li>
                  Built a full-stack platform with a public website and 5 role-based portals (Admin, Doctor, Patient/Family, Staff, Intern) secured with JWT authentication.
                </li>
                <li>
                  Designed a Prisma schema of about 58 models and 18 backend API areas covering appointments, therapy plans, prescriptions, screening, messaging, and reports.
                </li>
                <li>
                  Implemented a Socket.io telehealth waiting room, smart doctor recommendation, notification and email workflows, and PDF report export.
                </li>
              </ul>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section className="resume-section mb-4">
            <h3 className="resume-section-heading">EXPERIENCE</h3>
            <div className="space-y-3">
              <div className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <strong className="font-bold text-[#111827]">
                    Full Stack Developer, Freelance
                  </strong>
                  <span className="text-[#4B5563]">Apr 2026 – Present</span>
                </div>
                <ul className="resume-bullets">
                  <li>
                    Design and build complete web applications for clients, from requirements and database design to APIs, frontend and deployment.
                  </li>
                  <li>
                    Implement secure JWT authentication, role-based access, REST APIs and real-time features with Socket.io.
                  </li>
                  <li>
                    Handle media uploads, email workflows and production deployment, and maintain applications after release.
                  </li>
                </ul>
              </div>

              <div className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <strong className="font-bold text-[#111827]">
                    Generative &amp; Agentic AI Program, Pak Angels
                  </strong>
                  <span className="text-[#4B5563]">Aug 2026 – Oct 2026</span>
                </div>
                <ul className="resume-bullets">
                  <li>
                    Completed the Generative and Agentic AI program organized by Pak Angels.
                  </li>
                  <li>
                    Built and deployed generative and agentic AI projects, including Digimunshi.
                  </li>
                  <li>
                    Worked with RAG, tool calling, structured JSON outputs, prompt design and AI evaluation.
                  </li>
                </ul>
              </div>

              <div className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <strong className="font-bold text-[#111827]">SEO Specialist</strong>
                  <span className="text-[#4B5563]">Jun 2025 – Feb 2026</span>
                </div>
                <p className="mt-0.5 mb-1 text-[#4B5563]">5x Digital, COMSATS</p>
                <ul className="resume-bullets">
                  <li>
                    Audited crawlability, indexation, broken links and redirects, and page speed to prioritize technical fixes.
                  </li>
                  <li>
                    Optimized title tags, meta descriptions, heading hierarchy, and internal linking across [X] pages.
                  </li>
                  <li>
                    Mapped keywords to search intent and restructured content; added Schema.org JSON-LD for rich results.
                  </li>
                  <li>
                    Tracked organic impressions, clicks, and technical health in regular reports.
                  </li>
                </ul>
              </div>

              <div className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <strong className="font-bold text-[#111827]">Frontend Intern</strong>
                  <span className="text-[#4B5563]">Aug 2025 – Oct 2025</span>
                </div>
                <p className="mt-0.5 mb-1 text-[#4B5563]">[Indolike] · Part-time, remote</p>
                <ul className="resume-bullets">
                  <li>
                    Built responsive frontend components and production UI pages using HTML, CSS, JavaScript and React in a collaborative remote team.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* EDUCATION AND TRAINING */}
          <section className="resume-section">
            <h3 className="resume-section-heading">EDUCATION AND TRAINING</h3>
            <div className="space-y-2">
              <div className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <strong className="font-bold text-[#111827]">[Degree]</strong>
                  <span className="text-[#4B5563]">[Year]</span>
                </div>
                <p className="mt-0.5 mb-0 text-[#4B5563]">[University]</p>
              </div>

              <p className="resume-entry m-0 pt-0.5 text-[#111827]">
                Technical and On-Page SEO Track · Generative and Agentic AI Systems (Applied AI Engineering)
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
