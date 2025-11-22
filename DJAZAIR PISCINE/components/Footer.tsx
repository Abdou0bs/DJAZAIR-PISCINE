import React from 'react';
import { Facebook, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobpDoz7StcQy40FEgsHP6aYBtGGo3lEfjpQ&s" alt="Logo" className="h-full w-full object-cover" />
              </div>
              <span className="text-2xl font-bold">Djazair Piscine</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Transformez votre extérieur en un espace de luxe. Spécialiste de la construction et rénovation de piscines à Alger.
            </p>
            <a 
              href="https://www.facebook.com/share/1bJ2Ye4QWj/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors"
            >
              <Facebook size={20} />
              <span>Suivez-nous sur Facebook</span>
            </a>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Contactez-nous</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:0549137226" className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors group">
                  <Phone className="h-5 w-5 text-brand-500 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block text-white font-medium">0549 13 72 26</span>
                    <span className="text-sm text-gray-500">Service client</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:mrkadrisidali@gmail.com" className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors group">
                  <Mail className="h-5 w-5 text-brand-500 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block text-white font-medium">mrkadrisidali@gmail.com</span>
                    <span className="text-sm text-gray-500">Demande de devis</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300 group">
                <MapPin className="h-5 w-5 text-brand-500 mt-1" />
                <div>
                  <span className="block text-white font-medium">Birtouta, Alger</span>
                  <span className="text-sm text-gray-500">Algérie</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Action */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
             <h3 className="text-white font-bold text-lg mb-2">Prêt à plonger ?</h3>
             <p className="text-gray-400 text-sm mb-4">
               Contactez-nous dès maintenant pour un devis gratuit et profitez de l'expertise Djazair Piscine.
             </p>
             <a 
               href="tel:0549137226" 
               className="block w-full bg-brand-600 hover:bg-brand-700 text-white text-center font-bold py-3 rounded-lg transition-colors"
             >
               Appeler le 0549 13 72 26
             </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Djazair Piscine. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};