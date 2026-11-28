/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EducationSection, ExperienceSection } from './components/TimelineSections';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeId, isScrolled, showBackToTop } = useScrollSpy(SECTION_IDS);
  const [quoteSubject, setQuoteSubject] = useState<string>('');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
      {/* Skip-to-content accessibility link */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Preloader />
      <CustomCursor />

      <Navbar
        activeId={activeId}
        isScrolled={isScrolled}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        {/* 1. Home (Hero) */}
        <HeroSection />
        {/* 2. About Me */}
        <AboutSection />
        {/* 3. Skills */}
        <SkillsSection />
        {/* 4. Projects */}
        <ProjectsSection />
        {/* 5. Services */}
        <ServicesSection onSelectService={setQuoteSubject} />
        {/* 6. Education */}
        <EducationSection />
        {/* 7. Work Experience */}
        <ExperienceSection />
        {/* 8. Certifications and Achievements */}
        <CertificationsSection />
        {/* 9. Blog */}
        <BlogSection />
        {/* 10. Testimonials */}
        <TestimonialsSection />
        {/* 11. Contact Me */}
        <ContactSection preselectedSubject={quoteSubject} />
      </main>

      {/* 12. Footer */}
      <Footer />

      <FloatingActions showBackToTop={showBackToTop} />
    </div>
  );
}
