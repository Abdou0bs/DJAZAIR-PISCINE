import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { sendMessageToGemini, ChatMessage } from '../services/geminiService';

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Bonjour ! Bienvenue chez Djazair Piscine 🇩🇿. Je suis là pour vous aider à réaliser votre projet de piscine. Une question ?' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Filter history to only send strict context if needed, 
      // but usually sending the conversation flow is best.
      // We exclude the very last user message from history passed to API 
      // because sendMessage takes the new message as argument.
      const historyForApi = messages.map(m => ({ role: m.role, text: m.text }));
      
      const responseText = await sendMessageToGemini(userMsg, historyForApi);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} fixed bottom-6 right-6 z-50 transition-all duration-300 shadow-2xl hover:scale-110 group`}
        aria-label="Ouvrir le chat"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-brand-400 rounded-full animate-ping opacity-25"></div>
          <div className="relative bg-white rounded-full p-1 border-2 border-brand-500 h-16 w-16 overflow-hidden flex items-center justify-center">
             <img 
               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobpDoz7StcQy40FEgsHP6aYBtGGo3lEfjpQ&s" 
               alt="Chat" 
               className="h-full w-full object-cover rounded-full"
             />
          </div>
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm border border-white">
            1
          </div>
        </div>
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 z-50 w-[90vw] sm:w-[380px] bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 origin-bottom-right border border-gray-100 overflow-hidden ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'}`} style={{ maxHeight: '600px', height: '80vh' }}>
        
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-500 p-4 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-full h-10 w-10 border border-brand-300 flex items-center justify-center overflow-hidden">
               <img 
                 src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobpDoz7StcQy40FEgsHP6aYBtGGo3lEfjpQ&s" 
                 alt="Logo" 
                 className="h-full w-full object-cover"
               />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg leading-tight">Djazair Piscine</h3>
              <p className="text-brand-100 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                En ligne maintenant
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 scrollbar-thin scrollbar-thumb-gray-300">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'model' && (
                <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center mr-2 shrink-0 mt-1">
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobpDoz7StcQy40FEgsHP6aYBtGGo3lEfjpQ&s" 
                    alt="Bot" 
                    className="h-6 w-6 rounded-full object-cover opacity-80"
                  />
                </div>
              )}
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-brand-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-700 border border-gray-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center mr-2 shrink-0">
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSobpDoz7StcQy40FEgsHP6aYBtGGo3lEfjpQ&s" 
                    alt="Bot" 
                    className="h-6 w-6 rounded-full object-cover opacity-80"
                  />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 shrink-0">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-brand-500/50 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Posez votre question..."
              className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={`p-2 rounded-full transition-colors ${
                isLoading || !input.trim() 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'bg-brand-600 text-white hover:bg-brand-700 shadow-md'
              }`}
            >
              {isLoading ? <Loader2 size={18} className="animate-spin"/> : <Send size={18} className="ml-0.5"/>}
            </button>
          </div>
          <div className="text-center mt-2">
             <span className="text-[10px] text-gray-400">Powered by Gemini AI</span>
          </div>
        </div>
      </div>
    </>
  );
};
