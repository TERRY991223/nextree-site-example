
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar, { ViewType } from './components/Navbar';
import Hero from './components/Hero';
import Vizend from './components/Vizend';
import DevLime from './components/DevLime';
import Expertise from './components/Expertise';
import ServiceFlow from './components/ServiceFlow';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ComingSoon from './components/ComingSoon';
import Company from './components/Company'; // Import Company Component
import DevLimePage from './components/DevLimePage'; // Import DevLimePage Component
import Projects from './components/Projects'; // Import Projects Component
import VizendPage from './components/VizendPage'; // Import VizendPage Component
import ParticleIntro from './components/ParticleIntro';
import Namoosori from './components/Namoosori'; // Import Namoosori Component

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showIntro && mainRef.current && currentView === 'home') {
      // General fade-in animation for all sections on home view
      const sections = mainRef.current.querySelectorAll('.fade-section');
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // 인트로 직후 뷰포트에 있는 요소들은 더 빠르게 등장
        const isInitialSection = rect.top < window.innerHeight;

        gsap.fromTo(
          section,
          { 
            opacity: isInitialSection ? 0 : 0, 
            y: isInitialSection ? 20 : 30 
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }
  }, [currentView, showIntro]);

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    setShowIntro(false); // 메뉴 이동 시에는 인트로를 다시 보여주지 않음
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'company':
        return <Company />;
      case 'vizend':
        // Updated to use the new VizendPage component
        return <VizendPage onNavigate={handleNavigate} />;
      case 'devlime':
        return <DevLimePage />;
      case 'projects':
        return <Projects />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <Vizend onNavigate={handleNavigate} />
            <DevLime onNavigate={handleNavigate} />
            <ServiceFlow />
            <Expertise />
            <Partners />
            <Namoosori />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-brand-dark">
      {showIntro && currentView === 'home' && (
        <ParticleIntro onComplete={() => setShowIntro(false)} />
      )}
      
      <div 
        className={`transition-opacity duration-1000 ${showIntro ? 'opacity-0' : 'opacity-100'}`}
        ref={mainRef}
      >
        <Navbar 
          onNavigate={handleNavigate} 
          currentView={currentView} 
          isMenuOpen={isMobileMenuOpen}
          onMenuToggle={setIsMobileMenuOpen}
        />
        <main>
          {renderContent()}
        </main>
        <Footer />
      </div>

      {/* Top Button */}
      {currentView === 'home' && !isMobileMenuOpen && !showIntro && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 p-4 rounded-full glass border-brand-main text-white hover:bg-brand-main transition-all duration-300 group shadow-2xl shadow-brand-main/20"
          aria-label="Back to Top"
        >
          <svg className="w-6 h-6 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default App;
