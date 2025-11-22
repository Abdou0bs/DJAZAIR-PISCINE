import React from 'react';
import { Clock, Leaf, Award, CheckCircle, MapPin } from 'lucide-react';

export const Engagements: React.FC = () => {
  const engagements = [
    {
      icon: <Award className="h-8 w-8 text-brand-600" />,
      title: "Qualité Supérieure",
      text: "Matériaux haut de gamme et finitions premium garanties pour une durabilité exceptionnelle."
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-500" />,
      title: "Éco-Responsable",
      text: "Construction respectueuse de l'environnement avec des équipements économes en énergie."
    },
    {
      icon: <Clock className="h-8 w-8 text-orange-500" />,
      title: "Respect des Délais",
      text: "Planification rigoureuse pour que vous puissiez profiter de votre piscine à temps."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-blue-500" />,
      title: "Garantie Totale",
      text: "Une tranquillité d'esprit totale grâce à nos assurances et notre suivi après-vente."
    }
  ];

  return (
    <section id="commitments" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nos engagements pour <br/>
              <span className="text-brand-600">votre satisfaction</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Chez Djazair Piscine, nous ne construisons pas seulement des piscines, nous créons des espaces de vie et de bonheur. Notre équipe de confiance est à vos côtés de la première esquisse au premier plongeon.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {engagements.map((item, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <div className="p-3 bg-gray-50 rounded-lg mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-brand-50 rounded-xl border border-brand-100 inline-block">
               <div className="flex items-center gap-3 text-brand-800 font-medium">
                  <MapPin className="h-5 w-5" />
                  <span>Intervention rapide sur Alger et environs (Birtouta)</span>
               </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-brand-200 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFfr0_CfEwDQJQ95kCZx600KG4NovgAEleIw&s" 
              alt="Pool construction detail" 
              className="relative rounded-3xl shadow-2xl w-full h-auto object-cover z-10"
            />
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden sm:block">
              <p className="text-brand-600 font-bold text-lg mb-1">Été 2026</p>
              <p className="text-gray-600 text-sm">Préparez votre saison dès maintenant avec nos experts.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};