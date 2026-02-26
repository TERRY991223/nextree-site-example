
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 0. Scroll Indicator Animation
    gsap.fromTo('.scroll-indicator',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut' }
    );

    // 1. Central Sphere Animation (Subtle rotation and pulse)
    gsap.to('.hero-sphere-core', {
      rotate: 360,
      duration: 40,
      repeat: -1,
      ease: 'none'
    });

    gsap.to('.hero-sphere-core', {
      scale: 1.05,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // 2. Satellite Animations (Orbiting along ellipses)
    const orbits = [
      { id: '.sat-1', rx: 270, ry: 90, speed: 8, startAngle: 0, rotateZ: 30 },
      { id: '.sat-2', rx: 330, ry: 120, speed: 12, startAngle: 120, rotateZ: -20 },
      { id: '.sat-3', rx: 240, ry: 150, speed: 10, startAngle: 240, rotateZ: 70 }
    ];

    orbits.forEach((orbit) => {
      const sat = containerRef.current?.querySelector(orbit.id);
      if (!sat) return;

      const obj = { angle: orbit.startAngle };
      gsap.to(obj, {
        angle: orbit.startAngle + 360,
        duration: orbit.speed,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          const rad = (obj.angle * Math.PI) / 180;
          // Calculate x, y on ellipse
          const x = orbit.rx * Math.cos(rad);
          const y = orbit.ry * Math.sin(rad);
          
          // Perspective effect based on Y position (simulating Z depth)
          const scale = gsap.utils.mapRange(-orbit.ry, orbit.ry, 0.5, 1.2, y);
          const opacity = gsap.utils.mapRange(-orbit.ry, orbit.ry, 0.2, 1, y);
          const zIndex = y > 0 ? 30 : 10;

          gsap.set(sat, {
            x: x,
            y: y,
            scale: scale,
            opacity: opacity,
            zIndex: zIndex
          });
        }
      });
    });

    // Subtle floating of the whole orbital system
    gsap.to('.orbital-system', {
      y: '+=20',
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

  }, []);

  return (
    <section className="relative h-[90vh] max-h-[800px] min-h-[600px] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-main/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-point/10 rounded-full blur-[150px] animate-pulse delay-700"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl fade-section">
          <p className="text-brand-main font-bold tracking-widest uppercase mb-8 text-lg md:text-xl">
            Engineered for Growth
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-12 break-keep">
            <span className="block mb-3 md:mb-5">확신을 설계하고,</span>
            가치를 실현하는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-main to-brand-point inline-block">넥스트리</span>
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-xl leading-relaxed mb-10">
            다양한 도메인에서 쌓아온 실전 경험을 바탕으로, <br />
            고도의 안정성과 무한한 확장성을 동시에 갖춘 시스템 엔지니어링을 제공합니다.
          </p>

        </div>
      </div>

      {/* Orbital Wireframe Visual Area */}
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:flex items-center justify-center pointer-events-none">
        <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
          
          <div className="orbital-system relative w-full h-full flex items-center justify-center scale-90 xl:scale-110">
            
            {/* Central Wireframe Sphere */}
            <div className="hero-sphere-core relative z-20 w-96 h-96 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_25px_rgba(236,72,153,0.6)]">
                    <defs>
                        <radialGradient id="sphereGrad" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#EC4899" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="80" fill="url(#sphereGrad)" />
                    <g fill="none" stroke="#EC4899" strokeWidth="0.5" strokeOpacity="0.7">
                        {[20, 40, 60, 80, 100, 120, 140, 160, 180].map((y, i) => {
                            const r = Math.sqrt(Math.pow(80, 2) - Math.pow(y - 100, 2));
                            return <ellipse key={i} cx="100" cy={y} rx={r} ry={r * 0.3} />;
                        })}
                        {[0, 30, 60, 90, 120, 150].map((deg, i) => (
                            <ellipse key={i} cx="100" cy="100" rx={80} ry={80} transform={`rotate(${deg}, 100, 100) scale(0.3, 1) translate(${(100/0.3)-100}, 0)`} />
                        ))}
                        <circle cx="100" cy="100" r="80" />
                    </g>
                </svg>
            </div>

            {/* Orbital Rings */}
            <div className="absolute inset-0 flex items-center justify-center opacity-25">
                <div className="absolute w-[600px] h-[200px] border border-white/40 rounded-[100%] rotate-[30deg]"></div>
                <div className="absolute w-[720px] h-[260px] border border-white/30 rounded-[100%] rotate-[-20deg]"></div>
                <div className="absolute w-[540px] h-[340px] border border-white/30 rounded-[100%] rotate-[70deg]"></div>
            </div>

            {/* Satellites */}
            <div className="sat-1 absolute w-5 h-5 rounded-full bg-brand-main shadow-[0_0_20px_#3B82F6]">
                <div className="absolute inset-0 bg-white/40 rounded-full animate-ping"></div>
            </div>
            <div className="sat-2 absolute w-4 h-4 rounded-full bg-brand-point shadow-[0_0_15px_#EC4899]">
                <div className="absolute inset-0 bg-white/40 rounded-full animate-pulse"></div>
            </div>
            <div className="sat-3 absolute w-6 h-6 rounded-full bg-white shadow-[0_0_25px_white]">
                <div className="absolute inset-0 bg-brand-main/50 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white/50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
              <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
      </div>
    </section>
  );
};

export default Hero;
