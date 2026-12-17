import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import ProjectsGallery from './components/ProjectsGallery';
import ProjectDetail from './components/ProjectDetail';
import Experience from './components/Experience';
import LeadershipCompetitions from './components/LeadershipCompetitions';
import Credentials from './components/Credentials';
import ContactFooter from './components/ContactFooter';
import { allProjects } from './data';

function getSlugFromPath(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSlug, setActiveSlug] = useState(() => getSlugFromPath(window.location.pathname));

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProject = (slug) => {
    if (!slug) return;
    window.history.pushState({}, '', `/projects/${slug}`);
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToHome = () => {
    window.history.pushState({}, '', '/');
    setActiveSlug(null);
    setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const activeProject = activeSlug ? allProjects.find((p) => p.slug === activeSlug) : null;

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-accent/20 selection:text-ink transition-colors duration-200">
      {/* Header */}
      <Header isDark={isDark} setIsDark={setIsDark} />

      {/* Main Content */}
      <main>
        {activeProject ? (
          <ProjectDetail
            project={activeProject}
            onBack={backToHome}
            onSelectProject={openProject}
          />
        ) : (
          <>
            {/* Hero & Prospectus with Editorial Portrait Photo */}
            <Hero />

            {/* 01: Selected Case Studies (with Client Logos, Screenshots & Outcomes) */}
            <SelectedWork />

            {/* Applied Systems Gallery (Clickable cards -> /projects/:slug) */}
            <ProjectsGallery onSelectProject={openProject} />

            {/* 02: Experience (with Company Logos for 99 Group, CADIT, Telkom, etc.) */}
            <Experience />

            {/* 03: Honors & Leadership (with Organization Logos for SRE UB, etc.) */}
            <LeadershipCompetitions />

            {/* 04: Credentials & Certifications */}
            <Credentials />
          </>
        )}
      </main>

      {/* 05: Contact & Colophon */}
      <ContactFooter />
    </div>
  );
}