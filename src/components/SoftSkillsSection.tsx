import { ReactNode } from 'react';
import { Compass, Lightbulb, MessageSquare, Sparkles, Zap } from 'lucide-react';
import { RevealSection } from './RevealSection';

interface SoftSkillItem {
  title: string;
  description: string;
  icon: ReactNode;
  tintClass: string;
}

const SOFT_SKILLS: SoftSkillItem[] = [
  {
    title: 'Problem Solving',
    description:
      'Breaking complex full-stack, data, and AI requirements into clean, modular systems.',
    icon: <Lightbulb className="h-5 w-5 text-[#2DD4BF]" aria-hidden="true" />,
    tintClass: 'bg-[#2DD4BF]/15 border-[#2DD4BF]/35',
  },
  {
    title: 'Communication',
    description:
      'Clear, structured collaboration across async remote teams in Pakistan, Gulf, and global time zones.',
    icon: <MessageSquare className="h-5 w-5 text-[#7C5CFF]" aria-hidden="true" />,
    tintClass: 'bg-[#7C5CFF]/15 border-[#7C5CFF]/35',
  },
  {
    title: 'Ownership',
    description:
      'Taking projects from requirements to deployment, and keeping communication clear at every step.',
    icon: <Compass className="h-5 w-5 text-[#F472B6]" aria-hidden="true" />,
    tintClass: 'bg-[#F472B6]/15 border-[#F472B6]/35',
  },
  {
    title: 'Adaptability',
    description:
      'Moving fluently across React, Next.js, Node.js APIs and SQL and NoSQL databases, and picking up new tools quickly.',
    icon: <Zap className="h-5 w-5 text-[#FFB48A]" aria-hidden="true" />,
    tintClass: 'bg-[#FFB48A]/22 border-[#FFB48A]/45',
  },
];

export function SoftSkillsSection() {
  return (
    <section
      id="soft-skills"
      aria-labelledby="soft-skills-heading"
      className="section-light relative overflow-x-clip"
    >
      <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 py-14 lg:py-20">
        <div className="mx-auto max-w-2xl text-center space-y-4 pb-10">
          <div className="inline-flex items-center gap-2 glass !rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#7C5CFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>How I Work</span>
          </div>

          <h2
            id="soft-skills-heading"
            className="font-display-anton text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#07070D]"
          >
            PROFESSIONAL SOFT SKILLS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SOFT_SKILLS.map((skill) => (
            <article
              key={skill.title}
              className="glass glass-interactive p-6 flex flex-col items-center text-center space-y-4"
            >
              <div
                className={`h-12 w-12 rounded-2xl border flex items-center justify-center shadow-sm ${skill.tintClass}`}
              >
                {skill.icon}
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-tight text-[#07070D]">
                  {skill.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#07070D]/72">
                  {skill.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
