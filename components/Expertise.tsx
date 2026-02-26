
import React, { useRef } from 'react';
import { Ship, GraduationCap, Factory, Stethoscope, ChevronLeft, ChevronRight } from 'lucide-react';

const Expertise: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const domains = [
    {
      id: 1,
      title: "Maritime & Smart Ship",
      subtitle: "IoT 기반 차세대 스마트 선박 통합 제어 시스템",
      desc: "차세대 ISS 표준을 준수하는 지능형 선박 솔루션 구축 및 해상 데이터 통합 관리",
      icon: Ship,
      // 기존의 깨진 링크를 고성능 스마트 선박 느낌의 이미지로 교체
      img: "https://drive.google.com/thumbnail?id=1QUbdvIz6iYDXzMRXRhqU4seIXkhAe0RE&sz=w1000"
    },
    {
      id: 2,
      title: "Edutech & LMS",
      subtitle: "차세대 역량 중심 전문 교육 관리 솔루션",
      desc: "기업 및 전문 기관 맞춤형 지능형 학습 플랫폼 구축을 통한 디지털 교육 환경 제공",
      icon: GraduationCap,
      img: "https://drive.google.com/thumbnail?id=153l9VQcpDiGkp9PivwcVWMes86uxyZNo&sz=w1000"
    },
    {
      id: 3,
      title: "Industrial Plant & Process",
      subtitle: "플랜트 공정 최적화 및 산업 자동화 시스템",
      desc: "실시간 공정 모니터링 및 데이터 분석 기반의 고효율 플랜트 관리 솔루션",
      icon: Factory,
      img: "https://drive.google.com/thumbnail?id=16R8AlKbcf1Sbbsoir3Fdaiog3KykZdyD&sz=w1000"
    },
    {
      id: 4,
      title: "Digital Healthcare",
      subtitle: "데이터 중심 스마트 의료 정보 통합 시스템",
      desc: "의료 현장의 효율성을 높이는 사용자 중심의 의료 데이터 관리 및 진단 지원 플랫폼",
      icon: Stethoscope,
      img: "https://drive.google.com/thumbnail?id=1vbnkvB6tr8OBqnNjRkwFESdwG0H0NJfx&sz=w1000"
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-brand-dark overflow-hidden">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 fade-section mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            실전 현장에서 검증된 기술력
          </h2>
          <p className="text-lg text-gray-400">
            수년간 다양한 산업 현장에서의 쌓아온 실전 경험을 바탕으로, 
            고도의 안정성과 무한한 확장성을 동시에 갖춘 시스템 엔지니어링을 제공합니다.
          </p>
        </div>
      </div>

      <div className="relative group/slider w-full">
          {/* Navigation Buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full glass bg-black/50 hover:bg-brand-main text-white transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hidden md:block"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full glass bg-black/50 hover:bg-brand-main text-white transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hidden md:block"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scroll Container */}
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar px-6"
          >
            {domains.map((item) => (
              <div key={item.id} className="min-w-[85vw] md:min-w-[600px] snap-center group relative glass rounded-[2.5rem] overflow-hidden hover:border-brand-main/50 transition-all duration-500 fade-section">
                <div className="h-64 overflow-hidden">
                  <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 bg-brand-main/10 rounded-2xl text-brand-main">
                          <item.icon className="w-6 h-6" />
                      </div>
                      <span className="text-brand-main font-bold tracking-tight">{item.id}. {item.title}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4">{item.subtitle}</h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
};

export default Expertise;
