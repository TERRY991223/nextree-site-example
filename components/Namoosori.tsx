
import React from 'react';
import { Youtube, Play, ExternalLink, BookText } from 'lucide-react';

const Namoosori: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-black border-t border-indigo-500/20">
        {/* Background Gradients/Glows - Adjusted for the new background color */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-purple-500/10 blur-[120px] pointer-events-none"></div>
        
        {/* Pattern overlay for texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="lg:w-1/2 fade-section text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold tracking-widest mb-6 border border-blue-400/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              TECH KNOWLEDGE HUB
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
              개발자의 미래를 설계하는<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">블로그, 유튜브 채널</span>
            </h2>
            
            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              우리는 단순한 강의를 넘어 실전 중심의 기술 생태계를 구축합니다.<br className="hidden md:block"/>
              MSA와 Java 아키텍처의 정수를 경험하고, 앞서가는 개발자 커뮤니티에 합류하여 함께 스케일업하세요.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="https://www.youtube.com/@namoosori" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group inline-flex items-center space-x-3 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-900/50 hover:scale-105 w-full sm:w-auto justify-center"
                >
                  <Youtube className="w-5 h-5 fill-current" />
                  <span>나무소리 유튜브</span>
                  <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                </a>

                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group inline-flex items-center space-x-3 px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold transition-all border border-white/20 hover:scale-105 w-full sm:w-auto justify-center backdrop-blur-sm"
                >
                  <BookText className="w-5 h-5" />
                  <span>기술 블로그</span>
                  <ExternalLink className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
          </div>

          {/* Right Content - Video Thumbnail Card */}
          <div className="lg:w-1/2 w-full fade-section">
            <a 
                href="https://www.youtube.com/@namoosori" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block group relative rounded-[2rem] overflow-hidden aspect-video border border-white/20 shadow-2xl shadow-indigo-900/50 transform transition-transform hover:-translate-y-2"
            >
                {/* Thumbnail Image */}
                <img 
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop" 
                    alt="Namoosori Tech Channel" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-indigo-950/40 group-hover:bg-indigo-900/30 transition-colors"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90"></div>

                {/* Play Button (Center) */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-blue-600/90 text-white flex items-center justify-center backdrop-blur-sm shadow-[0_0_30px_rgba(37,99,235,0.6)] group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 ml-1 fill-white" />
                    </div>
                </div>

            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Namoosori;
