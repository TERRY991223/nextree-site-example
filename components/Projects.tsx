
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PencilRuler, Code2, Settings, Wrench, CheckCircle2, Ship, GraduationCap, Factory, Stethoscope } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Projects: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline();

    // Hero Animation
    tl.fromTo('.projects-header',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )
    .fromTo('.scroll-indicator',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      '-=0.2'
    );

    // 1. Fields (Expertise) Animation
    gsap.fromTo('.fields-title',
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: {
                trigger: '.fields-title',
                start: 'top 85%',
            }
        }
    );

    const cards = gsap.utils.toArray('.fields-card');
    cards.forEach((card: any, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, delay: i * 0.1, ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      );
    });

    // 2. System (Framework) Animation
    gsap.fromTo('.projects-title',
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: {
                trigger: '.projects-title',
                start: 'top 85%',
            }
        }
    );

    const steps = gsap.utils.toArray('.framework-step');
    steps.forEach((step: any, i) => {
      gsap.fromTo(step,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  const domains = [
    {
      id: 1,
      title: "Maritime & Smart Ship",
      subtitle: "IoT 기반 차세대 스마트 선박 통합 제어 시스템",
      desc: "차세대 ISS 표준을 준수하는 지능형 선박 솔루션 구축 및 해상 데이터 통합 관리",
      icon: Ship,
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

  const frameworks = [
    {
      step: "01",
      title: "설계",
      subTitle: "Design & Planning",
      icon: PencilRuler,
      desc: "프로젝트 목적과 시스템 구조를 이해하고,",
      highlight: "업무 흐름과 기능 구조를 기반으로 한 실행형 설계",
      items: [
        "업무 프로세스 기반 화면 구조 설계",
        "시스템 구조를 고려한 UI/UX 설계",
        "기능 중심 정보 구조화",
        "구현 가능성을 고려한 설계 구조 수립"
      ]
    },
    {
      step: "02",
      title: "구축",
      subTitle: "Development & Implementation",
      icon: Code2,
      desc: "설계를 실제 시스템으로 구현하는 단계,",
      highlight: "안정성과 확장성을 고려한 구조적 구축",
      items: [
        "표준화된 개발 프로세스 기반 구축",
        "컴포넌트 기반 UI 구조 적용",
        "시스템 연계 중심 개발 구조",
        "성능·보안·확장성 고려 아키텍처 설계"
      ]
    },
    {
      step: "03",
      title: "운영",
      subTitle: "Operation",
      icon: Settings,
      desc: "구축 이후 실사용 환경에서의 안정적인 시스템 운영,",
      highlight: "현업 중심의 운영 구조 설계",
      items: [
        "실무자 중심 운영 화면 구조",
        "운영 효율을 고려한 관리 체계",
        "데이터 흐름 기반 운영 구조",
        "장애 대응 및 운영 프로세스 정립"
      ]
    },
    {
      step: "04",
      title: "유지보수",
      subTitle: "Maintenance & Optimization",
      icon: Wrench,
      desc: "단순한 유지보수가 아닌,",
      highlight: "지속적인 개선과 안정화를 위한 관리 체계",
      items: [
        "기능 개선 중심 유지보수",
        "시스템 안정성 관리",
        "구조 개선 기반 고도화",
        "운영 데이터 기반 최적화"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark">
      
      {/* Hero Section */}
      <section className="relative h-[55vh] md:h-[60vh] max-h-[600px] min-h-[500px] flex items-center justify-center overflow-hidden">
         {/* Background Image & Overlay */}
         <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-brand-dark/40 to-brand-dark z-10"></div>
             <img 
               src="https://drive.google.com/thumbnail?id=1Swy7o7bSkNL3haIQc-7IIXJWBJUMymZo&sz=w2500" 
               alt="Projects Background" 
               className="w-full h-full object-cover opacity-30 scale-105"
             />
         </div>

         {/* Content */}
         <div className="projects-header relative z-20 text-center max-w-7xl px-6 pt-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 text-white/80 text-sm font-bold tracking-[0.2em] mb-8 backdrop-blur-sm">
                수행 프로젝트
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-white tracking-normal drop-shadow-2xl">
                Our Projects
            </h1>
            <div className="space-y-6">
                <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-main/80 to-brand-point/80 leading-tight pb-1 drop-shadow-lg">
                    Smart Engineering, Goals Achieved
                </p>
                <p className="text-lg md:text-xl text-gray-200 font-medium drop-shadow-md">
                   비전을 현실로 만드는 통합 엔지니어링 프로세스와 레퍼런스
                </p>
            </div>
         </div>
         
         {/* Scroll Indicator */}
         <div className="scroll-indicator absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white/50">
             <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
                 <div className="w-1 h-2 bg-white rounded-full"></div>
             </div>
         </div>
      </section>

      <div className="container mx-auto px-6 pb-32 pt-24">
        
        {/* Project Fields Section (New) */}
        <div className="mb-40">
            <div className="fields-title max-w-4xl mx-auto mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    프로젝트 수행 분야
                </h2>
                <p className="text-xl text-gray-400">
                    다양한 산업 현장에서 검증된 기술력으로 고객의 비즈니스 가치를 높입니다.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-[1440px] mx-auto">
                {domains.map((item) => (
                    <div key={item.id} className="fields-card group relative glass rounded-[2.5rem] overflow-hidden hover:border-brand-main/50 transition-all duration-500">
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
                            <span className="text-brand-main font-bold tracking-tight">{item.title}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-4">{item.subtitle}</h3>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                            <span className="text-white font-bold block mb-1">핵심 요약</span>
                            {item.desc}
                        </p>
                    </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Project Delivery System Section */}
        <div className="projects-title max-w-4xl mx-auto mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                프로젝트 수행 체계
            </h2>
            <p className="text-xl text-gray-400">
                성공적인 프로젝트를 위한 넥스트리만의 체계적인 엔지니어링 프로세스
            </p>
        </div>

        <div className="max-w-[1440px] mx-auto space-y-8">
            {frameworks.map((item, idx) => (
                <div key={idx} className="framework-step glass p-8 md:p-12 rounded-[2.5rem] border-brand-main/10 hover:border-brand-main/30 transition-all duration-500 group relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-main/5 rounded-full blur-[80px] group-hover:bg-brand-main/10 transition-all"></div>

                    <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 relative z-10">
                        {/* Left: Header & Icon */}
                        <div className="lg:w-1/3 flex flex-col items-start">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-5xl md:text-6xl font-bold text-white/10 font-sans tracking-tighter">
                                    {item.step}
                                </span>
                                <div className="w-px h-12 bg-white/10"></div>
                                <div className="p-3 rounded-2xl bg-brand-main/10 text-brand-main">
                                    <item.icon className="w-8 h-8" />
                                </div>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{item.title}</h2>
                            <p className="text-brand-main font-medium tracking-wide uppercase text-sm mb-6">{item.subTitle}</p>
                        </div>

                        {/* Right: Content */}
                        <div className="lg:w-2/3 pt-2">
                            <div className="mb-8">
                                <p className="text-gray-400 text-lg mb-3 pl-4 border-l-2 border-brand-main/30 italic">
                                    {item.desc}
                                </p>
                                <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
                                    {item.highlight}
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                {item.items.map((subItem, sIdx) => (
                                    <div key={sIdx} className="flex items-start space-x-3 bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors">
                                        <CheckCircle2 className="w-5 h-5 text-brand-main flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-300 text-sm md:text-base leading-snug">{subItem}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default Projects;
