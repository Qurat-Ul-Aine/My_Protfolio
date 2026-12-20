import { useEffect, useState } from 'react';
import { Github, Instagram, Linkedin, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const TRACKED_SECTION_IDS = [
  'about',
  'capabilities',
  'skills',
  'process',
  'projects',
  'experience',
  'certifications',
  'soft-skills',
  'contact',
] as const;

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const sections = TRACKED_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const computeActive = () => {
      if (window.scrollY < 180) {
        setActiveSection('top');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const anchorY = 180;
      let current = 'top';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom > 100) {
          if (sec.id === 'capabilities') current = 'about';
          else if (sec.id === 'process') current = 'skills';
          else if (sec.id === 'experience' || sec.id === 'certifications' || sec.id === 'soft-skills') {
            current = 'projects';
          } else current = sec.id;
        }
      }

      setActiveSection(current);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && sections.length > 0
        ? new IntersectionObserver(
            () => {
              computeActive();
            },
            {
              rootMargin: '-18% 0px -45% 0px',
              threshold: [0, 0.15, 0.4],
            }
          )
        : null;

    sections.forEach((sec) => observer?.observe(sec));
    computeActive();

    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, []);

  return (
    <>
      <header className="sticky top-3 sm:top-4 z-40 px-4 sm:px-6 no-print">
        <div className="mx-auto max-w-[1180px] glass !rounded-full !bg-[#07070D]/55 px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Logo text */}
          <a
            href="#top"
            className="text-base sm:text-lg font-extrabold tracking-[-0.02em] text-[#F5F5FA] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
          >
            {profile.name}
          </a>

          {/* Center: Floating pill nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-semibold"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF] ${
                    isActive
                      ? 'text-[#F5F5FA]'
                      : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2DD4BF] via-[#7C5CFF] to-[#F472B6]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: "Hire Me" gradient pill + mobile toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              className="btn-primary-pill hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              Hire Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-[#F5F5FA] hover:border-[#2DD4BF]/60 transition-colors min-h-[40px] min-w-[40px]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile glass drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-[1180px] glass !bg-[#07070D]/88 px-6 py-4 space-y-1 md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 text-sm font-semibold ${
                    isActive ? 'gradient-text' : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="block w-full text-left py-2.5 text-sm font-semibold text-[#A1A1B5] hover:text-[#F5F5FA] cursor-pointer"
            >
              Resume
            </button>

            <div className="flex items-center gap-3 pt-2 pb-1">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="btn-glass-pill h-9 w-9 inline-flex items-center justify-center"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="btn-glass-pill h-9 w-9 inline-flex items-center justify-center"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="btn-glass-pill h-9 w-9 inline-flex items-center justify-center"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary-pill inline-flex w-full items-center justify-center px-5 py-2.5 text-sm"
              >
                Hire Me
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Fixed vertical column of 3 small glass social icons on the left edge */}
      <aside
        aria-label="Social links"
        className="fixed left-3 lg:left-5 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col gap-2.5 no-print"
      >
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="h-10 w-10 rounded-full bg-[#07070D]/60 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#F5F5FA] hover:text-[#2DD4BF] hover:border-[#2DD4BF]/60 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="h-10 w-10 rounded-full bg-[#07070D]/60 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#F5F5FA] hover:text-[#7C5CFF] hover:border-[#7C5CFF]/60 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="h-10 w-10 rounded-full bg-[#07070D]/60 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#F5F5FA] hover:text-[#F472B6] hover:border-[#F472B6]/60 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
        >
          <Instagram className="h-4 w-4" aria-hidden="true" />
        </a>
      </aside>
    </>
  );
}
