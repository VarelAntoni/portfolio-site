import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import ProjectsGallery from './components/ProjectsGallery';
import Experience from './components/Experience';
import LeadershipCompetitions from './components/LeadershipCompetitions';
import Credentials from './components/Credentials';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-accent/20 selection:text-ink transition-colors duration-200">
      {/* Header */}
      <Header isDark={isDark} setIsDark={setIsDark} />

      {/* Main Content */}
      <main>
        {/* Hero & Prospectus with Editorial Portrait Photo */}
        <Hero />

        {/* 01: Selected Case Studies (with Client Logos, Screenshots & Outcomes) */}
        <SelectedWork />

        {/* Applied Systems Gallery (Full visual screenshots of all 7 projects) */}
        <ProjectsGallery />

        {/* 02: Experience (with Company Logos for 99 Group, CADIT, Telkom, etc.) */}
        <Experience />

        {/* 03: Honors & Leadership (with Organization Logos for SRE UB, etc.) */}
        <LeadershipCompetitions />

        {/* 04: Credentials & Certifications */}
        <Credentials />
      </main>

      {/* 05: Contact & Colophon */}
      <ContactFooter />
    </div>
  );
}