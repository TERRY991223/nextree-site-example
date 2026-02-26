
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Logo from './Logo';

interface ParticleIntroProps {
  onComplete: () => void;
}

const ParticleIntro: React.FC<ParticleIntroProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 200;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      color: string;
      angle: number;
      velocity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 2 + 1;
        this.density = Math.random() * 30 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.velocity = Math.random() * 2 + 0.5;
        this.color = Math.random() > 0.5 ? '#3B82F6' : '#EC4899';
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        this.angle += 0.01;
        this.x += Math.cos(this.angle) * this.velocity;
        this.y += Math.sin(this.angle) * this.velocity;

        if (this.x < 0 || this.x > canvas.width) this.velocity *= -1;
        if (this.y < 0 || this.y > canvas.height) this.velocity *= -1;
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(3, 7, 18, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    animate();

    // GSAP Sequence for Intro Logo and Fadeout
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.6,
          onComplete: onComplete
        });
      }
    });

    tl.fromTo(logoRef.current, 
      { opacity: 0, scale: 0.8, filter: 'blur(20px)' }, 
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }
    )
    .to(logoRef.current, 
      { opacity: 0, y: -40, filter: 'blur(10px)', duration: 0.8 }, 
      '+=0.4'
    );

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-brand-dark flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div ref={logoRef} className="relative z-10 w-64 md:w-[500px] pointer-events-none text-white">
        <Logo className="w-full h-auto" />
      </div>
    </div>
  );
};

export default ParticleIntro;
