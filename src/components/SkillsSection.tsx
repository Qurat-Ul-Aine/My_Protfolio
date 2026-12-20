import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RevealSection } from './RevealSection';

interface SkillBarItem {
  name: string;
  level: number;
}

interface SkillCategoryCard {
  id: string;
  title: string;
  items: SkillBarItem[];
}

const SKILL_CATEGORIES: SkillCategoryCard[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 & Tailwind CSS', level: 90 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'React.js', level: 82 },
      { name: 'Next.js', level: 70 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', level: 75 },
      { name: 'JWT Auth & Validation', level: 88 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 79 },
      { name: 'MySQL', level: 75 },
      { name: 'Prisma ORM', level: 80 },
      { name: 'MERN & PERN Stacks', level: 90 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Vite & Build Tooling', level: 90 },
      { name: 'Cloudinary & Media', level: 84 },
      { name: 'Production Deployment', level: 86 },
      { name: 'AI Coding Workflows', level: 92 },
    ],
  },
  {
    id: 'ai-automation',
    title: 'Additional: AI & Automation',
    items: [
      { name: 'Generative AI', level: 60 },
      { name: 'Agentic AI (Tool Calling)', level: 50 },
      { name: 'RAG & Vector Retrieval', level: 40 },
      { name: 'Prompt Design & JSON', level: 92 },
      { name: 'AI Evaluation & Cost Control', level: 65 },
    ],
  },
  {
    id: 'seo',
    title: 'Additional: SEO',
    items: [
      { name: 'Technical SEO & Crawlability', level: 80 },
      { name: 'On-Page Optimization', level: 85 },
      { name: 'Schema.org JSON-LD', level: 70 },
      { name: 'Core Web Vitals (LCP/CLS/INP)', level: 85 },
      { name: 'Sitemaps & Indexation', level: 65 },
    ],
  },
];

export function SkillsSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setBarsVisible(true);
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative">
      <RevealSection className="mx-auto max-w-[1180px] px-5 sm:pl-16 lg:pl-16 xl:px-6 pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="mx-auto max-w-2xl text-center space-y-4 pb-10">
          <div className="inline-flex items-center gap-2 glass !rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Technical Stack</span>
          </div>

          <h2
            id="skills-heading"
            className="font-display-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#F5F5FA]"
          >
            MY SKILLSET
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#A1A1B5]">
            Full stack development is my core work. I also bring additional expertise in AI and SEO.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="glass glass-interactive p-6 sm:p-7 flex flex-col space-y-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-3.5">
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-[#F5F5FA]">
                  {category.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2DD4BF] via-[#7C5CFF] to-[#F472B6]"
                />
              </div>

              <ul className="space-y-4">
                {category.items.map((skill) => (
                  <li key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                      <span className="font-semibold text-[#F5F5FA]/90">
                        {skill.name}
                      </span>
                      <span className="font-bold tabular-nums text-[#2DD4BF]">
                        {skill.level}%
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden"
                    >
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out"
                        style={{
                          width: barsVisible ? `${skill.level}%` : '0%',
                          background:
                            'linear-gradient(90deg, #2DD4BF 0%, #7C5CFF 52%, #F472B6 100%)',
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}
