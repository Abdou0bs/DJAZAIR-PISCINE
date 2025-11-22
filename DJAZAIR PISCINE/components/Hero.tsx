import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of the fixed navbar (h-20)
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="hero" className="relative pt-20 lg:pt-24 min-h-screen flex items-center overflow-hidden scroll-mt-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Luxury Swimming Pool in Algiers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-800/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-0">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-brand-50 text-sm font-medium tracking-wide uppercase">
              Birtouta – Alger
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Une réalisation <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sky-100">
              d’exception
            </span> <br/>
            au cœur d’Alger
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-lg">
            Transformez votre extérieur en un espace de luxe et de détente. 
            Design élégant, matériaux haut de gamme et finition premium garantie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services"
              onClick={(e) => handleScroll(e, 'services')}
              className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-brand-900 bg-white hover:bg-brand-50 transition-all shadow-lg hover:scale-105 transform cursor-pointer"
            >
              Nos Services
              <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
            </a>
            <a 
              href="#contact"
              onClick={(e) => handleScroll(e, 'contact')}
              className="inline-flex justify-center items-center px-8 py-4 border-2 border-white/30 backdrop-blur-sm text-base font-bold rounded-lg text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              Nous Contacter
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-sky-400 h-5 w-5" />
              <span>Garantie et durabilité</span>
            </div>
             <div className="flex items-center gap-2">
              <ShieldCheck className="text-sky-400 h-5 w-5" />
              <span>Finitions haut de gamme</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
