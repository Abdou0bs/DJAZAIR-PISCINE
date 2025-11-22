import React from 'react';
import { Hammer, Droplets, Palette, Clock } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Construction de Piscines",
      description: "Des piscines sur-mesure, du design moderne aux formes classiques. Nous utilisons des matériaux haut de gamme pour garantir une structure solide et durable.",
      icon: <Hammer className="w-8 h-8 text-brand-500" />,
      image: "https://images.unsplash.com/photo-1562778612-e1e0cda9915c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Rénovation Complète",
      description: "Redonnez vie à votre ancienne piscine. Remplacement de liner, modernisation des équipements, et remise aux normes pour un été 2026 parfait.",
      icon: <Palette className="w-8 h-8 text-brand-500" />,
      image: "https://bellepiscine.net/wp-content/uploads/2021/03/ouv-renovation.jpg"
    },
    {
      title: "Entretien & Maintenance",
      description: "Profitez de votre baignade, nous nous occupons du reste. Traitement de l'eau, nettoyage et maintenance des pompes et filtres.",
      icon: <Droplets className="w-8 h-8 text-brand-500" />,
      image: "https://s36476.pcdn.co/wp-content/uploads/2021/05/istockphoto-682912700-612x612-1.jpg"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Nos Expertises</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Spécialiste de l'excellence à Alger
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Notre équipe passionnée transforme votre jardin en destination de rêve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <div className="h-48 overflow-hidden relative group">
                <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md">
                  {service.icon}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="mt-6 pt-6 border-t border-gray-100">
                   <a href="#contact" className="text-brand-600 font-semibold hover:text-brand-800 flex items-center group">
                     En savoir plus 
                     <span className="transform transition-transform group-hover:translate-x-1 ml-2">→</span>
                   </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};