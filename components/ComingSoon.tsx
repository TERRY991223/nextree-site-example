
import React from 'react';
import { Home } from 'lucide-react';

interface ComingSoonProps {
  title: string;
  onBack: () => void;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ title, onBack }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark pt-20 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-main/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-point/10 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Content Section - Removed the glass box and kept it open */}
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-brand-main/20 text-brand-main text-xs font-bold tracking-widest mb-8 uppercase">
              Currently Under Construction
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">
              {title}
            </h2>
            
            <p className="text-gray-400 text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto">
              현재 해당 서비스의 페이지를 정성껏 준비하고 있습니다.<br className="hidden md:block" />
              더 나은 사용자 경험을 제공하기 위해 조금만 기다려 주세요.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex flex-col items-center gap-8">
            <button 
              onClick={onBack}
              className="flex items-center space-x-3 px-12 py-5 bg-white text-brand-dark hover:bg-gray-200 rounded-full font-bold transition-all transform hover:scale-105 shadow-2xl"
            >
              <Home className="w-5 h-5" />
              <span>메인으로 이동</span>
            </button>
            
            <div className="space-y-2">
              <p className="text-gray-500 text-sm">
                문의사항이 있으시면 <strong className="text-gray-300">propose@nextree.io</strong>로 연락주시기 바랍니다.
              </p>
              <div className="w-12 h-1 bg-brand-main/30 mx-auto rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-brand-main/5 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default ComingSoon;
