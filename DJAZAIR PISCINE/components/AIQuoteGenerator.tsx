import React, { useState } from 'react';
import { Wand2, Send, Loader2, Copy, Check } from 'lucide-react';
import { generateProjectBrief } from '../services/geminiService';

export const AIQuoteGenerator: React.FC = () => {
  const [input, setInput] = useState('');
  const [generatedBrief, setGeneratedBrief] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setGeneratedBrief('');
    try {
      const brief = await generateProjectBrief(input);
      setGeneratedBrief(brief);
    } catch (error) {
      setGeneratedBrief("Une erreur s'est produite. Veuillez vérifier votre connexion et réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedBrief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="ai-quote" className="py-24 bg-gradient-to-br from-brand-600 to-brand-800 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-sky-300 rounded-full mix-blend-overlay blur-2xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-sm rounded-xl mb-6">
            <Wand2 className="text-yellow-300 w-8 h-8 mr-3" />
            <h2 className="text-3xl font-bold text-white">Assistant Devis Intelligent</h2>
          </div>
          <p className="text-brand-50 text-lg max-w-2xl mx-auto">
            Décrivez votre projet de rêve avec vos propres mots. Notre IA le transformera en une demande technique précise que vous pourrez nous envoyer directement.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden md:flex">
          {/* Input Side */}
          <div className="p-8 md:w-1/2 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col">
            <label className="block text-gray-700 font-semibold mb-3">
              Décrivez votre piscine idéale :
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: Je voudrais une piscine rectangulaire de 8 mètres par 4, avec un escalier roman et un éclairage LED pour les soirées. Mon jardin est à Hydra."
              className="w-full flex-1 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none min-h-[200px] text-gray-800 placeholder-gray-400 bg-gray-50"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className={`mt-6 w-full py-3 px-6 rounded-xl flex items-center justify-center font-bold text-white transition-all ${
                loading || !input.trim() 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-brand-600 hover:bg-brand-700 hover:shadow-lg hover:scale-[1.02]'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Rédaction en cours...
                </>
              ) : (
                <>
                  Générer ma demande
                  <Wand2 className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </div>

          {/* Output Side */}
          <div className="p-8 md:w-1/2 bg-gray-50 flex flex-col">
            <label className="block text-gray-700 font-semibold mb-3 flex justify-between items-center">
              <span>Votre message formaté :</span>
              {generatedBrief && (
                <button 
                  onClick={copyToClipboard}
                  className="text-xs flex items-center text-brand-600 hover:text-brand-700 font-medium"
                >
                  {copied ? <Check size={14} className="mr-1"/> : <Copy size={14} className="mr-1"/>}
                  {copied ? 'Copié !' : 'Copier'}
                </button>
              )}
            </label>
            <div className={`flex-1 p-4 rounded-xl border border-gray-200 bg-white overflow-y-auto min-h-[200px] ${!generatedBrief ? 'flex items-center justify-center text-gray-400 italic' : 'text-gray-700 text-sm leading-relaxed whitespace-pre-wrap'}`}>
              {generatedBrief || "Le résultat apparaîtra ici..."}
            </div>
            {generatedBrief && (
              <a 
                href={`mailto:mrkadrisidali@gmail.com?subject=Demande de devis - Projet Piscine&body=${encodeURIComponent(generatedBrief)}`}
                className="mt-6 w-full py-3 px-6 rounded-xl flex items-center justify-center font-bold text-brand-700 bg-brand-100 hover:bg-brand-200 transition-colors border border-brand-200"
              >
                Envoyer par Email
                <Send className="ml-2 h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <p className="text-center text-brand-200/60 text-sm mt-6">Powered by Google Gemini</p>
      </div>
    </section>
  );
};