import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { useResumeAvailable } from '../hooks/useResumeAvailable';
import { RevealSection } from './RevealSection';

interface ContactAndFooterProps {
  onOpenResume?: () => void;
}

export function ContactAndFooter({ onOpenResume }: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<'full-time' | 'freelance'>('full-time');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'api' | 'mailto' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [footerCopied, setFooterCopied] = useState(false);
  const hasResume = useResumeAvailable(profile.resumeUrl);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyFooterEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setFooterCopied(true);
      setTimeout(() => setFooterCopied(false), 2000);
    } catch {
      setFooterCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = `${
      inquiryType === 'full-time' ? 'Full-time role' : 'Freelance project'
    } inquiry from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nType: ${
      inquiryType === 'full-time' ? 'Full-time role' : 'Freelance project'
    }\n\n${message.trim()}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (honeypot.trim()) {
      setSubmittedMode('api');
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const endpoint = profile.formEndpoint?.trim();

    if (endpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            inquiryType: inquiryType === 'full-time' ? 'Full-time role' : 'Freelance project',
            message: message.trim(),
            _gotcha: honeypot,
            _subject: `Portfolio inquiry from ${name.trim()}`,
          }),
        });

        if (!res.ok) {
          throw new Error('Submission request failed');
        }

        setSubmittedMode('api');
      } catch {
        setError(
          `Unable to send through the form service right now. You can send directly to ${profile.email} below.`
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setSubmittedMode('mailto');
    if (typeof window !== 'undefined' && profile.email) {
      window.location.href = buildMailtoHref();
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setHoneypot('');
    setSubmittedMode(null);
    setError(null);
  };

  return (
    <>
      <section id="contact" aria-labelledby="contact-heading">
        <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 py-16 lg:py-20">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">Get in touch</p>
            <h2
              id="contact-heading"
              className="font-display-anton text-3xl sm:text-5xl uppercase tracking-tight gradient-text"
            >
              Work with me
            </h2>
            <p className="text-base leading-[1.65] text-[#A1A1B5]">
              {profile.statusLine} Reach out for engineering roles (remote worldwide, Pakistan, or Gulf) or a scoped freelance build.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left column: Direct Channels Liquid Glass Stack */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {profile.email && (
                <div className="glass glass-interactive flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#2DD4BF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#A1A1B5]">Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="truncate block text-sm font-bold text-[#F5F5FA] hover:text-[#2DD4BF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="btn-glass-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              )}

              {profile.bookingUrl?.trim() && (
                <div className="glass glass-interactive flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#7C5CFF]">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#A1A1B5]">Intro call</p>
                      <a
                        href={profile.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-bold text-[#F5F5FA] hover:text-[#7C5CFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                      >
                        Schedule a call
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="glass p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFB48A]">
                    Links &amp; profiles
                  </p>
                  <p className="text-sm leading-relaxed text-[#A1A1B5]">
                    {profile.location} · {profile.availabilityContext}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                      GitHub
                    </a>
                  )}

                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[#7C5CFF]" aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}

                  {hasResume ? (
                    <a
                      href={profile.resumeUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />
                      Resume
                    </a>
                  ) : (
                    onOpenResume && (
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="btn-glass-pill inline-flex items-center gap-2 px-4 py-2 text-xs cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#F472B6]" aria-hidden="true" />
                        Resume
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right column: Working Contact Form Liquid Glass Card */}
            <div className="lg:col-span-7">
              <div className="glass h-full p-6 sm:p-8">
                {submittedMode ? (
                  <div className="space-y-4 py-2" role="status" aria-live="polite">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#2DD4BF]/15 text-[#2DD4BF]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#F5F5FA]">
                      {submittedMode === 'api' ? 'Message sent' : 'Email draft ready'}
                    </h3>
                    <p className="text-base leading-[1.6] text-[#A1A1B5]">
                      {submittedMode === 'api' ? (
                        <>
                          Thank you, {name}. Your{' '}
                          <span className="font-semibold text-[#F5F5FA]">
                            {inquiryType === 'full-time' ? 'full-time role' : 'freelance project'}
                          </span>{' '}
                          message was delivered to {profile.email}.
                        </>
                      ) : (
                        <>
                          Thank you, {name}. If your email app did not open automatically, click below to send your pre-filled note to{' '}
                          <span className="font-semibold text-[#F5F5FA]">{profile.email}</span>.
                        </>
                      )}
                    </p>
                    <div className="border-t border-white/15 pt-4 text-sm text-[#A1A1B5] space-y-1.5">
                      <p>
                        <span className="font-semibold text-[#F5F5FA]">From:</span> {name} ({email})
                      </p>
                      <p>
                        <span className="font-semibold text-[#F5F5FA]">Message:</span> {message}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {profile.email && (
                        <a
                          href={buildMailtoHref()}
                          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Open in email client
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn-glass-pill px-5 py-2.5 text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-company-website">Website</label>
                      <input
                        id="contact-company-website"
                        name="_gotcha"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#A1A1B5] mb-2.5">
                        What are you hiring for?
                      </span>
                      <div className="inline-flex rounded-full border border-white/18 bg-white/5 p-1">
                        <button
                          type="button"
                          onClick={() => setInquiryType('full-time')}
                          aria-pressed={inquiryType === 'full-time'}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-180 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                            inquiryType === 'full-time'
                              ? 'btn-primary-pill'
                              : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
                          }`}
                        >
                          Full-time role
                        </button>
                        <button
                          type="button"
                          onClick={() => setInquiryType('freelance')}
                          aria-pressed={inquiryType === 'freelance'}
                          className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-180 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF] ${
                            inquiryType === 'freelance'
                              ? 'btn-primary-pill'
                              : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
                          }`}
                        >
                          Freelance project
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#A1A1B5]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-2xl border border-white/18 bg-white/6 px-4 py-2.5 text-base text-[#F5F5FA] placeholder:text-[#A1A1B5]/60 transition-colors focus:border-[#2DD4BF] focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#A1A1B5]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-2xl border border-white/18 bg-white/6 px-4 py-2.5 text-base text-[#F5F5FA] placeholder:text-[#A1A1B5]/60 transition-colors focus:border-[#2DD4BF] focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#A1A1B5]"
                      >
                        {inquiryType === 'full-time'
                          ? 'Role, team, and location / time zone'
                          : 'Project scope, goals, and timeline'}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          inquiryType === 'full-time'
                            ? 'Share the role details or link to the job description...'
                            : 'Share what you are building and what outcome you need...'
                        }
                        className="mt-1.5 w-full rounded-2xl border border-white/18 bg-white/6 px-4 py-2.5 text-base text-[#F5F5FA] placeholder:text-[#A1A1B5]/60 transition-colors focus:border-[#2DD4BF] focus:outline-none"
                        required
                      />
                    </div>

                    {error && (
                      <div role="alert" className="space-y-2">
                        <p className="text-sm font-medium text-[#FFB48A]">{error}</p>
                        {profile.email && (
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2DD4BF] hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            Send pre-filled email to {profile.email}
                          </a>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary-pill inline-flex items-center gap-2 px-6 py-3 text-sm cursor-pointer whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Send message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      <footer className="relative overflow-hidden bg-[#07070D] pt-16 no-print">
        <style>{`
          .editorial-link {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding-bottom: 2px;
          }
          .editorial-link::after {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 1px;
            background-color: #F5F5FA;
            transform: scaleX(0);
            transform-origin: left center;
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
          }
          .editorial-link:hover::after,
          .editorial-link:focus-visible::after {
            transform: scaleX(1);
          }
          .editorial-arrow {
            display: inline-block;
            transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
          }
          .editorial-link:hover .editorial-arrow {
            transform: translate(2px, -2px);
          }
          .footer-outline-wordmark {
            font-size: 10vw;
            line-height: 0.82;
            letter-spacing: -0.02em;
            color: transparent;
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.10);
          }
        `}</style>

        {/* Faint violet -> teal radial glow at the bottom (max 10% opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64"
          style={{
            background:
              'radial-gradient(65% 88% at 50% 100%, rgba(124, 92, 255, 0.10) 0%, rgba(45, 212, 191, 0.08) 46%, transparent 78%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 pb-6">
          {/* Centered minimal top block */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-sans text-[22px] sm:text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#F5F5FA]">
              Let&apos;s build something{' '}
              <span className="gradient-text">great</span>.
            </h2>

            {profile.email && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyFooterEmail}
                  className="text-xs font-medium text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2DD4BF]"
                >
                  {footerCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-[14px]">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
                >
                  GitHub
                  <span aria-hidden="true" className="editorial-arrow">
                    ↗
                  </span>
                </a>
              )}

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFF]"
                >
                  LinkedIn
                  <span aria-hidden="true" className="editorial-arrow">
                    ↗
                  </span>
                </a>
              )}

              {onOpenResume ? (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                >
                  Resume
                  <span aria-hidden="true" className="editorial-arrow">
                    ↗
                  </span>
                </button>
              ) : (
                hasResume && (
                  <a
                    href={profile.resumeUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6]"
                  >
                    Resume
                    <span aria-hidden="true" className="editorial-arrow">
                      ↗
                    </span>
                  </a>
                )
              )}
            </div>
          </div>

          {/* 1px divider + Bottom row */}
          <div className="mt-8 border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1B5]">
            <p>© 2026 {profile.name}</p>

            <a
              href="#top"
              className="editorial-link text-[#A1A1B5] hover:text-[#F5F5FA] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >
              Back to top ↑
            </a>
          </div>
        </div>

        {/* Faint outline Anton name at the very bottom, partly cropped by bottom edge */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden select-none pointer-events-none text-center -mb-[0.16em]"
        >
          <p className="font-display-anton footer-outline-wordmark lowercase whitespace-nowrap">
            qurat ul ain
          </p>
        </div>
      </footer>
    </>
  );
}
