
import React from 'react';

const Partners: React.FC = () => {
  const logos = [
    'Logo 1', 'Logo 2', 'Logo 3', 'Logo 4', 'Logo 5', 'Logo 6', 'Logo 7', 'Logo 8'
  ];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center fade-section">
        <h2 className="text-3xl md:text-4xl font-bold">전략적 파트너십을 통해 더 나은 가치를 창출합니다.</h2>
      </div>

      <div className="relative">
        {/* Rolling Banner 1 */}
        <div className="flex space-x-12 animate-marquee mb-8">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex-shrink-0 w-48 h-24 glass rounded-2xl flex items-center justify-center font-bold text-gray-500 hover:text-white transition-colors">
              {logo}
            </div>
          ))}
        </div>

        {/* Rolling Banner 2 */}
        <div className="flex space-x-12 animate-marquee-reverse">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex-shrink-0 w-48 h-24 glass rounded-2xl flex items-center justify-center font-bold text-gray-500 hover:text-white transition-colors">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
