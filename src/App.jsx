import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { FEATURED_PROJECTS, NAV_ITEMS } from './data/portfolioData.js';
import Navbar from './components/layout/Navbar.jsx';
import ScrollRail from './components/layout/ScrollRail.jsx';
import Footer from './components/layout/Footer.jsx';
import CustomCursor from './components/ui/CustomCursor.jsx';
import Preloader from './components/ui/Preloader.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import ProjectModal from './components/sections/ProjectModal.jsx';
import Experience from './components/sections/Experience.jsx';
import Contact from './components/sections/Contact.jsx';

const PortfolioScene = lazy(() => import('./components/canvas/PortfolioScene.jsx'));

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(pct);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.15, 0.35, 0.55], rootMargin: '-10% 0px -30% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleSelectProjectById = useCallback((projectId) => {
    const match = FEATURED_PROJECTS.find((p) => p.id === projectId);
    if (match) setSelectedProject(match);
  }, []);

  const handleToggleOrbit = useCallback(() => {
    setOrbitEnabled((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-[#f5f3ff]">
        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-cyan-electric focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />

        {/* Interactive 3D Background Scene */}
        <Suspense fallback={<div className="aurora-fallback fixed inset-0 z-0" />}>
          <PortfolioScene
            scrollProgress={scrollProgress}
            activeSection={activeSection}
            orbitEnabled={orbitEnabled}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        <Navbar
          activeSection={activeSection}
          orbitEnabled={orbitEnabled}
          onToggleOrbit={handleToggleOrbit}
        />

        <ScrollRail scrollProgress={scrollProgress} activeSection={activeSection} />

        <main
          id="main-content"
          className={`relative z-10 ${orbitEnabled ? 'pointer-events-none opacity-40 transition-opacity duration-300' : 'transition-opacity duration-300'}`}
        >
          <Hero orbitEnabled={orbitEnabled} onToggleOrbit={handleToggleOrbit} />
          <About />
          <Skills onSelectProjectById={handleSelectProjectById} />
          <Projects onSelectProject={setSelectedProject} />
          <Experience />
          <Contact />
        </main>

        <Footer />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </MotionConfig>
  );
}
