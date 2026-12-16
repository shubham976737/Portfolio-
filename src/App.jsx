import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from './animations/gsapSetup';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollLock } from './hooks/useScrollLock';
import { NAV_LINKS } from './utils/constants';
import { CustomCursor } from './components/CustomCursor';
import { Toast } from './components/Toast';
import { Preloader } from './sections/Preloader';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { SkillDoors } from './sections/SkillDoors';
import { ExperienceEducation } from './sections/ExperienceEducation';
import { AbilityCardSection } from './sections/AbilityCardSection';
import { Projects } from './sections/Projects';
import { TechnicalSkills } from './sections/TechnicalSkills';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

const ProjectModal = lazy(() => import('./components/ProjectModal'));

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [toastMsg, setToastMsg] = useState('');

  const transitionVeilRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { lenisRef, scrollTo } = useLenis({ enabled: !reducedMotion });

  useScrollLock(!preloaderDone || menuOpen || Boolean(selectedProject), lenisRef);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderFinish = useCallback(() => {
    setHeroReady(true);
    setPreloaderDone(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  // Track active section in Navbar via ScrollTrigger
  useEffect(() => {
    const triggers = NAV_LINKS.map((link) => {
      const el = document.getElementById(link.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 48%',
        end: 'bottom 48%',
        onEnter: () => setActiveSection(link.id),
        onEnterBack: () => setActiveSection(link.id)
      });
    }).filter(Boolean);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }, []);

  // Smooth page/section transition pulse + Lenis scroll
  const handleNavigate = useCallback(
    (target) => {
      if (reducedMotion || !transitionVeilRef.current) {
        scrollTo(target);
        return;
      }

      const veil = transitionVeilRef.current;
      gsap.killTweensOf(veil);
      gsap
        .timeline()
        .to(veil, { opacity: 0.38, duration: 0.16, ease: 'power2.out' })
        .call(() => scrollTo(target))
        .to(veil, { opacity: 0, duration: 0.34, ease: 'power2.inOut' });
    },
    [reducedMotion, scrollTo]
  );

  const notify = useCallback((msg) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2800);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-noise" aria-hidden="true" />
      <div
        ref={transitionVeilRef}
        aria-hidden="true"
        style={{
          pointerEvents: 'none',
          position: 'fixed',
          inset: 0,
          background: '#05060a',
          opacity: 0,
          zIndex: 45
        }}
      />

      <CustomCursor />

      {!preloaderDone && (
        <Preloader
          onRevealStart={handleRevealStart}
          onFinish={handlePreloaderFinish}
        />
      )}

      <Navbar
        isOpen={menuOpen}
        activeSection={activeSection}
        onOpenChange={setMenuOpen}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <Hero ready={heroReady} onNavigate={handleNavigate} />
        <About />
        <SkillDoors onInspectProject={setSelectedProject} />
        <ExperienceEducation />
        <AbilityCardSection />
        <Projects onInspectProject={setSelectedProject} onNavigate={handleNavigate} />
        <TechnicalSkills />
        <Contact onNotify={notify} />
      </main>

      <Footer onNavigate={handleNavigate} />

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNavigateContact={() => handleNavigate('#contact')}
          />
        </Suspense>
      )}

      <Toast message={toastMsg} />
    </>
  );
}
