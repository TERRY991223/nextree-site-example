
import React from 'react';
import { Mail, Download, Rocket, Building2 } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Inquiry */}
          <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border-brand-main/20 relative overflow-hidden group fade-section">
            {/* Background Decor */}
            <div className="absolute -right-6 -bottom-6 text-brand-main/5 group-hover:text-brand-main/10 transition-colors duration-500 transform group-hover:scale-110 group-hover:-rotate-12">
                <Rocket className="w-64 h-64" strokeWidth={1} />
            </div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-main/10 rounded-full blur-[80px] group-hover:bg-brand-main/20 transition-all"></div>
            
            <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">넥스트리의 솔루션이<br />필요하신가요?</h3>
                <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed max-w-sm text-sm md:text-base">
                MSA 전문 역량을 바탕으로 컨설팅을 통해<br />최적의 방향을 제시해드립니다.
                </p>
                <button className="flex items-center space-x-3 px-6 py-3 md:px-8 md:py-4 bg-brand-main text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-brand-main/20 text-sm md:text-base">
                <Mail className="w-5 h-5" />
                <span>비즈니스 문의</span>
                </button>
            </div>
          </div>

          {/* Download */}
          <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border-brand-point/20 relative overflow-hidden group fade-section">
            {/* Background Decor */}
            <div className="absolute -right-6 -bottom-6 text-brand-point/5 group-hover:text-brand-point/10 transition-colors duration-500 transform group-hover:scale-110">
                <Building2 className="w-64 h-64" strokeWidth={1} />
            </div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-point/10 rounded-full blur-[80px] group-hover:bg-brand-point/20 transition-all"></div>
            
            <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">넥스트리가 어떤 회사인지<br />궁금하신가요?</h3>
                <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed max-w-sm text-sm md:text-base">
                넥스트리의 기업 가치와 포트폴리오를 담은<br />회사소개서를 확인해보세요.
                </p>
                <button className="flex items-center space-x-3 px-6 py-3 md:px-8 md:py-4 bg-brand-point text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-brand-point/20 text-sm md:text-base">
                <Download className="w-5 h-5" />
                <span>회사소개서 다운로드</span>
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
