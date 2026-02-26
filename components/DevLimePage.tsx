
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  LayoutDashboard, 
  Target, 
  Users, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Layers 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DevLimePage: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline();

    // Hero Animation
    tl.fromTo('.devlime-header', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )
    .fromTo('.scroll-indicator',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      '-=0.2'
    );

    // Features Title Animation
    gsap.fromTo('.devlime-features-title',
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
            scrollTrigger: {
                trigger: '.devlime-features-title',
                start: 'top 85%',
            }
        }
    );

    // Feature Cards Animation
    const cards = gsap.utils.toArray('.devlime-card');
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

    // Footer Animation
    gsap.fromTo('.devlime-footer-content',
      { y: 50, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.devlime-footer',
          start: 'top 90%',
        }
      }
    );
  }, []);

  const features = [
    {
      title: "스마트 프로젝트 & 제품 관리",
      desc: "아이디어부터 릴리즈까지, 애자일 전 과정을 한 눈에 관리",
      icon: LayoutDashboard,
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
      items: [
        "통합 대시보드 기반 프로젝트 운영",
        "데이터 기반 스프린트 분석 & 성과 가시화",
        "결과물(산출물) 공유 및 릴리즈 흐름 관리",
        "에픽–유저스토리 구조화 및 스프린트 배정"
      ]
    },
    {
      title: "개인 중심 업무 몰입 시스템 (My Scrum)",
      desc: "팀원이 “지금 해야 할 일”에만 집중하도록 설계",
      icon: Target,
      img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=2371&auto=format&fit=crop",
      items: [
        "우선순위 기반 태스크 자동 정렬",
        "데일리 스크럼 & 액션 아이템 관리",
        "실시간 스프린트 보드로 진행률 공유",
        "개인별 업무 부하 및 진행 현황 모니터링"
      ]
    },
    {
      title: "데이터 기반 인력 배치 & 공수 관리",
      desc: "사람과 프로젝트를 가장 효율적으로 연결",
      icon: Users,
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2370&auto=format&fit=crop",
      items: [
        "다양한 방식의 공수 계획 입력 자동 환산",
        "기술·경력 기반 멤버 스태핑 최적화",
        "계획 대비 실적(Plan vs Actual) 분석 리포트",
        "프로젝트별 투입 공수 실시간 트래킹"
      ]
    },
    {
      title: "지능형 근태 · 인사 관리 시스템",
      desc: "자동화된 기록, 신뢰 기반 조직 운영",
      icon: Clock,
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2370&auto=format&fit=crop",
      items: [
        "근무 이슈 자동 감지 및 관리",
        "조직 현황 대시보드 (출석·야근·번아웃 리스크)",
        "스마트 휴가 관리 및 승인 시스템",
        "통합 인사 프로필 & 증빙 관리"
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
             {/* Smart Workplace / Team Collaboration Image */}
             <img 
               src="https://drive.google.com/thumbnail?id=1_YKwSeVtWIf2F9cZTXELM6hANDsA3eOU&sz=w2500" 
               alt="DevLime Smart Workplace" 
               className="w-full h-full object-cover opacity-30 scale-105"
             />
         </div>

         {/* Content */}
         <div className="devlime-header relative z-20 text-center max-w-7xl px-6 pt-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 text-white/80 text-sm font-bold tracking-widest mb-8 backdrop-blur-sm">
                데브라임 소개
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-white tracking-normal drop-shadow-2xl">
                DevLime
            </h1>
            <div className="space-y-6">
                <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-main/80 to-brand-point/80 leading-tight pb-1 drop-shadow-lg">
                    A Smarter Way to Work as One.
                </p>
                <p className="text-lg md:text-xl text-gray-200 font-medium drop-shadow-md">
                    원격 업무를 하나의 흐름으로 연결하는 스마트 워크 플랫폼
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
        
        {/* Features Title Section */}
        <div className="devlime-features-title text-center mb-24 max-w-4xl mx-auto">
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                데브라임 솔루션 특징
             </h2>
        </div>

        {/* Features List (Zigzag) */}
        <div className="space-y-24 max-w-[1440px] mx-auto">
          {features.map((feature, idx) => (
            <div 
                key={idx} 
                className={`devlime-card flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
            >
              {/* Text Content */}
              <div className="flex-1 space-y-8 w-full">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="p-3 bg-brand-main/10 rounded-2xl text-brand-main">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <div className="text-5xl font-bold text-white/10 font-sans">0{idx + 1}</div>
                  </div>
                  
                  <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{feature.title}</h3>
                      <p className="text-brand-main/90 font-medium text-xl">{feature.desc}</p>
                  </div>
                  
                  <div className="glass p-8 rounded-3xl border-brand-main/10">
                      <ul className="space-y-4">
                        {feature.items.map((item, i) => (
                          <li key={i} className="flex items-start space-x-3 text-gray-300">
                            <CheckCircle2 className="w-5 h-5 text-brand-main/50 flex-shrink-0 mt-1" />
                            <span className="leading-relaxed text-lg">{item}</span>
                          </li>
                        ))}
                      </ul>
                  </div>
              </div>

              {/* Image Content */}
              <div className="flex-1 w-full">
                 <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] border border-white/10 group shadow-2xl shadow-black/50">
                    <div className="absolute inset-0 bg-brand-main/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                    <img 
                        src={feature.img} 
                        alt={feature.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Width Banner Section */}
      <div className="devlime-footer w-full bg-gradient-to-b from-brand-dark to-[#0f172a] relative py-32 overflow-hidden border-t border-brand-main/10">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-main/10 via-brand-dark to-brand-dark opacity-50"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="devlime-footer-content mx-auto text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 leading-tight">
                DevLime은 ‘도구’가 아닌<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-main to-blue-300">조직 운영 플랫폼</span>입니다
                </h2>
                
                <p className="text-xl md:text-2xl text-gray-400 mb-16 leading-relaxed max-w-3xl mx-auto">
                프로젝트 관리, 인력 운영, 업무 흐름, 조직 데이터를 하나로 연결해<br className="hidden md:block"/>
                원격 업무 환경에서도 흔들림 없는 운영 체계를 만듭니다.
                </p>
                
                {/* Key Points Cards with Images */}
                <div className="grid md:grid-cols-3 gap-8 text-left">
                    {/* Item 1: Project Flow */}
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 transition-all hover:-translate-y-2 hover:border-brand-main/30 hover:shadow-2xl">
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                             <img 
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
                                alt="Project Flow" 
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors"></div>
                        </div>
                        <div className="p-6">
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-main/20 text-brand-main">
                                <Zap className="h-6 w-6" />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-main mb-2">Project Flow</div>
                            <h3 className="text-xl font-bold text-white">정확한 프로젝트 흐름</h3>
                        </div>
                    </div>
                    
                    {/* Item 2: Resource Optimization */}
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 transition-all hover:-translate-y-2 hover:border-brand-main/30 hover:shadow-2xl">
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                             <img 
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop" 
                                alt="Resource Optimization" 
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors"></div>
                        </div>
                         <div className="p-6">
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-main/20 text-brand-main">
                                <Users className="h-6 w-6" />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-main mb-2">Resource Optimization</div>
                            <h3 className="text-xl font-bold text-white">효율적 인력 배치</h3>
                        </div>
                    </div>

                     {/* Item 3: Structural Growth */}
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 transition-all hover:-translate-y-2 hover:border-brand-main/30 hover:shadow-2xl">
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                             <img 
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop" 
                                alt="Structural Growth" 
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors"></div>
                        </div>
                         <div className="p-6">
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-main/20 text-brand-main">
                                <Layers className="h-6 w-6" />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-main mb-2">Structural Growth</div>
                            <h3 className="text-xl font-bold text-white">구조적 조직 성장</h3>
                        </div>
                    </div>
                </div>

            </div>
          </div>
      </div>
    </div>
  );
};

export default DevLimePage;
