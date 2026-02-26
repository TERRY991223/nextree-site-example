
import React from 'react';
import { Compass, Layers, Activity } from 'lucide-react';

const ServiceFlow: React.FC = () => {
  const steps = [
    {
      title: "컨설팅",
      tagline: "비즈니스의 속도를 바꾸는 MSA",
      desc: "아키텍처 진단, 전환 로드맵 수립, 비용 최적화 분석 등 비즈니스 목표에 맞는 IT 전략과 실행 로드맵을 설계합니다.",
      icon: Compass
    },
    {
      title: "구축",
      tagline: "강력하고 안정적인 시스템 엔지니어링",
      desc: "높은 트래픽과 복잡한 데이터 환경에서도 안정적으로 구동되는 인프라를 구축하고 직관적인 인터페이스와 데이터 시각화를 제공합니다.",
      icon: Layers
    },
    {
      title: "운영",
      tagline: "지속 가능한 성장 파트너",
      desc: "지속적인 관리와 개선을 통해 서비스의 안정성을 보장하고 시스템 성능을 고도화합니다. 리소스 최적화로 운영 효율을 극대화합니다.",
      icon: Activity
    }
  ];

  return (
    <section className="py-24 bg-white/5 backdrop-blur-3xl">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 fade-section">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">시작부터 끝까지, 하나의 파트너</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            비즈니스 이해를 바탕으로 한 전략적 IT 컨설팅부터<br />
            안정적인 시스템 구축과 지속적인 운영까지 End-to-End로 제공합니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group fade-section">
              <div className="glass p-10 rounded-[3rem] h-full border-white/5 hover:border-brand-main/30 transition-all duration-300 overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-brand-main/20 flex items-center justify-center text-brand-main group-hover:bg-brand-main group-hover:text-white transition-colors duration-300">
                            <step.icon className="w-7 h-7" />
                        </div>
                        <div className="text-4xl font-bold text-white/10 group-hover:text-white/30 transition-colors">0{i+1}</div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-brand-main">{step.title}</h3>
                    <p className="text-lg font-bold mb-4 text-white">{step.tagline}</p>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    {step.desc}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceFlow;
