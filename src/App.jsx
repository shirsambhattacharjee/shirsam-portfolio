import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Skills } from './components/Skills.jsx';
import { Projects } from './components/Projects.jsx';
import { Experience } from './components/Experience.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { BackToTop } from './components/BackToTop.jsx';
import { ResumeModal } from './components/ResumeModal.jsx';
import { RecruiterScanModal } from './components/RecruiterScanModal.jsx';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isRecruiterScanOpen, setIsRecruiterScanOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-cyan-500/25 selection:text-cyan-700 dark:selection:text-cyan-300">
        
        {/* Navigation Bar */}
        <Navbar
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenRecruiterScan={() => setIsRecruiterScanOpen(true)}
        />

        {/* Main Sections */}
        <main className="w-full">
          {/* Hero Section */}
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenRecruiterScan={() => setIsRecruiterScanOpen(true)}
          />

          {/* About Me & Education */}
          <About />

          {/* Technical Skills Bento & Search */}
          <Skills />

          {/* Projects Showcase */}
          <Projects />

          {/* Certifications, Simulations & Hackathons */}
          <Experience />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Back to Top Button */}
        <BackToTop />

        {/* Resume Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Recruiter 60-Second Scan Modal */}
        <RecruiterScanModal
          isOpen={isRecruiterScanOpen}
          onClose={() => setIsRecruiterScanOpen(false)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

      </div>
    </ThemeProvider>
  );
}