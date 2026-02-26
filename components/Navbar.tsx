
import React, { useState, useEffect } from 'react';
import { Globe, Youtube, BookText, Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo';

export type ViewType = 'home' | 'company' | 'vizend' | 'devlime' | 'projects';

interface NavbarProps {
  onNavigate: (view: ViewType) => void;
  currentView: ViewType;
  isMenuOpen: boolean;
  onMenuToggle: (isOpen: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView, isMenuOpen, onMenuToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<'Kr' | 'En'>('Kr');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // 모바일 메뉴가 열려있을 때 스크롤 방지
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent, view: ViewType) => {
    e.preventDefault();
    onNavigate(view);
    onMenuToggle(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || currentView !== 'home' ? 'py-3 glass-dark shadow-lg' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between relative">
          {/* Logo Replacement */}
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center group text-white z-10"
          >
            <Logo className="h-8 md:h-10 w-auto transition-colors" />
          </a>

          {/* Desktop Menu - Centered using Absolute positioning */}
          <div className="hidden lg:flex items-center space-x-12 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, 'company')}
              className={`text-lg font-medium hover:text-brand-main transition-colors ${currentView === 'company' ? 'text-brand-main underline underline-offset-4' : ''}`}
            >
              Company
            </a>
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, 'vizend')}
              className={`text-lg font-medium hover:text-brand-main transition-colors ${currentView === 'vizend' ? 'text-brand-main underline underline-offset-4' : ''}`}
            >
              Vizend
            </a>
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, 'devlime')}
              className={`text-lg font-medium hover:text-brand-main transition-colors ${currentView === 'devlime' ? 'text-brand-main underline underline-offset-4' : ''}`}
            >
              DevLime
            </a>
            <a 
              href="#" 
              onClick={(e) => handleNavClick(e, 'projects')}
              className={`text-lg font-medium hover:text-brand-main transition-colors ${currentView === 'projects' ? 'text-brand-main underline underline-offset-4' : ''}`}
            >
              Projects
            </a>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-6 z-10">
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center space-x-1 text-lg font-medium glass px-5 py-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span>{currentLang}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full mt-2 right-0 glass-dark rounded-xl py-2 w-28 overflow-hidden border border-white/5 shadow-2xl">
                  <button 
                    onClick={() => { setCurrentLang('Kr'); setLangOpen(false); }}
                    className={`w-full text-left px-5 py-2 text-lg hover:bg-white/10 ${currentLang === 'Kr' ? 'text-brand-point font-bold' : ''}`}
                  >
                    Kr
                  </button>
                  <button 
                    onClick={() => { setCurrentLang('En'); setLangOpen(false); }}
                    className={`w-full text-left px-5 py-2 text-lg hover:bg-white/10 ${currentLang === 'En' ? 'text-brand-point font-bold' : ''}`}
                  >
                    En
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-5">
              <a 
                href="#" 
                className="group relative hover:text-brand-point transition-colors flex items-center justify-center"
                aria-label="넥스트리 블로그"
              >
                <BookText className="w-6 h-6" />
                <span className="absolute top-full mt-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900/90 backdrop-blur-md text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl translate-y-[-5px] group-hover:translate-y-0">
                  넥스트리 블로그
                </span>
              </a>
              <a 
                href="#" 
                className="group relative hover:text-brand-point transition-colors flex items-center justify-center"
                aria-label="나무소리 유튜브"
              >
                <Youtube className="w-6 h-6" />
                <span className="absolute top-full mt-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900/90 backdrop-blur-md text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl translate-y-[-5px] group-hover:translate-y-0">
                  나무소리 유튜브
                </span>
              </a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="lg:hidden text-white relative z-[70]"
            onClick={() => onMenuToggle(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Hex color #030712 for solid background */}
      {/* Moved outside nav to avoid backdrop-filter stacking context issues */}
      <div className={`fixed inset-0 bg-[#030712] z-[40] lg:hidden transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-10 pt-32">
          <div className="flex flex-col space-y-8 text-4xl font-bold">
            <a href="#" onClick={(e) => handleNavClick(e, 'company')} className={currentView === 'company' ? 'text-brand-point' : 'text-white'}>Company</a>
            <a href="#" onClick={(e) => handleNavClick(e, 'vizend')} className={currentView === 'vizend' ? 'text-brand-point' : 'text-white'}>Vizend</a>
            <a href="#" onClick={(e) => handleNavClick(e, 'devlime')} className={currentView === 'devlime' ? 'text-brand-point' : 'text-white'}>DevLime</a>
            <a href="#" onClick={(e) => handleNavClick(e, 'projects')} className={currentView === 'projects' ? 'text-brand-point' : 'text-white'}>Projects</a>
          </div>
          <div className="mt-auto flex items-center justify-between pt-10 border-t border-white/10">
            <button 
              className="flex items-center space-x-2 text-2xl font-bold hover:text-brand-point transition-colors"
              onClick={() => setCurrentLang(currentLang === 'Kr' ? 'En' : 'Kr')}
            >
              <Globe className="w-7 h-7" />
              <span>{currentLang}</span>
            </button>
            <div className="flex space-x-8">
              <a href="#" aria-label="넥스트리 블로그"><BookText className="w-9 h-9" /></a>
              <a href="#" aria-label="나무소리 유튜브"><Youtube className="w-9 h-9" /></a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
