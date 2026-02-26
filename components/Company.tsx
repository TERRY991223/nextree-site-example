
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Company: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline();

    // 1. Company Title & Slogan Animation
    tl.fromTo('.company-header', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )
    // 2. Scroll Indicator Animation
    .fromTo('.scroll-indicator',
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      '-=0.2'
    );

    // 3. Vision Section Animation
    gsap.fromTo('.vision-text-col',
      { x: -50, opacity: 0 },
      { 
        x: 0, opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.vision-section',
          start: 'top 80%',
        }
      }
    );
    gsap.fromTo('.vision-img-col',
      { x: 50, opacity: 0 },
      { 
        x: 0, opacity: 1, duration: 1, ease: 'power2.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '.vision-section',
          start: 'top 80%',
        }
      }
    );

    // 4. History Section Animation (ScrollTrigger)
    gsap.fromTo('.history-left',
      { x: -30, opacity: 0 },
      { 
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.history-section',
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo('.history-item',
      { x: 20, opacity: 0 },
      { 
        x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.history-section',
          start: 'top 75%',
        }
      }
    );

    // 5. Nomadian Section Animation (Updated for full width)
    gsap.fromTo('.nomadian-content',
      { y: 50, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.nomadian-section',
          start: 'top 75%',
        }
      }
    );

    // 6. Contact & Location Animation (ScrollTrigger for each row)
    const locationRows = gsap.utils.toArray('.location-row');
    locationRows.forEach((row: any) => {
        gsap.fromTo(row.querySelector('.contact-map'),
          { x: -50, opacity: 0 },
          { 
            x: 0, opacity: 1, duration: 1, ease: 'power2.out',
            scrollTrigger: {
                trigger: row,
                start: 'top 75%',
            }
          }
        );
        
        gsap.fromTo(row.querySelector('.contact-info'), 
          { x: 50, opacity: 0 },
          { 
            x: 0, opacity: 1, duration: 1, ease: 'power2.out',
            delay: 0.2,
            scrollTrigger: {
                trigger: row,
                start: 'top 75%',
            }
          }
        );
    });

    // 7. Slogan Section Animation
    gsap.fromTo('.slogan-text',
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.slogan-section',
          start: 'top 80%',
        }
      }
    );
  }, []);

  const history = [
    { year: '2025', desc: 'VIZEND 7.0 출시' },
    { year: '2024', desc: 'VIZEND 구독 판매 / 플랫폼 상표명 변경' },
    { year: '2023', desc: 'NARA Platform 5.0 출시 프로젝트 적용 / 해외개발 기업 파트너사 (우즈베키스탄)' },
    { year: '2022', desc: 'NARA Platform 3.0 출시 프로젝트 적용' },
    { year: '2021', desc: '개발자 교육 시스템 도입' },
    { year: '2020', desc: '벤처기업등록 / 해외개발 오피스 (캐나다)' },
    { year: '2019', desc: '기업부설연구소 설립 / 상호 변경' },
    { year: '2014', desc: '넥스트리컨설팅(주) 설립 / NARA Platform 개발' },
  ];

  const locations = [
    {
      id: 'hq',
      mapLabel: 'Headquarters',
      overlayName: '(주)넥스트리',
      title: "한국 본사",
      // 텔레칩스 판교사옥 (Telechips Pangyo Building)
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3166.5298464!2d127.0872152!3d37.406608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca440bdc6ca8b%3A0x1c9143422b4705dc!2s7YTelOugiOydoCDtjJDqtZDsSaXyE!5e0!3m2!1sko!2skr!4v1709625000000!5m2!1sko!2skr",
      details: [
        { label: '회사명', value: '(주)넥스트리' },
        { label: '설립일', value: '2014년' },
        { label: '대표이사', value: '송태국' },
        { label: 'Address', value: '경기도 성남시 수정구 금토로80번길 27\n207~210호 (금토동, 텔레칩스)' },
      ]
    },
    {
      id: 'uz',
      mapLabel: 'Uzbekistan Office',
      overlayName: 'Nextree Uzbekistan',
      title: "우즈베키스탄 지사",
      // Tashkent, Nurafshon ko'chasi
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2995.676677940733!2d69.2435553!3d41.3375888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b68896d851d%3A0x7d6c412571253086!2sNurafshon%20Ko'chasi%2C%20Tashkent%2C%20Uzbekistan!5e0!3m2!1sen!2sus!4v1709624000000!5m2!1sen!2sus",
      details: [
        { label: '회사명', value: '노마디안' },
        { label: 'Address', value: "8685+JVC, Nurafshon ko'chasi,\nТоshkent, Uzbekistan" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark">
      
      {/* Hero Section with Full Background */}
      <section className="relative h-[55vh] md:h-[60vh] max-h-[600px] min-h-[500px] flex items-center justify-center overflow-hidden">
         {/* Background Image & Overlay */}
         <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-brand-dark/40 to-brand-dark z-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1706074793638-da28b90ea8ae?q=80&w=2370&auto=format&fit=crop" 
               alt="Company Background" 
               className="w-full h-full object-cover opacity-30 scale-105"
             />
         </div>

         {/* Content */}
         <div className="company-header relative z-20 text-center max-w-7xl px-6 pt-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 text-white/80 text-sm font-bold tracking-[0.2em] mb-8 backdrop-blur-sm">
                회사소개
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-white tracking-normal drop-shadow-2xl">
                About Nextree
            </h1>
            <div className="space-y-6">
                <p className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-main/80 to-brand-point/80 leading-tight pb-1 drop-shadow-lg">
                    Growing Together, Creating New Days
                </p>
                <p className="text-lg md:text-xl text-gray-200 font-medium drop-shadow-md">
                    기술로 연결되고 성장을 공유하는, 우리들의 더 나은 내일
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

      {/* Main Content Container Part 1 */}
      <div className="container mx-auto px-6 pt-20">
        
        {/* Vision Section */}
        <div className="vision-section max-w-[1440px] mx-auto mb-32 lg:mb-48">
            <div className="grid lg:grid-cols-2 shadow-2xl">
                {/* Left: Text Content with Brand Color Background */}
                <div className="vision-text-col bg-[#00346c] text-white p-12 md:p-20 flex flex-col justify-center relative overflow-hidden h-full">
                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-[60px]"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/10 to-transparent"></div>

                    <div className="relative z-10">
                        <span className="block text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-8 opacity-80">Vision</span>
                        
                        <div className="mb-6">
                            <h3 className="text-2xl md:text-3xl font-medium text-blue-200 leading-tight">
                                사람과 기술,<br/>
                                비즈니스를 연결하는
                            </h3>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] mb-12">
                            글로벌 파트너<br/>
                            <span className="opacity-90">NEXTREE</span>
                        </h2>
                        
                        <p className="text-lg md:text-xl font-medium leading-relaxed opacity-90 border-l-4 border-white/30 pl-6">
                            고도의 안정성과 무한한 확장성을 갖춘<br className="hidden xl:block"/>
                            시스템 엔지니어링으로 고객의 비즈니스 가치를 극대화하고,<br className="hidden xl:block"/>
                            함께 성장하는 내일을 만들어갑니다.
                        </p>
                    </div>
                </div>

                {/* Right: Vision Image */}
                <div className="vision-img-col relative h-[500px] lg:h-auto overflow-hidden group">
                     <img 
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
                        alt="Nextree Vision - Team Collaboration" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
            </div>
        </div>

        {/* History Section */}
        <div className="history-section max-w-[1440px] mx-auto mb-32 lg:mb-40">
            <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
                {/* Left: Since Graphic */}
                <div className="history-left md:col-span-4 lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left md:sticky md:top-32 h-fit">
                    <div>
                        <span className="block text-lg md:text-xl font-bold text-brand-main tracking-widest uppercase mb-4">Since</span>
                        <div className="text-[60px] md:text-[80px] lg:text-[100px] font-bold leading-none tracking-tighter text-white">
                            2014
                        </div>
                    </div>
                </div>

                {/* Right: Timeline List */}
                <div className="md:col-span-8 lg:col-span-8 border-l border-white/10 pl-8 md:pl-12 py-2 space-y-12">
                    {history.map((item, idx) => (
                        <div key={idx} className="history-item group">
                            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                                <div className="text-3xl sm:text-4xl font-bold text-brand-main opacity-60 group-hover:opacity-100 transition-opacity w-24 flex-shrink-0">
                                    {item.year}
                                </div>
                                <div className="text-lg text-gray-400 group-hover:text-white transition-colors leading-relaxed font-medium">
                                    {item.desc}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

      {/* Nomadian Section - Full Width Background */}
      <section className="nomadian-section relative py-32 lg:py-48 overflow-hidden mb-32 lg:mb-40">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" 
                alt="Nomadian Global Team" 
                className="w-full h-full object-cover transform scale-105"
              />
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark/80"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
              <div className="nomadian-content max-w-4xl mx-auto text-center">
                  <div className="flex justify-center mb-8">
                      <div className="w-48 md:w-64 opacity-90 drop-shadow-lg">
                          <svg width="100%" height="auto" viewBox="0 0 722 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_2008_2)">
                                  <mask id="mask0_2008_2" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="722" height="150">
                                      <path d="M722 0H0V150H722V0Z" fill="white"/>
                                  </mask>
                                  <g mask="url(#mask0_2008_2)">
                                      <path d="M139.91 124.884H113.376L101.978 72.5307C100.97 67.2075 96.2788 63.3295 90.8364 63.3295H11.343C7.95293 63.3295 4.7644 64.8112 2.60207 67.4087C0.439732 70.0063 -0.439862 73.3904 0.183184 76.7014L11.0315 138.567C12.2776 145.189 18.1049 149.982 24.8668 149.982C27.3956 149.982 29.448 147.933 29.448 145.427C29.448 142.921 27.3956 140.854 24.8668 140.854C22.5029 140.854 20.4688 139.189 20.0474 136.866L9.19902 75.0002C9.07075 74.36 9.254 73.7197 9.67547 73.2258C10.0969 72.7319 10.7017 72.4392 11.343 72.4392H90.8364C91.8809 72.4392 92.7788 73.1892 92.9804 74.2685L105.13 130.317C105.551 132.458 107.457 133.994 109.638 133.994H139.91C142.439 133.994 144.492 131.945 144.492 129.421C144.492 126.897 142.439 124.866 139.91 124.866V124.884Z" fill="white"/>
                                      <path d="M179.474 140.872H4.58122C2.05239 140.872 0 142.921 0 145.446C0 147.97 2.05239 150 4.58122 150H179.474C182.003 150 184.055 147.952 184.055 145.446C184.055 142.94 182.003 140.872 179.474 140.872Z" fill="white"/>
                                      <path d="M73.336 118.866C72.7679 118.866 72.1815 118.647 71.76 118.208C70.8988 117.348 70.8988 115.939 71.76 115.061L80.0429 106.848L71.7783 98.5978C70.9171 97.738 70.9171 96.3295 71.7783 95.4515C72.6579 94.5917 74.069 94.5917 74.9302 95.4515L84.7707 105.275C85.632 106.134 85.632 107.543 84.7707 108.421L74.8936 118.208C74.4538 118.628 73.8857 118.848 73.3176 118.848L73.336 118.866Z" fill="white"/>
                                      <path d="M40.1679 118.811C39.5999 118.811 39.0135 118.592 38.592 118.153L28.7515 108.33C27.8903 107.47 27.8903 106.061 28.7515 105.183L38.6286 95.397C39.5082 94.5373 40.9193 94.5373 41.7805 95.397C42.6418 96.2568 42.6418 97.6651 41.7805 98.5432L33.4977 106.757L41.7622 115.007C42.6235 115.866 42.6235 117.275 41.7622 118.153C41.3224 118.574 40.7543 118.793 40.1863 118.793L40.1679 118.811Z" fill="white"/>
                                      <path d="M48.9091 123.531C48.5792 123.531 48.231 123.458 47.9195 123.312C46.82 122.763 46.3619 121.428 46.9117 120.33L61.4799 91.0434C62.0297 89.9458 63.3674 89.5068 64.4669 90.0373C65.5664 90.5861 66.0245 91.9214 65.4748 93.019L50.9065 122.306C50.5217 123.092 49.7337 123.531 48.9091 123.531Z" fill="white"/>
                                      <path d="M66.3911 39.5676C65.1817 39.5676 63.9723 39.0371 63.166 38.031C59.0795 32.9456 51.2182 31.3908 43.3201 33.8237C41.6342 34.3542 39.8018 33.5676 39.0871 31.9578L39.0138 31.7932C38.1708 29.8908 39.2337 27.7322 41.2128 27.1103C47.8464 25.0615 54.5716 25.2627 60.124 27.4578C61.9016 28.1713 63.899 27.2932 64.5953 25.5005C66.721 19.9395 71.1373 14.8907 77.1295 11.3968C78.9254 10.3541 81.2526 11.0492 82.0956 12.9516L82.1689 13.098C82.8835 14.726 82.2055 16.5919 80.6662 17.4883C73.5378 21.6408 69.3964 28.4456 70.4043 34.8481C70.6975 36.6591 69.7263 38.47 68.0404 39.22C67.509 39.4578 66.9592 39.5676 66.3911 39.5676ZM63.4225 35.9274C63.4225 35.9274 63.4225 35.9273 63.4225 35.9456C63.4225 35.9456 63.4225 35.9456 63.4225 35.9274Z" fill="white"/>
                                      <path fillRule="evenodd" clipRule="evenodd" d="M153.507 140.872C162.89 110.872 159.921 76.0065 150.924 46.0797C143.575 46.4638 132.947 60.4577 125.58 71.9089C122.264 54.4211 127.23 41.7626 140.259 33.1101C130.015 32.8175 114.769 35.1772 106.119 42.5675C105.313 21.915 122.172 17.2138 138.224 20.1772C134.321 15.1651 128.952 10.1895 123.253 8.39677C134.871 0.585799 143.722 7.77482 148.175 17.7443C152.591 4.82969 163.256 -5.96299 177.696 3.73213C170.183 6.09189 163.165 13.3541 158.73 19.848C173.976 11.0309 193.987 9.38457 199.1 31.098C188.801 26.2504 173.463 28.0248 163.659 31.0065C178.521 35.9089 186.712 46.7931 188.178 64.537C181.544 57.9882 173.005 46.6467 159.72 44.5797C168.406 71.8906 175.717 118.135 169.798 140.872H153.526H153.507Z" fill="white"/>
                                      <path d="M235.493 98.963C233.569 101.048 232.616 104.176 232.616 108.384V140.853H220.796V108.018C220.796 100.115 223.087 94.5545 227.65 91.335C232.231 88.0972 238.681 86.4874 247.019 86.4874C255.357 86.4874 261.862 88.0972 266.425 91.335C270.988 94.5545 273.26 100.134 273.26 108.018V140.853H261.441V108.384C261.441 104.176 260.488 101.048 258.564 98.963C256.64 96.8777 252.81 95.835 247.093 95.835C241.375 95.835 237.417 96.8777 235.493 98.963Z" fill="white"/>
                                      <path d="M293.638 93.2012C298.787 88.7195 305.531 86.4695 313.868 86.4695C322.206 86.4695 329.005 88.7195 334.136 93.2012C339.267 97.6829 341.832 104.506 341.832 113.652C341.832 122.799 339.267 129.713 334.136 134.378C329.005 139.043 322.243 141.384 313.868 141.384C305.494 141.384 298.787 139.043 293.638 134.378C288.488 129.713 285.905 122.799 285.905 113.652C285.905 104.506 288.488 97.6829 293.638 93.2012ZM326.274 100.299C323.782 97.317 319.659 95.8353 313.942 95.8353C308.224 95.8353 303.991 97.3353 301.481 100.299C298.989 103.28 297.743 107.707 297.743 113.598C297.743 119.488 298.989 124.079 301.481 127.244C303.973 130.427 308.133 132 313.942 132C319.751 132 323.782 130.409 326.274 127.244C328.767 124.061 330.013 119.524 330.013 113.598C330.013 107.671 328.767 103.28 326.274 100.299Z" fill="white"/>
                                      <path d="M388.78 106.774C388.78 102.567 387.828 99.6951 385.885 98.1585C383.961 96.6219 381.176 95.8353 377.529 95.8353C373.882 95.8353 371.097 96.5122 369.173 97.8841C367.249 99.2561 366.296 102.219 366.296 106.774V140.854H354.476V106.39C354.476 98.4878 356.565 93.2012 360.762 90.5122C364.958 87.8231 370.272 86.4695 376.741 86.4695C385.464 86.4695 391.474 88.9756 394.736 94.0061C397.998 88.9756 404.027 86.4695 412.786 86.4695C419.2 86.4695 424.496 87.8231 428.674 90.5122C432.852 93.2012 434.941 98.5061 434.941 106.39V140.854H423.121V106.774C423.121 102.219 422.168 99.2561 420.244 97.8841C418.32 96.5305 415.535 95.8353 411.87 95.8353C408.205 95.8353 405.438 96.6036 403.514 98.1585C401.59 99.6951 400.637 102.567 400.637 106.774V140.854H388.817V106.774H388.78Z" fill="white"/>
                                      <path d="M486.525 137.14C482.329 140.012 476.868 141.439 470.143 141.439C462.96 141.439 457.261 140.012 453.082 137.14C448.886 134.268 446.797 130.317 446.797 125.286C446.797 119.542 449.198 115.225 453.999 112.335C458.8 109.445 465.8 107.981 474.981 107.945H486.507V105.786C486.507 102.951 485.353 100.591 483.044 98.6703C480.735 96.7679 476.868 95.8167 471.462 95.8167C466.496 95.8167 460.193 96.0362 452.551 96.4569V88.2252C458.928 87.0362 465.25 86.4508 471.517 86.4508C480.625 86.4508 487.368 88.152 491.748 91.5728C496.128 94.9752 498.327 99.9142 498.327 106.372V140.835H486.507V137.122L486.525 137.14ZM486.525 116.085H475.054C469.135 116.085 464.92 116.817 462.391 118.298C459.881 119.78 458.617 121.737 458.617 124.225C458.617 126.384 459.569 128.231 461.512 129.768C463.436 131.304 466.148 132.091 469.63 132.091C475.017 132.091 479.177 131.231 482.109 129.512C485.041 127.792 486.525 125.396 486.525 122.341V116.103V116.085Z" fill="white"/>
                                      <path d="M554.877 63.3291H566.697V114.146C566.697 123.292 564.131 130.116 559 134.616C553.869 139.097 547.107 141.347 538.733 141.347C530.358 141.347 523.652 139.116 518.502 134.616C513.353 130.134 510.769 123.311 510.769 114.146C510.769 104.982 513.151 98.0852 517.916 93.4205C522.68 88.7559 529.039 86.4144 537.01 86.4144C544.982 86.4144 551.194 88.262 554.877 91.9571V63.3108V63.3291ZM551.139 127.5C553.631 124.518 554.877 120.091 554.877 114.201C554.877 107.195 553.631 102.384 551.139 99.7498C548.647 97.1157 544.524 95.7986 538.806 95.7986C533.089 95.7986 528.856 97.3901 526.345 100.555C523.853 103.738 522.607 108.274 522.607 114.201C522.607 120.128 523.853 124.518 526.345 127.5C528.838 130.482 532.997 131.963 538.806 131.963C544.615 131.963 548.647 130.482 551.139 127.5Z" fill="white"/>
                                      <path d="M593.927 71.4511C593.927 73.7194 593.359 75.4389 592.205 76.6462C591.05 77.8535 589.145 78.4572 586.487 78.4572C583.83 78.4572 581.888 77.8535 580.733 76.6462C579.579 75.4389 578.993 73.7194 578.993 71.4511C578.993 69.1828 579.579 67.5547 580.733 66.4206C581.888 65.2864 583.812 64.7194 586.487 64.7194C589.163 64.7194 591.05 65.2864 592.205 66.4206C593.359 67.5547 593.927 69.2194 593.927 71.4511ZM580.55 87.0181V140.854H592.37V87.0181H580.55Z" fill="white"/>
                                      <path d="M643.57 137.14C639.373 140.012 633.912 141.439 627.187 141.439C620.004 141.439 614.305 140.012 610.127 137.14C605.93 134.268 603.841 130.317 603.841 125.286C603.841 119.542 606.242 115.225 611.043 112.335C615.844 109.445 622.844 107.981 632.025 107.945H643.551V105.786C643.551 102.951 642.397 100.591 640.088 98.6703C637.779 96.7679 633.912 95.8167 628.507 95.8167C623.54 95.8167 617.237 96.0362 609.595 96.4569V88.2252C615.972 87.0362 622.294 86.4508 628.561 86.4508C637.669 86.4508 644.412 88.152 648.792 91.5728C653.172 94.9752 655.371 99.9142 655.371 106.372V140.835H643.551V137.122L643.57 137.14ZM643.57 116.085H632.098C626.179 116.085 621.965 116.817 619.436 118.298C616.925 119.78 615.661 121.737 615.661 124.225C615.661 126.384 616.614 128.231 618.556 129.768C620.48 131.304 623.192 132.091 626.674 132.091C632.062 132.091 636.221 131.231 639.153 129.512C642.085 127.792 643.57 125.396 643.57 122.341V116.103V116.085Z" fill="white"/>
                                      <path d="M684.232 98.963C682.308 101.048 681.355 104.176 681.355 108.384V140.853H669.536V108.018C669.536 100.115 671.826 94.5545 676.389 91.335C680.971 88.0972 687.421 86.4874 695.759 86.4874C704.097 86.4874 710.602 88.0972 715.165 91.335C719.728 94.5545 722 100.134 722 108.018V140.853H710.18V108.384C710.18 104.176 709.228 101.048 707.303 98.963C705.379 96.8777 701.549 95.835 695.832 95.835C690.115 95.835 686.157 96.8777 684.232 98.963Z" fill="white"/>
                                  </g>
                              </g>
                              <defs>
                                  <clipPath id="clip0_2008_2">
                                      <rect width="722" height="150" fill="white"/>
                                  </clipPath>
                              </defs>
                          </svg>
                      </div>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white drop-shadow-xl">
                      두 개의 거점, 하나의 팀<br/>
                      <span className="text-brand-point">노마디안 (Nomadian)</span>
                  </h2>
                  <p className="text-xl md:text-xl text-gray-200 leading-relaxed mb-12 drop-shadow-md">
                      노마디안은 우즈베키스탄에 설립된 지사로 넥스트리의 글로벌 소프트웨어 비즈니스 거점으로서,
                      현지 기술 인프라와 결합하여 국경 없는 솔루션을 제공합니다.
                  </p>
                  
                  {/* Removed Tashkent & One Team grid as requested */}
              </div>
          </div>
      </section>

      {/* Main Content Container Part 2 */}
      <div className="container mx-auto px-6 pb-20">
        {/* Contact & Location Section */}
        <div className="contact-section max-w-[1440px] mx-auto space-y-32">
            {locations.map((loc, index) => (
                <div key={loc.id} className="location-row grid lg:grid-cols-5 gap-10 lg:gap-20 items-start">
                    
                    {/* Left Column: Map */}
                    <div className="contact-map lg:col-span-3 h-[400px] lg:h-[600px] w-full glass rounded-[2rem] overflow-hidden border-white/10 relative shadow-2xl">
                        <iframe 
                            src={loc.mapUrl}
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title={`${loc.mapLabel} Map`}
                            className="absolute inset-0 w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-500"
                        ></iframe>
                    </div>

                    {/* Right Column: Information */}
                    <div className="contact-info lg:col-span-2 flex flex-col h-full py-4">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16 leading-tight">
                            {loc.title}
                        </h2>
                        
                        <div className="space-y-8 text-lg">
                            {loc.details.map((detail, idx) => (
                                <div key={idx} className="grid grid-cols-[100px_1fr] md:grid-cols-[120px_1fr] gap-4 items-baseline border-b border-white/5 pb-4 last:border-0">
                                    <div className="text-gray-500 font-bold">{detail.label}</div>
                                    <div className="text-gray-200 font-medium leading-relaxed whitespace-pre-line">
                                        {detail.value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>

      {/* Slogan Section */}
      <section className="slogan-section py-40 relative overflow-hidden border-t border-white/5 bg-[#0f172a]">
          {/* Abstract Line Background */}
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M-200 600 C 300 100, 1100 100, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" />
                  <path d="M-200 600 C 300 150, 1100 150, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.9"/>
                  <path d="M-200 600 C 300 200, 1100 200, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.8"/>
                  <path d="M-200 600 C 300 250, 1100 250, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.7"/>
                  <path d="M-200 600 C 300 300, 1100 300, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.6"/>
                  <path d="M-200 600 C 300 350, 1100 350, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.5"/>
                  <path d="M-200 600 C 300 400, 1100 400, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.4"/>
                  <path d="M-200 600 C 300 450, 1100 450, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.3"/>
                  <path d="M-200 600 C 300 500, 1100 500, 1640 600" stroke="url(#line_gradient)" strokeWidth="1.5" opacity="0.2"/>
                  
                  <defs>
                      <linearGradient id="line_gradient" x1="720" y1="0" x2="720" y2="600" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#3B82F6" />
                          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
                      </linearGradient>
                  </defs>
              </svg>
          </div>
          
          {/* Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-main/10 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="container mx-auto px-6 relative z-10 text-center">
              <h2 className="slogan-text text-3xl md:text-4xl lg:text-5xl font-bold leading-relaxed text-white">
                  멈추지 않는 열정,<br/>
                  한계 없는 최고의 솔루션으로<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-main to-brand-point font-extrabold drop-shadow-lg">넥스트리의 확장</span>은 계속됩니다.
              </h2>
          </div>
      </section>
    </div>
  );
};

export default Company;
