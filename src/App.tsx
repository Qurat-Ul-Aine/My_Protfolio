import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndCapabilitiesSection } from './components/HelpAndSkillsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SoftSkillsSection } from './components/SoftSkillsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ProjectModal } from './components/ProjectModal';
import { LumoraCaseStudyModal } from './components/LumoraCaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { WaveDivider } from './components/WaveDivider';
import { Preloader } from './components/Preloader';
import { Project } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lumoraOpen, setLumoraOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div id="top" className="relative min-h-screen bg-[#07070D] text-[#F5F5FA] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#F5F5FA] focus:px-5 focus:py-3 focus:text-[#07070D]"
      >
        Skip to main content
      </a>
      <Preloader />

      {/* Fixed animated liquid mesh blobs behind all glass surfaces */}
      <div aria-hidden="true" className="mesh-canvas no-print">
        <div className="mesh-blob mesh-blob-teal" />
        <div className="mesh-blob mesh-blob-violet" />
        <div className="mesh-blob mesh-blob-pink" />
        <div className="mesh-blob mesh-blob-peach" />
      </div>

      <div className="relative z-10">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main id="main-content">
          {/* 1. Home / Hero (Dark Mesh) */}
          <Hero onOpenResume={() => setResumeOpen(true)} />

          <WaveDivider direction="dark-to-light" />

          {/* 2. About & How I Help (Light #F4F1FF) */}
          <AboutAndCapabilitiesSection />

          <WaveDivider direction="light-to-dark" />

          {/* 3. Skills (Dark Mesh) */}
          <SkillsSection />

          <WaveDivider direction="dark-to-light" />

          {/* 4. Process (Light #F4F1FF) */}
          <ProcessSection />

          <WaveDivider direction="light-to-dark" />

          {/* 5. Projects & Experience Timeline (Dark Mesh) */}
          <ProjectsSection
            onSelectProject={setSelectedProject}
            onOpenLumoraCaseStudy={() => setLumoraOpen(true)}
          />
          <ExperienceSection />

          {/* 6. Certifications (Gradient Wave Header -> #F4F1FF) */}
          <CertificationsSection />

          {/* 7. Soft Skills (Light #F4F1FF) */}
          <SoftSkillsSection />

          <WaveDivider direction="light-to-dark" />

          {/* 8. Contact & Footer (Dark Mesh — preserved untouched) */}
          <ContactAndFooter onOpenResume={() => setResumeOpen(true)} />
        </main>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LumoraCaseStudyModal
        isOpen={lumoraOpen}
        onClose={() => setLumoraOpen(false)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
