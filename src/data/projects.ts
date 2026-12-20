import { CaseStudyCustomSection } from './portfolio';
import lumoraHeroImg from '../assets/projects/lumora-hero.png';

export interface ProjectMiniItem {
  label: string;
  description: string;
}

export interface ProjectChipGroup {
  label: string;
  items: string[];
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  badges?: string[];
  chipGroups?: ProjectChipGroup[];
  miniItems?: ProjectMiniItem[];
  highlights?: string[];
  stackLabel?: string;
  stack: string[];
  showStackIcons?: boolean;
  features: string[];
  caseStudySections?: CaseStudyCustomSection[];
  caseStudyId?: string;
  liveUrl: string;
  liveLabel?: string;
  showLivePlaceholder?: boolean;
  apkUrl?: string;
  demoVideoUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  showCaseStudy?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Life Ways Rehabilitation Center',
    tagline:
      'One platform to run a rehabilitation center: appointments, telehealth, therapy and reports across 5 role-based portals',
    badges: ['Freelance Client Project', 'Full Stack'],
    description:
      'A complete system for a rehabilitation center: patients and families book appointments and follow their therapy, doctors manage care and sessions, staff and interns have their own workspaces, and admins run the whole center from one dashboard. I designed and built it end to end: database, APIs, UI and deployment.',
    chipGroups: [
      {
        label: 'Portals',
        items: ['Admin', 'Doctor', 'Patient/Family', 'Staff', 'Intern'],
      },
      {
        label: 'Core modules',
        items: [
          'Accounts & Roles',
          'Patients',
          'Doctors & Staff',
          'Appointments & Telehealth',
          'Therapy & Treatment',
          'Prescriptions',
          'Doctor Recommendation',
          'Screening & Assessment',
          'Messaging & Notifications',
          'Reports & Analytics',
          'Interns & Training',
        ],
      },
    ],
    miniItems: [
      {
        label: 'Smart doctor recommendation',
        description:
          'Rule-based clinical decision support. A patient completes an assessment; the system categorizes the condition, flags urgent cases, ranks doctors out of 100 and suggests a recovery pathway.',
      },
      {
        label: 'Online screening & assessment',
        description:
          'Patients pick an assessment type and condition, get a low, medium or high risk result and view it confidentially. High-risk cases are flagged for the care team.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind',
      'shadcn/ui',
      'Node.js',
      'Express',
      'Prisma',
      'MySQL',
      'Socket.io',
      'Cloudinary',
      'Nodemailer',
    ],
    features: [
      'Accounts & Roles: JWT-secured registration, login, password reset, and role-based access',
      'Patients & Doctors/Staff: medical history, profile management, attendance, and tasks',
      'Appointments & Telehealth: availability calendar, booking, and Socket.io live waiting room',
      'Therapy & Prescriptions: therapy plans, exercises, session logs, medication schedules',
      'Smart doctor recommendation & online screening: rule-based decision support and confidential risk results',
      'Messaging, Notifications, Reports & PDF export',
    ],
    caseStudySections: [
      {
        title: 'Overview',
        text: 'A full-stack management system for Life Ways Rehabilitation Center, Islamabad: a public website plus five role-based portals, built as a freelance client project.',
      },
      {
        title: 'My role',
        text: 'Full Stack Developer. I handled requirements, database design (about 58 models), 18 backend API areas, the role-based frontends, the real-time telehealth waiting room and deployment.',
      },
      {
        title: 'Portals',
        items: [
          {
            label: 'Admin',
            text: 'manages patients, doctors, staff, appointments, therapy, prescriptions, screening, interns, notifications, gallery and system settings.',
          },
          {
            label: 'Doctor',
            text: 'dashboard, assigned patients, appointments, therapy sessions, notes, prescriptions, messages and recommended-patient matches.',
          },
          {
            label: 'Patient/Family',
            text: 'appointments, telehealth waiting room, therapy progress, prescriptions, documents, doctor recommendations and messages.',
          },
          {
            label: 'Staff',
            text: 'dashboard, notifications, attendance, tasks and limited patient and appointment access.',
          },
          {
            label: 'Intern',
            text: 'application, attendance, daily training logs, mentor information and evaluations.',
          },
        ],
      },
      {
        title: 'Modules',
        items: [
          {
            label: 'Accounts & Roles',
            text: 'registration, login, forgot and change password, disable user, logout, JWT-secured role-based access.',
          },
          {
            label: 'Patients',
            text: 'add, view and edit patients, medical history, assign a doctor, patient summary reports.',
          },
          {
            label: 'Doctors & Staff',
            text: 'add and edit profiles, track therapy sessions, patient feedback, staff attendance and tasks.',
          },
          {
            label: 'Appointments & Telehealth',
            text: 'book, reschedule and cancel, doctor availability calendar, consultation history, confirmation notifications, live waiting room.',
          },
          {
            label: 'Therapy & Treatment',
            text: 'therapy plans, assign to patients, upload exercises, record sessions, therapy reports.',
          },
          {
            label: 'Prescriptions',
            text: 'medication, dosage, schedule and dose logs.',
          },
          {
            label: 'Messaging & Notifications',
            text: 'internal messaging, in-app notifications, appointment and password-reset emails.',
          },
          {
            label: 'Reports & Analytics',
            text: 'patient and therapy reports with PDF export, admin analytics.',
          },
          {
            label: 'Interns & Training',
            text: 'add, search and update interns, assign mentor, attendance, training logs, evaluations.',
          },
          {
            label: 'Public website',
            text: 'services, doctor directory, gallery, testimonials and public appointment booking.',
          },
        ],
      },
      {
        title: 'Unique features',
        items: [
          {
            label: 'Smart doctor recommendation',
            text: 'the patient enters condition, symptoms, history, medications, allergies, location, consultation preference and doctor preferences. The system classifies the condition (psychiatric, addiction recovery, neurodiversity, physiotherapy or general rehabilitation), grades severity, flags urgent cases, ranks doctors out of 100 using specialization, qualification, services, rating, experience, success rate and workload, and builds a recovery pathway. Patients, doctors and admins each get a matching dashboard (admin sees usage, match scores and conversion to appointments). Note: this is rule-based decision support for specialist matching, not a medical diagnosis.',
          },
          {
            label: 'Online screening & assessment',
            text: 'assessment types by condition, risk calculation, confidential results and high-risk patient management.',
          },
        ],
      },
      {
        title: 'Tech stack',
        text: 'React, TypeScript, Vite, Tailwind, shadcn/ui, Node.js, Express, Prisma, MySQL, Socket.io, Cloudinary, Nodemailer, PDF generation.',
      },
      {
        title: 'Status',
        badgeText: 'Live',
        liveUrl: 'https://app.lifewaysrehab.com/',
        liveLabel: 'Live Site',
      },
    ],
    liveUrl: 'https://app.lifewaysrehab.com/',
    liveLabel: 'Live Site',
    featured: true,
    showCaseStudy: true,
  },
  {
    title: 'LUMORA',
    tagline:
      'Editorial full-stack e-commerce platform for curated lifestyle, apparel, and botanical essentials',
    badges: ['Personal Project', 'Full Stack'],
    description:
      'A modern full-stack e-commerce platform combining an editorial storefront with secure authentication, product management, and end-to-end order processing. Designed to make discovery, cart management, and checkout feel calm, transparent, and effortless.',
    chipGroups: [
      {
        label: 'Core features',
        items: [
          'Product Catalog',
          'Collections & New Arrivals',
          'Search & Discovery',
          'Currency Selector',
          'Shopping Cart',
          'Secure Authentication',
          'Product Management',
          'Order Processing',
        ],
      },
    ],
    miniItems: [
      {
        label: 'Editorial merchandising & trust layer',
        description:
          'Pairs high-clarity serif/sans storytelling and category navigation (Shop, Collections, New Arrivals, Deals) with upfront shipping thresholds ($50.00+), 30-day returns, and protected-checkout assurance to address checkout friction.',
      },
      {
        label: 'End-to-end commerce pipeline',
        description:
          'Connects a typed React + TypeScript storefront directly to a RESTful Node.js and Express backend backed by MongoDB for catalog CRUD, authenticated sessions, cart continuity, and order lifecycle processing.',
      },
    ],
    stackLabel: 'Technology stack',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    showStackIcons: true,
    features: [
      'Editorial storefront with Shop, Collections, New Arrivals, Deals & About navigation',
      'Currency selector (USD $), search trigger, account access, and live shopping bag badge',
      'Secure user authentication & protected account/admin flows',
      'Full-stack product catalog & inventory management',
      'Cart, checkout assurance & end-to-end order processing backed by MongoDB',
      'Upfront trust strip: Free shipping $50.00+, 30-day easy returns & protected checkout',
    ],
    caseStudyId: 'lumora',
    liveUrl: '', // Live deployment URL pending
    liveLabel: 'Live Site',
    showLivePlaceholder: true,
    image: lumoraHeroImg,
    imageAlt: 'LUMORA full-stack e-commerce storefront hero featuring editorial typography, collection navigation, and trust strip',
    featured: true,
    showCaseStudy: true,
  },
  {
    title: 'digiMunshi',
    tagline: "Voice-based Urdu ledger assistant for Pakistan's shopkeepers",
    badges: ['Team Project', '5th Place · Pak Angels Cohort 11 Hackathon'],
    description:
      'Many shopkeepers in Pakistan still keep paper ledgers because typing-based khata apps are hard to use. digiMunshi is a voice-first Urdu ledger assistant: speak to record credit and payments, ask a balance, and hear the answer back. Our team researched the problem together and built it in the 48-hour Pak Angels Generative & Agentic AI Training (Cohort 11) hackathon, where digiMunshi was selected. My role: Research and QA testing.',
    miniItems: [
      {
        label: 'Guardrails',
        description:
          'Asks for confirmation before risky actions: balance check for existing customers, name disambiguation, unusual-amount warning, soft delete.',
      },
      {
        label: 'Regional Language',
        description: 'Understands and speaks Urdu, in and out.',
      },
      {
        label: 'Hands-free UX',
        description: 'Voice-only, no typing: speak, and hear the result.',
      },
    ],
    stackLabel: 'Built with',
    stack: [
      'Voice AI Agent',
      'Speech-to-Text',
      'Text-to-Speech',
      'JWT Auth',
    ],
    features: [
      'Voice entry in Urdu',
      'Spoken balance and debtor summaries',
      'Confirmation & safety guardrails for risky actions',
      'Real-time ledger sync & per-shop JWT isolation',
      'Urdu ledger screen fallback',
    ],
    liveUrl: 'https://digimunshi-landing-page.vercel.app/',
    liveLabel: 'Landing Page',
    githubUrl: '', // Add public repo URL here if public
    featured: true,
    showCaseStudy: false,
  },
];
