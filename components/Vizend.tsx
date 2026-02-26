
import React from 'react';
import { LayoutGrid, Cloud, Zap, ArrowRight } from 'lucide-react';
import { ViewType } from './Navbar';

interface VizendProps {
  onNavigate: (view: ViewType) => void;
}

const Vizend: React.FC<VizendProps> = ({ onNavigate }) => {
  return (
    <section id="vizend" className="py-24 relative overflow-hidden bg-[#0B1024]">
      {/* Background Gradients/Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-main/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-point/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1 fade-section">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-brand-main/30 backdrop-blur-md mb-8">
               <span className="text-brand-main font-bold text-xs tracking-widest">VIZEND PLATFORM</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              개발 방식과 조직을<br />
              바꾸는 플랫폼,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-main to-cyan-400">비젠드로 시작하세요.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              어떤 플랫폼 위에서 비즈니스를 실현할 것인가.<br/>
              그 선택이 성장의 속도를 결정합니다.
            </p>
            
            {/* Feature List */}
            <div className="space-y-6 mb-12">
                {[
                    { icon: LayoutGrid, title: 'MSA Architecture', desc: '복잡한 비즈니스 로직을 유연한 서비스 단위로 분리' },
                    { icon: Cloud, title: 'Cloud Native', desc: '확장성과 가용성을 극대화한 클라우드 최적화' },
                    { icon: Zap, title: 'Rapid Growth', desc: '개발 생산성 혁신을 통한 비즈니스 타임 투 마켓 단축' }
                ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-5 group">
                        <div className="flex-shrink-0 p-3 bg-brand-main/10 rounded-2xl text-brand-main group-hover:bg-brand-main group-hover:text-white transition-colors duration-300">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-xl text-white mb-1 group-hover:text-brand-main transition-colors">{item.title}</h4>
                            <p className="text-gray-400 text-sm md:text-base leading-snug">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button 
              onClick={() => onNavigate('vizend')}
              className="group relative flex items-center space-x-3 px-8 py-4 bg-brand-main hover:bg-brand-main/90 text-white rounded-full font-bold transition-all overflow-hidden shadow-lg shadow-brand-main/25 hover:shadow-brand-main/40"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
              <span className="relative">Vizend 상세 보기</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative" />
            </button>
          </div>

          {/* Image Content */}
          <div className="order-1 lg:order-2 fade-section relative">
             {/* Glow effect behind image */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-main/20 blur-[80px] rounded-full pointer-events-none"></div>
             
             <div className="relative glass p-2 rounded-[2.5rem] overflow-hidden border-white/10 shadow-2xl">
                <div className="rounded-[2rem] overflow-hidden aspect-[4/3] relative">
                    <img 
                        src="https://drive.google.com/thumbnail?id=1SLU9REhW0rQpWLGPstCY6-uUO1OniX8a&sz=w1000" 
                        alt="Vizend Interface" 
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    {/* Gradient Overlay on Image */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/40 via-transparent to-transparent"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vizend;
