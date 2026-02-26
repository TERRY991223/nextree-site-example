import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutGrid, Cloud, Zap, ShieldCheck, Database, Code2, ArrowRight, RefreshCw, Users, Layers } from 'lucide-react';
import { ViewType } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

interface VizendPageProps {
  onNavigate: (view: ViewType) => void;
}

const VizendPage: React.FC<VizendPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const tl = gsap.timeline();

    // Hero Animation
    tl.fromTo('.vizend-header', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )
    .fromTo('.scroll-indicator',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      '-=0.2'
    );

    // Feature Cards Animation
    gsap.utils.toArray('.feature-card').forEach((card: any, i) => {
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

    // Description Section Animation
    gsap.fromTo('.vizend-desc',
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: {
                trigger: '.vizend-desc',
                start: 'top 80%',
            }
        }
    );

    // The Shift Section Animation
    gsap.fromTo('.shift-title', 
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: '.shift-section', start: 'top 80%' }
        }
    );
    gsap.utils.toArray('.shift-row').forEach((row: any, i) => {
        gsap.fromTo(row,
            { x: -30, opacity: 0 },
            {
                x: 0, opacity: 1, duration: 0.8, delay: i * 0.15, ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 85%' }
            }
        );
    });

    // Productivity Section Animation
    // Correct circumference calculation for r=120
    const radius = 120;
    const circumference = 2 * Math.PI * radius;

    gsap.fromTo('.prod-circle', 
        { strokeDashoffset: circumference },
        {
            strokeDashoffset: circumference * (1 - 0.6), // 60% filled
            duration: 2, ease: 'power3.out',
            scrollTrigger: { trigger: '.productivity-section', start: 'top 75%' }
        }
    );
    gsap.fromTo('.prod-text',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '.productivity-section', start: 'top 75%' } }
    );

    // Impact Section Animation
    gsap.utils.toArray('.impact-card').forEach((card: any, i) => {
        gsap.fromTo(card,
            { y: 30, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 0.8, delay: i * 0.1, ease: 'power2.out',
                scrollTrigger: { trigger: card, start: 'top 85%' }
            }
        );
    });
    
    // Quote Animation
    gsap.fromTo('.quote-text',
        { y: 30, opacity: 0 },
        { 
            y: 0, opacity: 1, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: '.quote-section', start: 'top 75%' }
        }
    );

  }, []);

  const features = [
    {
        icon: Users,
        title: "멀티테넌시 및 계층 구조",
        desc: "조직, 사용자, 워크스페이스 관리를 위한 통합 기반을 제공합니다."
    },
    {
        icon: Zap,
        title: "비즈니스 모델 및 배포 전략",
        desc: "구독(Subscription), 배포, 과금 체계 기반의 비즈니스 모델을 즉시 구현합니다."
    },
    {
        icon: ShieldCheck,
        title: "보안 및 액세스 제어",
        desc: "인증(AuthN), 인가(AuthZ), 세션 관리 등 강력한 엔터프라이즈 보안 체계를 갖추고 있습니다."
    },
    {
        icon: RefreshCw,
        title: "데이터 흐름 및 인사이트",
        desc: "실시간 추적 및 데이터 분석을 위한 현대적인 이벤트 기반 아키텍처를 제공합니다."
    },
    {
        icon: Database,
        title: "서비스 인프라 및 확장성",
        desc: "파일 저장, 메시징, 알림 및 외부 시스템과의 유연한 연계 기능을 API로 제공합니다."
    },
    {
        icon: Code2,
        title: "개발 생산성 및 자동화",
        desc: "Low Code 기반의 표준 코드 생성을 통해 개발 생산성을 획기적으로 혁신합니다."
    }
  ];

  const shiftData = [
    {
        before: "프로젝트마다 로그인, 권한, 조직 구조를 매번 다시 설계하고 구현",
        after: "플랫폼 설치 즉시 SaaS, 멀티테넌트, 워크스페이스 기능 사용 가능"
    },
    {
        before: "아키텍처는 매번 새로 설계되며, 팀마다 품질 편차 발생",
        after: "검증된 단일 표준 아키텍처 위에서 애플리케이션을 '조립' 형태로 개발"
    },
    {
        before: "SaaS 기능(구독, 과금)은 항상 후순위 '추가개발' 과제",
        after: "앱스토어 기반의 구독 & 배포 모델이 기본 제공됨"
    },
    {
        before: "공통 서비스(알림, 파일 등)를 각 팀이 제각각 구현",
        after: "플랫폼이 제공하는 공통 서비스를 API로 즉시 호출하여 사용"
    }
  ];

  const impactData = [
    { title: "전사 단일 아키텍처 정착", desc: "모든 프로젝트가 동일한 구조를 따르므로, 기술 부채가 구조적으로 감소합니다.", icon: Layers },
    { title: "전사 공통 서비스 공유", desc: "한 팀이 만든 모듈을 내부 앱스토어를 통해 다른 팀이 즉시 재사용할 수 있습니다.", icon: RefreshCw },
    { title: "신규 인력 온보딩 가속화", desc: "표준화된 코드로 인해 신규 개발자가 적응하는 시간이 획기적으로 단축됩니다.", icon: Users },
    { title: "재사용 중심의 개발 문화", desc: "'만드는(Build)' 문화에서 '가져다 쓰는(Reuse)' 문화로의 전환을 이꿉니다.", icon: Code2 }
  ];

  return (
    <div className="min-h-screen bg-brand-dark">
      
      {/* Hero Section */}
      <section className="relative h-[55vh] md:h-[60vh] max-h-[600px] min-h-[500px] flex items-center justify-center overflow-hidden">
         {/* Background Image & Overlay */}
         <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-brand-dark/40 to-brand-dark z-10"></div>
             {/* Tech/Server/Abstract Image from Unsplash */}
             <img 
               src="https://images.unsplash.com/photo-1664526936810-ec0856d31b92?q=80&w=2370&auto=format&fit=crop"
               alt="Vizend Platform Background"
               className="w-full h-full object-cover opacity-20 scale-105"
             />
         </div>

         {/* Content */}
         <div className="vizend-header relative z-20 text-center max-w-7xl px-6 pt-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 text-white/80 text-sm font-bold tracking-[0.2em] mb-8 backdrop-blur-sm">
                비젠드 소개
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-white tracking-normal drop-shadow-2xl">
                Vizend
            </h1>
            <div className="space-y-6">
                <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-main/80 to-brand-point/80 leading-tight pb-1 drop-shadow-lg">
                    From Monolith to Cloud-Native SaaS
                </p>
                <p className="text-lg md:text-xl text-gray-200 font-medium drop-shadow-md">
                    개발 방식과 조직을 혁신하는 엔터프라이즈 애플리케이션 플랫폼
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

      <div className="container mx-auto px-6 pt-24 pb-20">
        
        {/* Intro Text */}
        <div className="vizend-desc text-center max-w-4xl mx-auto mb-24">
           <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
             비즈니스 속도를 결정하는<br/>
             <span className="text-brand-main">가장 강력한 기반</span>
           </h2>
           <p className="text-xl text-gray-400 leading-relaxed">
             Vizend는 MSA 전환, 클라우드 네이티브 환경 구축, 그리고 개발 생산성 혁신을 위한<br className="hidden md:block"/>
             All-in-One 엔터프라이즈 플랫폼입니다.
           </p>
        </div>

        {/* Feature Grid */}
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-40">
            {features.map((item, idx) => (
                <div key={idx} className="feature-card glass p-10 rounded-[2rem] border-brand-main/10 hover:border-brand-main/40 transition-all duration-300 group">
                    <div className="w-16 h-16 rounded-2xl bg-brand-main/10 flex items-center justify-center text-brand-main mb-8 group-hover:scale-110 transition-transform duration-300">
                        <item.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        {item.desc}
                    </p>
                </div>
            ))}
        </div>

        {/* 1. The Shift Section (Before vs After) */}
        <div className="shift-section max-w-[1440px] mx-auto mb-40">
            <div className="shift-title text-center mb-16">
                <span className="text-brand-main font-bold tracking-widest uppercase mb-4 block">The Shift</span>
                <h2 className="text-4xl md:text-5xl font-bold">기존 방식 vs 플랫폼 기반</h2>
            </div>
            
            <div className="space-y-4">
                {/* Header Row (Desktop only) */}
                <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-8 px-8 pb-4 text-gray-400 font-bold border-b border-white/10">
                    <div className="text-center">기존 방식 (Traditional)</div>
                    <div className="w-8"></div>
                    <div className="text-center text-brand-main">Vizend 이후 (Platform-based)</div>
                </div>

                {shiftData.map((row, idx) => (
                    <div key={idx} className="shift-row group">
                        <div className="glass p-6 md:p-8 rounded-3xl border-white/5 hover:border-brand-main/30 transition-all duration-300">
                             <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
                                {/* Before */}
                                <div className="text-gray-400 font-medium text-center md:text-left break-keep leading-relaxed order-1 md:order-1">
                                    {row.before}
                                </div>
                                
                                {/* Arrow */}
                                <div className="flex justify-center order-2 md:order-2">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:bg-brand-main group-hover:text-white transition-all duration-300 transform group-hover:rotate-90 md:group-hover:rotate-0">
                                        <ArrowRight className="w-5 h-5 md:rotate-0 rotate-90" />
                                    </div>
                                </div>
                                
                                {/* After */}
                                <div className="text-white font-bold text-lg text-center md:text-left break-keep leading-relaxed order-3 md:order-3 text-brand-main/90 group-hover:text-brand-main transition-colors">
                                    {row.after}
                                </div>
                             </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* 2. Productivity Section (Chart) */}
        <div className="productivity-section max-w-[1440px] mx-auto mb-40">
             <div className="glass p-8 md:p-12 lg:p-20 rounded-[2.5rem] md:rounded-[3rem] border-brand-main/20 relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-main/5 via-transparent to-transparent pointer-events-none"></div>

                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-24 relative z-10">
                    {/* Left: Chart Visual */}
                    <div className="relative flex-shrink-0">
                        <div className="w-48 h-48 md:w-64 md:h-64 relative flex items-center justify-center">
                            {/* SVG Donut Chart */}
                            <svg viewBox="0 0 256 256" className="w-full h-full -rotate-90">
                                <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-white/5" />
                                <circle 
                                    cx="128" cy="128" r="120" 
                                    stroke="currentColor" strokeWidth="16" fill="transparent" 
                                    strokeDasharray={2 * Math.PI * 120}
                                    strokeDashoffset={2 * Math.PI * 120} // Initial offset for animation
                                    strokeLinecap="round"
                                    className="prod-circle text-brand-main"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="text-5xl md:text-6xl font-bold text-white tracking-tighter">60<span className="text-2xl md:text-3xl text-brand-main">%</span></span>
                            </div>
                        </div>
                        {/* Glowing effect behind chart */}
                        <div className="absolute inset-0 bg-brand-main/20 blur-[60px] md:blur-[80px] rounded-full -z-10"></div>
                    </div>

                    {/* Right: Text Content */}
                    <div className="prod-text text-center lg:text-left">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-brand-main/20 text-brand-main text-xs font-bold tracking-widest mb-6 uppercase">
                            생산성의 구조적 변화
                        </div>
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Automated Code Generation
                        </h3>
                        <p className="text-xl text-gray-300 leading-relaxed mb-8">
                            Vizend는 표준 아키텍처, 표준 프로그래밍 모델, Aggregate/Feature 구조, Low Code 도구를 통해
                            반복적이고 패턴화된 코드의 <span className="text-brand-main font-bold">약 60%를 자동 생성</span>합니다.
                        </p>
                        <p className="text-base text-gray-500 border-l-2 border-brand-main/30 pl-4">
                            * 이는 단순한 코드 생성 도구가 아니라, 아키텍처 자체를 제품화했기 때문에 가능한 구조입니다.
                        </p>
                    </div>
                </div>
             </div>
        </div>

        {/* 3. Organizational Impact Section */}
        <div className="impact-section max-w-[1440px] mx-auto mb-16">
            <div className="text-center mb-16">
                 <span className="text-brand-point font-bold tracking-widest uppercase mb-4 block">Benefits</span>
                 <h2 className="text-4xl md:text-5xl font-bold">조직적 효과 (Organizational Impact)</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {impactData.map((item, idx) => (
                    <div key={idx} className="impact-card glass p-8 rounded-3xl border-white/5 hover:bg-white/5 transition-all duration-300">
                        <div className="flex items-start gap-5">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-point/10 flex items-center justify-center text-brand-point mt-1">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>

      {/* Closing Quote Section (Full Width Style like Namoosori) */}
      <section className="quote-section py-32 relative overflow-hidden bg-brand-dark border-t border-indigo-500/20">
        {/* Background Image - Added as requested */}
        <div className="absolute inset-0 z-0">
             <img 
               src="https://drive.google.com/thumbnail?id=1xohPMl6dGD5uXozqFp7zsE7ln7YXr8yU&sz=w2500" 
               alt="Vizend Philosophy" 
               className="w-full h-full object-cover opacity-60" 
             />
             {/* Dark overlay for readability and subtle effect */}
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/30 via-slate-900/50 to-black/70"></div>
        </div>

        {/* Background Gradients/Glows */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-purple-500/10 blur-[120px] pointer-events-none z-0"></div>
       
        <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="quote-text max-w-5xl mx-auto">
                <p className="text-xl md:text-2xl font-medium text-gray-300 mb-6 drop-shadow-lg">
                    Vizend는 단순히 개발 생산성을 올리는 도구가 아닙니다.
                </p>
                <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-relaxed drop-shadow-2xl">
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">소프트웨어 생산 방식(Methodology)</span><br className="hidden md:block"/>자체를 바꾸는 플랫폼입니다.
                </p>
                <div className="mt-12">
                    <button 
                        onClick={() => {
                            onNavigate('home');
                            setTimeout(() => {
                                const contactSection = document.getElementById('contact');
                                if (contactSection) {
                                    contactSection.scrollIntoView({ behavior: 'smooth' });
                                }
                            }, 100);
                        }}
                        className="px-10 py-4 bg-brand-main hover:bg-brand-main/80 text-white font-bold rounded-full transition-all duration-300 shadow-xl shadow-brand-main/20 inline-flex items-center gap-2 group"
                    >
                        비즈니스 문의
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default VizendPage;