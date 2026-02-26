
import React from 'react';
import { Users, Briefcase, TrendingUp } from 'lucide-react';
import { ViewType } from './Navbar';

interface DevLimeProps {
  onNavigate: (view: ViewType) => void;
}

const DevLime: React.FC<DevLimeProps> = ({ onNavigate }) => {
  const features = [
    { icon: Users, label: 'Personnel', value: 'HR Management' },
    { icon: Briefcase, label: 'Project', value: 'Precise Staffing' },
    { icon: TrendingUp, label: 'Efficiency', value: 'Smart Workflow' }
  ];

  return (
    <section id="devlime" className="py-24 bg-brand-dark/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center fade-section">
          <div className="inline-block px-4 py-1.5 rounded-full border border-brand-point/30 text-brand-point text-xs font-bold tracking-widest mb-6">
            SMART WORKPLACE
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            원격 업무의 마스터피스,<br />
            데브라임 (DevLime)
          </h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            인사 관리부터 정교한 프로젝트 스태핑까지, <br className="hidden md:block" />
            데이터로 연결되는 스마트 워크플레이스!
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((item, i) => (
              <div key={i} className="group glass p-8 rounded-3xl border-brand-point/10 hover:border-brand-point/40 transition-all duration-300">
                <div className="mb-6 inline-flex p-4 bg-brand-point/10 rounded-2xl text-brand-point group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="text-white font-bold text-2xl mb-2">{item.label}</div>
                <div className="text-gray-400 font-medium">{item.value}</div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onNavigate('devlime')}
            className="group inline-flex items-center space-x-2 px-10 py-4 bg-brand-point text-white rounded-full font-bold hover:bg-brand-point/80 transition-all shadow-lg shadow-brand-point/20"
          >
            <span>DevLime 상세 보기</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
        
        <div className="mt-20 fade-section">
            <div className="glass rounded-[3rem] overflow-hidden border-white/10 p-4">
                <img 
                    src="https://drive.google.com/thumbnail?id=1uQwBLQGz7F3SuMxBkRnxDphx21CgGVmQ&sz=w1500" 
                    alt="DevLime Smart Workspace" 
                    className="w-full h-96 object-cover rounded-[2.5rem]"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default DevLime;
