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
  subline: 'I build AI-powered web products that load fast and get found on search.',
  monoLine1: 'TypeScript · React · Next.js · Node.js · RAG & Agents · Technical SEO',
  monoLine2: 'International remote · Pakistan & Gulf time zones',
  statusLine: 'Open to full-time roles and select freelance projects.',
  location: 'Islamabad, Pakistan',
  availabilityContext: 'International remote · Pakistan & Gulf time zones',
  aboutFacts: [
    'Islamabad, Pakistan',
    'Remote worldwide',
    'English and Urdu',
  ],
  about: [
    "I'm a Full Stack Developer. I build complete web products, from the database and APIs to a fast, polished interface, using React, Next.js, Node.js and PostgreSQL or MongoDB. I take projects from idea to deployment and deliver them for clients as a freelancer. Alongside full stack development, I also work with generative and agentic AI and with technical SEO, and add them where a product benefits from them.",
    'Open to full-time roles and select freelance projects.',
  ],
  email: 'qulain757@gmail.com',
  githubUrl: 'https://github.com/Qurat-Ul-Aine',
  linkedinUrl: 'https://www.linkedin.com/in/qurat-ul-ain-52667235b',
  phone: '03430081774',
  resumeUrl: '/resume.pdf',
  image: '/avatar/base.webp',
  imageAlt: 'Illustrated portrait of Qurat Ul Ain, Full Stack Developer, working on a laptop',
  introVideo: '', // TODO: fill from Qurat (set URL e.g. '/assets/intro.mp3' or video path to enable Meet me & transcript)
  introTranscript: [
    "Hi, I'm Qurat Ul Ain, a full stack developer.",
    'I build AI-powered web products that are fast, and easy to find on search engines and AI assistants.',
    'I started in frontend, grew through SEO and backend, and now I bring AI into everything I build.',
    "I'm open to full-time roles and select freelance projects.",
    'Take a look at my work below, or hit Work with me.',
  ],
  bookingUrl: '', // TODO: fill from Qurat (optional Cal.com or Calendly link)
  formEndpoint: '', // TODO: fill from Qurat (optional Formspree endpoint e.g. 'https://formspree.io/f/...')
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
    problem: '', // TODO: fill from Qurat
    role: '', // TODO: fill from Qurat
    stack: [], // TODO: fill from Qurat
    aiLayer: '', // TODO: fill from Qurat
    result: '', // TODO: fill from Qurat
    liveUrl: '', // TODO: fill from Qurat
    githubUrl: '', // TODO: fill from Qurat
    screenshot: '', // TODO: fill from Qurat
    screenshotAlt: '', // TODO: fill from Qurat
    caseStudy: {
      problem: '', // TODO: fill from Qurat
      approachAndDecisions: [], // TODO: fill from Qurat
      architectureImage: '', // TODO: fill from Qurat
      architectureImageAlt: '', // TODO: fill from Qurat
      architectureNotes: '', // TODO: fill from Qurat
      metrics: [], // TODO: fill from Qurat
      result: '', // TODO: fill from Qurat
      lessons: [], // TODO: fill from Qurat
    },
  },
  {
    id: 'competition-ai-assistant',
    title: 'Autonomous Research & Workflow Agent',
    type: 'competition',
    competitionResult: '', // TODO: fill from Qurat (e.g. '2nd place')
    inProgress: false,
    tags: ['AI', 'Full Stack'],
    problem: '', // TODO: fill from Qurat
    role: '', // TODO: fill from Qurat
    stack: [], // TODO: fill from Qurat
    aiLayer: '', // TODO: fill from Qurat
    result: '', // TODO: fill from Qurat
    liveUrl: '', // TODO: fill from Qurat
    githubUrl: '', // TODO: fill from Qurat
    screenshot: '', // TODO: fill from Qurat
    screenshotAlt: '', // TODO: fill from Qurat
    caseStudy: {
      problem: '', // TODO: fill from Qurat
      approachAndDecisions: [], // TODO: fill from Qurat
      architectureImage: '', // TODO: fill from Qurat
      architectureImageAlt: '', // TODO: fill from Qurat
      architectureNotes: '', // TODO: fill from Qurat
      metrics: [], // TODO: fill from Qurat
      result: '', // TODO: fill from Qurat
      lessons: [], // TODO: fill from Qurat
    },
  },
  {
    id: 'competition-fullstack-platform',
    title: 'Real-Time Civic Triage Web Application',
    type: 'competition',
    competitionResult: '', // TODO: fill from Qurat
    inProgress: false,
    tags: ['Full Stack'],
    problem: '', // TODO: fill from Qurat
    role: '', // TODO: fill from Qurat
    stack: [], // TODO: fill from Qurat
    aiLayer: '', // TODO: fill from Qurat
    result: '', // TODO: fill from Qurat
    liveUrl: '', // TODO: fill from Qurat
    githubUrl: '', // TODO: fill from Qurat
    screenshot: '', // TODO: fill from Qurat
    screenshotAlt: '', // TODO: fill from Qurat
    caseStudy: {
      problem: '', // TODO: fill from Qurat
      approachAndDecisions: [], // TODO: fill from Qurat
      architectureImage: '', // TODO: fill from Qurat
      architectureImageAlt: '', // TODO: fill from Qurat
      architectureNotes: '', // TODO: fill from Qurat
      metrics: [], // TODO: fill from Qurat
      result: '', // TODO: fill from Qurat
      lessons: [], // TODO: fill from Qurat
    },
  },
  {
    id: 'personal-seo-fullstack-tool',
    title: 'Technical SEO & Crawl Diagnostics Engine',
    type: 'personal',
    inProgress: false,
    tags: ['Full Stack', 'Technical SEO'],
    problem: '', // TODO: fill from Qurat
    role: '', // TODO: fill from Qurat
    stack: [], // TODO: fill from Qurat
    aiLayer: '', // TODO: fill from Qurat
    result: '', // TODO: fill from Qurat
    liveUrl: '', // TODO: fill from Qurat
    githubUrl: '', // TODO: fill from Qurat
    screenshot: '', // TODO: fill from Qurat
    screenshotAlt: '', // TODO: fill from Qurat
    caseStudy: {
      problem: '', // TODO: fill from Qurat
      approachAndDecisions: [], // TODO: fill from Qurat
      architectureImage: '', // TODO: fill from Qurat
      architectureImageAlt: '', // TODO: fill from Qurat
      architectureNotes: '', // TODO: fill from Qurat
      metrics: [], // TODO: fill from Qurat
      result: '', // TODO: fill from Qurat
      lessons: [], // TODO: fill from Qurat
    },
  },
];

export const experienceIntro =
  'Full stack development is my core work. It is supported by earlier SEO experience and generative and agentic AI training.';

/** Ordered newest first. Empty fields are automatically hidden in the UI. */
export const experience: ExperienceItem[] = [
  {
    id: 'freelance-full-stack',
    kind: 'freelance',
    role: 'Full Stack Developer, Freelance',
    dates: 'Apr 2026 – Present',
    bullets: [
      'Design and build complete web applications for clients, from requirements and database design to APIs, frontend and deployment.',
      'Implement secure JWT authentication, role-based access, REST APIs and real-time features with Socket.io.',
      'Handle media uploads, email workflows and production deployment, and maintain applications after release.',
    ],
  },
  {
    id: 'pak-angels-ai-program',
    kind: 'training',
    role: 'Generative & Agentic AI Program, Pak Angels',
    dates: 'Aug 2026 – Oct 2026',
    bullets: [
      'Completed the Generative and Agentic AI program organized by Pak Angels.',
      'Built and deployed generative and agentic AI projects, including Digimunshi.',
      'Worked with RAG, tool calling, structured JSON outputs, prompt design and AI evaluation.',
    ],
  },
  {
    id: 'seo-specialist-work',
    kind: 'seo',
    role: 'SEO Specialist',
    organization: '',
    dates: '5x Digital, COMSATS, Jun 2025 – Feb 2026',
    bullets: [
      'Technical audit: crawlability, indexation hygiene, broken link/redirect checks, and page speed diagnostics.',
      'On-page optimization: title tags, meta descriptions, heading hierarchy, and internal linking structure.',
      'Keyword and content work: search-intent keyword mapping and content structure optimization.',
      'Structured data: Schema.org JSON-LD markup for rich search and AI answer engine understanding.',
      'Reporting: tracking organic impressions, clicks, and technical health trends.',
    ],
    liveSites: [
      // TODO: fill from Qurat (1 to 3 live sites worked on)
      // Example: { url: 'https://example.com', label: 'example.com', roleDescription: 'Technical audit & on-page SEO' }
    ],
    result: '', // TODO: fill from Qurat (only if real numbers exist)
  },
  {
    id: 'frontend-internship',
    kind: 'internship',
    role: 'Frontend Intern',
    organization: '',
    dates: '[Indolike], Aug 2025 – Oct 2025 · Part-time, remote',
    bullets: [
      'Built responsive frontend components and production UI pages using HTML, CSS, JavaScript and React in a collaborative remote team.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Accessible, responsive interfaces engineered for speed and clarity.',
    skills: [
      'HTML',
      'CSS',
      'Tailwind CSS',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
    ],
  },
  {
    id: 'backend-databases',
    title: 'Backend & Databases',
    summary: 'Reliable APIs, relational and document schemas, authentication, and validation.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'MySQL',
      'PostgreSQL',
      'MERN & PERN stacks',
      'Auth & validation',
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    summary: 'Generative and agentic AI workflows built with evaluation and cost control.',
    skills: [
      'Generative AI',
      'Agentic AI (tool-calling workflows)',
      'RAG & vector retrieval',
      'Prompt design',
      'Structured JSON outputs',
      'AI evaluation',
    ],
    tools: [
      // TODO: fill from Qurat (specific AI frameworks and APIs)
    ],
  },
  {
    id: 'seo',
    title: 'SEO',
    summary: 'Search foundations built into architecture from day one.',
    skills: [
      'Technical SEO',
      'On-page SEO',
      'Off-page SEO (basics)',
      'Schema.org JSON-LD',
      'Core Web Vitals (LCP, CLS, INP)',
      'Crawlability & sitemaps',
    ],
  },
  {
    id: 'tools-workflow',
    title: 'Tools & workflow',
    summary: 'Everyday shipping, version control, and AI-assisted development workflow.',
    skills: [
      'Git & GitHub',
      'Deployment',
      'Working with AI coding assistants',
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
