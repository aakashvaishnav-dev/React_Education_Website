import { Swiper, SwiperSlide } from "swiper/react";
// 1. EffectFade को यहाँ import किया गया है
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import heroData from "./HeroData";

export default function Hero() {
  return (
    <>
      {/* 2026 Trend Animations: इन एनिमेसन्स को बिना tailwind.config के चलाने के लिए यहाँ एक छोटा style टैग ऐड कर दिया है */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes softZoom {
          from { transform: scale(1.02); }
          to { transform: scale(1.08); }
        }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-soft-zoom { animation: softZoom 20s ease-in-out infinite alternate; }
      `}</style>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect={'fade'} 
        navigation={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="hero-swiper h-[80vh] sm:h-[90vh] w-full bg-slate-950"
      >
        {heroData.map((hero) => (
          <SwiperSlide key={hero.id} className="overflow-hidden">
            <section className="relative w-full h-full flex items-center justify-center py-12 md:py-20">
              
              {/* Background Image Layer with Zoom Effect */}
              <div 
                className="absolute inset-0 bg-cover bg-center animate-soft-zoom"
                style={{ backgroundImage: `url(${hero.image})` }}
              />
              
              {/* Modern Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-transparent max-md:bg-slate-950/90" />

              {/* Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-center">
                <div className="max-w-3xl text-left">
                  
                  {/* Badge */}
                  <span 
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6 backdrop-blur-md opacity-0 animate-fade-up"
                    style={{ animationDelay: '100ms' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Next-Gen Learning Platform
                  </span>

                  {/* Responsive Heading */}
                  <h1 
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight opacity-0 animate-fade-up"
                    style={{ animationDelay: '300ms' }}
                  >
                    {hero.title.split(' ').map((word, i) => 
                      i === 1 || i === 2 ? (
                        <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                          {word}{' '}
                        </span>
                      ) : word + ' '
                    )}
                  </h1>

                  {/* Subtitle */}
                  <p 
                    className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-xl font-normal leading-relaxed opacity-0 animate-fade-up"
                    style={{ animationDelay: '500ms' }}
                  >
                    {hero.subtitle}
                  </p>

                  {/* Buttons Group (Responsive Stack for Mobile) */}
                  <div 
                    className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 opacity-0 animate-fade-up"
                    style={{ animationDelay: '700ms' }}
                  >
                    {/* Primary Button */}
                    <button className="group relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-8 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-500/30 active:translate-y-0 cursor-pointer">
                      {hero.button1}
                      <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>

                    {/* Secondary Button */}
                    <button className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
                      {hero.button2}
                    </button>
                  </div>

                </div>
              </div>

            </section>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}