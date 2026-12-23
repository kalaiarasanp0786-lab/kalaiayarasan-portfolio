import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS } from './data/portfolioData';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AlgaeProjectDetailView } from './components/AlgaeProjectDetailView';

const getInitialProjectSlug = (): string | null => {
  if (typeof window === 'undefined') return null;
  return window.location.hash === '#project/algae-co2' ? 'algae-co2' : null;
};

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(
    getInitialProjectSlug
  );

  const scrollToSection = useCallback(
    (id: string) => {
      if (selectedProjectSlug) {
        setSelectedProjectSlug(null);
        if (window.location.hash.startsWith('#project/')) {
          window.history.pushState(null, '', `#${id}`);
        }
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 60;
            window.scrollTo({ top, behavior: 'smooth' });
            setActiveSection(id);
          }
        }, 40);
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 60;
        window.scrollTo({ top, behavior: 'smooth' });
        setActiveSection(id);
      }
    },
    [selectedProjectSlug]
  );

  const openProjectDetail = useCallback((slug: string) => {
    setSelectedProjectSlug(slug);
    setActiveSection('projects');
    window.history.pushState(null, '', `#project/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeProjectDetail = useCallback(() => {
    setSelectedProjectSlug(null);
    window.history.pushState(null, '', '#projects');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 60;
        window.scrollTo({ top, behavior: 'smooth' });
        setActiveSection('projects');
      }
    }, 40);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#project/algae-co2') {
        setSelectedProjectSlug('algae-co2');
        setActiveSection('projects');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setSelectedProjectSlug(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (selectedProjectSlug) {
      setActiveSection('projects');
      return;
    }

    const handleScroll = () => {
      let current = 'home';
      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedProjectSlug]);

  return (
    <div className="min-h-screen bg-[#F8FBFC] text-[#063B3B] selection:bg-[#A7D8C9]/50 selection:text-[#063B3B]">
      <ParticleCanvas />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <main>
        {selectedProjectSlug === 'algae-co2' ? (
          <AlgaeProjectDetailView onBack={closeProjectDetail} />
        ) : (
          <>
            <HeroSection onNavigate={scrollToSection} />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection onOpenProject={openProjectDetail} />
            <CertificationsSection />
            <AchievementsSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
