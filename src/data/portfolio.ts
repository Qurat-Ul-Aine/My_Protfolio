export type ProjectType = 'client' | 'competition' | 'personal';
export type ProjectTag = 'AI' | 'Full Stack' | 'Technical SEO';

export interface ProjectMetric {
  label: string;
  before?: string;
  after: string;
  note?: string;
}

export interface CaseStudyCustomItem {
  label?: string;
  text: string;
}

export interface CaseStudyCustomSection {
  title: string;
  text?: string;
  items?: CaseStudyCustomItem[];
  chips?: string[];
  badgeText?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ProjectCaseStudy {
  problem?: string;
  approachAndDecisions?: string[];
  architectureImage?: string;
  architectureImageAlt?: string;
  architectureNotes?: string;
  metrics?: ProjectMetric[];
  result?: string;
  lessons?: string[];
  customSections?: CaseStudyCustomSection[];
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  showClientName?: boolean;
  clientName?: string;
  competitionResult?: string;
  inProgress?: boolean;
  tags: ProjectTag[];
  problem?: string;
  role?: string;
  stack?: string[];
  aiLayer?: string;
  result?: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  screenshot?: string;
  screenshotAlt?: string;
  caseStudy?: ProjectCaseStudy;
}

export type ExperienceKind = 'freelance' | 'training' | 'internship' | 'seo' | 'learning';

export interface LiveSiteWorkedOn {
  url: string;
  label?: string;
  roleDescription?: string;
}

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  role: string;
  organization?: string;
  dates?: string;
  location?: string;
  bullets?: string[];
  liveSites?: LiveSiteWorkedOn[];
  result?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  tools?: string[];
}

export interface BuildCapability {
  index: string;
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  subline: string;
  monoLine1: string;
  monoLine2: string;
  statusLine: string;
  location: string;
  availabilityContext: string;
  aboutFacts: string[];
  about: string[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** Stored privately in data only — never render on the public page. */
  phone: string;
  resumeUrl: string;
  image: string;
  imageAlt: string;
  introVideo: string;
  introTranscript: string[];
  bookingUrl: string;
  /** Optional Formspree endpoint (e.g. 'https://formspree.io/f/your-form-id'). Falls back to prefilled mailto when empty. */
  formEndpoint: string;
}

export const profile: ProfileData = {
  name: 'Qurat Ul Ain',
  role: 'Full Stack Developer',
  headline: 'Full Stack Developer',
  subline: 'React · Next.js · Node.js | Generative & Agentic AI — I ship production-ready web apps end to end.',
  monoLine1: 'React · Next.js · Node.js · PostgreSQL · MongoDB · Generative & Agentic AI · SEO',
  monoLine2: 'Islamabad, Pakistan · Remote worldwide · 0343 0081774',
  statusLine: 'Open to full-time roles and select freelance projects.',
  location: 'Islamabad, Pakistan',
  availabilityContext: 'Remote worldwide · Pakistan & Gulf time zones',
  aboutFacts: [
    'Islamabad, Pakistan',
    'Remote worldwide',
    '0343 0081774',
    'English and Urdu',
  ],
  about: [
    "I'm a Full Stack Developer who ships production-ready web applications end to end, from React and Next.js interfaces to Node.js APIs and PostgreSQL/MongoDB databases. I'm trained in Generative and Agentic AI, with hands-on experience building AI agents and LLM-powered products, including digiMunshi, a voice-only Urdu AI khata with built-in guardrails that lets Pakistani shopkeepers manage credit hands-free, and a live healthcare platform for a rehabilitation center.",
    'I bring a Computer Science degree (CGPA 3.64/4.00) and practical SEO expertise to build fast, responsive, search-friendly products that solve real problems. Open to full-time roles and select freelance projects.',
  ],
  email: 'qulain757@gmail.com',
  githubUrl: 'https://github.com/Qurat-Ul-Aine',
  linkedinUrl: 'https://www.linkedin.com/in/qurat-ul-ain',
  phone: '03430081774',
  resumeUrl: '/resume.pdf',
  image: '/avatar/base.webp',
  imageAlt: 'Illustrated portrait of Qurat Ul Ain, Full Stack Developer, working on a laptop',
  introVideo: '',
  introTranscript: [
    "Hi, I'm Qurat Ul Ain, a full stack developer.",
    'I build AI-powered web products that are fast, and easy to find on search engines and AI assistants.',
    'I started in frontend, grew through SEO and backend, and now I bring AI into everything I build.',
    "I'm open to full-time roles and select freelance projects.",
    'Take a look at my work below, or hit Work with me.',
  ],
  bookingUrl: '',
  formEndpoint:
    (import.meta.env?.VITE_FORM_ENDPOINT as string | undefined)?.trim() || '',
};

export interface HeroSnapshotCard {
  index: string;
  label: string;
  title: string;
  detail: string;
  isSuccess?: boolean;
}

export const heroSnapshotCards: HeroSnapshotCard[] = [
  {
    index: '01.',
    label: 'Core focus',
    title: 'Full Stack Development',
    detail: 'React, Next.js, Node.js, PostgreSQL, MongoDB',
  },
  {
    index: '02.',
    label: 'Delivery',
    title: 'Freelance Client Projects',
    detail: 'Requirements to deployment, end to end',
  },
  {
    index: '03.',
    label: 'Additional expertise',
    title: 'Generative & Agentic AI · SEO',
    detail: 'Added where a product benefits from them',
  },
  {
    index: '04.',
    label: 'Availability',
    title: 'Open to Opportunities',
    detail: 'Full-time roles & select freelance · Remote worldwide, Pakistan & Gulf overlap',
    isSuccess: true,
  },
];

export const projects: Project[] = [
  {
    id: 'client-ai-knowledge-system',
    title: 'AI Knowledge Retrieval & Search Platform',
    type: 'client',
    showClientName: false,
    inProgress: false,
    tags: ['AI', 'Full Stack'],
    problem: '',
    role: '',
    stack: [],
    aiLayer: '',
    result: '',
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
    screenshotAlt: '',
    caseStudy: {
      problem: '',
      approachAndDecisions: [],
      architectureImage: '',
      architectureImageAlt: '',
      architectureNotes: '',
      metrics: [],
      result: '',
      lessons: [],
    },
  },
  {
    id: 'competition-ai-assistant',
    title: 'Autonomous Research & Workflow Agent',
    type: 'competition',
    competitionResult: '',
    inProgress: false,
    tags: ['AI', 'Full Stack'],
    problem: '',
    role: '',
    stack: [],
    aiLayer: '',
    result: '',
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
    screenshotAlt: '',
    caseStudy: {
      problem: '',
      approachAndDecisions: [],
      architectureImage: '',
      architectureImageAlt: '',
      architectureNotes: '',
      metrics: [],
      result: '',
      lessons: [],
    },
  },
  {
    id: 'competition-fullstack-platform',
    title: 'Real-Time Civic Triage Web Application',
    type: 'competition',
    competitionResult: '',
    inProgress: false,
    tags: ['Full Stack'],
    problem: '',
    role: '',
    stack: [],
    aiLayer: '',
    result: '',
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
    screenshotAlt: '',
    caseStudy: {
      problem: '',
      approachAndDecisions: [],
      architectureImage: '',
      architectureImageAlt: '',
      architectureNotes: '',
      metrics: [],
      result: '',
      lessons: [],
    },
  },
  {
    id: 'personal-seo-fullstack-tool',
    title: 'Technical SEO & Crawl Diagnostics Engine',
    type: 'personal',
    inProgress: false,
    tags: ['Full Stack', 'Technical SEO'],
    problem: '',
    role: '',
    stack: [],
    aiLayer: '',
    result: '',
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
    screenshotAlt: '',
    caseStudy: {
      problem: '',
      approachAndDecisions: [],
      architectureImage: '',
      architectureImageAlt: '',
      architectureNotes: '',
      metrics: [],
      result: '',
      lessons: [],
    },
  },
];

export const experienceIntro =
  'Full stack development is my core work — shipping production-ready apps end to end — backed by Generative & Agentic AI training and hands-on SEO experience.';

/** Ordered newest first. Empty fields are automatically hidden in the UI. */
export const experience: ExperienceItem[] = [
  {
    id: 'freelance-full-stack',
    kind: 'freelance',
    role: 'Freelance Full Stack Developer',
    dates: 'Dec 2025 – Present',
    location: 'Remote',
    bullets: [
      'Design, build, and deploy full-stack web applications for clients using React.js, Next.js, Node.js, Express, and PostgreSQL/MongoDB, from requirements to live launch.',
      'Built client websites and web apps — e-commerce stores, landing pages, and role-based dashboards — with authentication, admin panels, and mobile-first interfaces.',
      'Integrated third-party APIs and Generative AI / LLM APIs into client applications.',
      'Applied on-page SEO best practices (semantic HTML, metadata, performance tuning) to every build so sites are discoverable from day one.',
      'Managed the full project lifecycle independently: scoping, communication, development, deployment, and post-launch fixes.',
    ],
  },
  {
    id: 'web-dev-internship',
    kind: 'internship',
    role: 'Web Development Intern',
    organization: 'indoLike, India',
    dates: 'Aug 2025 – Sep 2025',
    bullets: [
      'Built responsive user interfaces with React.js, HTML, and JavaScript for production features.',
      'Improved front-end components to enhance user experience and page performance.',
    ],
  },
  {
    id: 'seo-internship',
    kind: 'seo',
    role: 'SEO Intern',
    organization: '5xDigital, Islamabad, Pakistan',
    dates: 'Jun 2025 – Dec 2025',
    bullets: [
      'Performed on-page and off-page SEO for live client websites, including keyword research and content optimization.',
      'Monitored site performance with Google Search Console to guide optimization decisions.',
      'Conducted competitor analysis to shape SEO strategy and improve search visibility.',
    ],
  },
  {
    id: 'agentic-ai-program',
    kind: 'training',
    role: 'Generative & Agentic AI — 3-Month Course',
    dates: 'Aug 2026 – Oct 2026',
    bullets: [
      'Trained in Generative and Agentic AI: LLM APIs, prompt engineering, RAG, voice AI, tool use / function calling, multi-step workflows, and AI guardrails.',
      'Built and shipped digiMunshi, a voice-only Urdu AI khata for Pakistani shopkeepers, as a free Android app.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    id: 'languages-frontend',
    title: 'Languages & Frontend',
    summary: 'Modern JavaScript/TypeScript interfaces built for speed, responsiveness, and clarity.',
    skills: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Responsive Design',
    ],
  },
  {
    id: 'backend-databases',
    title: 'Backend & Databases',
    summary: 'Reliable APIs, secure authentication, and relational or document data stores.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Role-Based Access Control',
      'PostgreSQL (Supabase, Neon)',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    id: 'ai',
    title: 'Generative & Agentic AI',
    summary: 'LLM-powered agents and voice AI products built with guardrails and evaluation.',
    skills: [
      'LLM APIs',
      'Prompt Engineering',
      'RAG',
      'Voice AI (Speech-to-Text, Text-to-Speech)',
      'AI Agents',
      'Tool Use / Function Calling',
      'Multi-Step Workflows',
      'AI Guardrails',
    ],
  },
  {
    id: 'seo',
    title: 'SEO',
    summary: 'Search foundations built into every build, from keyword research to technical audits.',
    skills: [
      'On-Page & Off-Page SEO',
      'Keyword Research',
      'Google Search Console',
      'Competitor Analysis',
      'Technical SEO',
      'Schema.org JSON-LD',
    ],
  },
  {
    id: 'tools-workflow',
    title: 'Tools & Workflow',
    summary: 'Everyday shipping, version control, and AI-assisted development workflow.',
    skills: [
      'Git & GitHub',
      'VS Code',
      'Postman',
      'Vercel',
      'Render',
      'Hostinger',
    ],
  },
];

export const buildCapabilities: BuildCapability[] = [
  {
    index: '01.',
    title: 'End-to-end web applications',
    description:
      'Frontend, backend, database and deployment, built as one complete, maintainable product, from idea to launch.',
  },
  {
    index: '02.',
    title: 'Business platforms & dashboards',
    description:
      'Admin panels, user portals, management systems and product MVPs with secure authentication, role-based access and real-time features.',
  },
  {
    index: '03.',
    title: 'Fast, responsive websites & web apps',
    description:
      'Modern React and Next.js interfaces that work on every device, connect to reliable APIs and databases, and are built to perform.',
  },
];
