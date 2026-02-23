
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getGuitarTutorResponse } from '../services/gemini';

const SUGGESTIONS = [
  "Como seguro o violão? 🎸",
  "O que são cordas? 🧵",
  "Ensina o Dó? ✨",
  "Violão molha? ☔",
  "Tocar Parabéns! 🎂"
];

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: 'Olá! 🎵 Eu sou o Professor de Violão! 🎸 Vamos fazer música? Escolha uma pergunta abaixo ou escreva para mim! ✨' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || isTyping) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setIsTyping(true);
    
    // Pequeno delay para parecer natural antes de chamar a API
    setTimeout(async () => {
        const response = await getGuitarTutorResponse(msg);
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'model', content: response }]);
    }, 500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-220px)] max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden border-[10px] border-purple-200 relative">
      
      {/* --- CABEÇALHO --- */}
      <div className="bg-purple-100 p-4 flex items-center gap-4 border-b-4 border-purple-200 z-10 shadow-sm">
        <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg shrink-0">
          <span className="text-3xl">👨‍🏫</span>
        </div>
        <div>
          <h2 className="font-black text-xl md:text-2xl text-purple-700 leading-none">Professor Musical</h2>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-3 h-3 rounded-full ${isTyping ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></div>
            <p className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              {isTyping ? 'Pensando...' : 'Online Agora'}
            </p>
          </div>
        </div>
      </div>

      {/* --- ÁREA DE MENSAGENS --- */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-[#F3F4F6] relative" ref={scrollRef}>
        {/* Padrão de fundo suave */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{backgroundImage: 'radial-gradient(#9333ea 1px, transparent 1px)', backgroundSize: '20px 20px'}}>
        </div>

        {messages.map((m, i) => {
          const isModel = m.role === 'model';
          return (
            <div key={i} className={`flex w-full ${isModel ? 'justify-start' : 'justify-end'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isModel ? 'flex-row' : 'flex-row-reverse'}`}>
                
                {/* Avatar Pequeno ao lado da mensagem */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 border-white shadow-sm mt-auto 
                  ${isModel ? 'bg-purple-500' : 'bg-blue-500'}`}>
                  <span className="text-lg">{isModel ? '👨‍🏫' : '🧒'}</span>
                </div>

                {/* Balão de Texto */}
                <div className={`p-5 rounded-[2rem] shadow-md text-lg md:text-xl font-bold leading-relaxed relative
                  ${isModel 
                    ? 'bg-white text-gray-700 rounded-bl-none border-2 border-purple-50' 
                    : 'bg-blue-500 text-white rounded-br-none shadow-blue-200'
                  }`}>
                  {m.content}
                </div>
              </div>
            </div>
          );
        })}

        {/* Animação de Digitando (Bolinhas) */}
        {isTyping && (
          <div className="flex w-full justify-start animate-in fade-in duration-300">
             <div className="flex max-w-[85%] gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center shrink-0 border-2 border-white shadow-sm mt-auto">
                  <span className="text-lg">👨‍🏫</span>
                </div>
                <div className="bg-white p-5 rounded-[2rem] rounded-bl-none shadow-md border-2 border-purple-50 flex items-center gap-2">
                   <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                   <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                   <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce"></div>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* --- ÁREA DE AÇÃO (Sugestões e Input) --- */}
      <div className="bg-white border-t-4 border-purple-100 flex flex-col">
        
        {/* Sugestões (Scroll Horizontal) */}
        <div className="px-4 py-3 bg-purple-50 flex gap-3 overflow-x-auto no-scrollbar pb-4 pt-4">
          {SUGGESTIONS.map((s, i) => (
            <button 
              key={i} 
              onClick={() => handleSend(s)}
              disabled={isTyping}
              className="bg-white hover:bg-purple-100 text-purple-600 border-2 border-purple-200 px-5 py-2 rounded-full text-sm md:text-base font-black transition-all shadow-sm hover:scale-105 active:scale-95 whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Barra de Input */}
        <div className="p-4 flex gap-3 items-center">
          <input 
            value={input} 
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            disabled={isTyping}
            placeholder="Digite aqui..."
            className="flex-1 px-6 py-4 rounded-full bg-gray-100 border-4 border-transparent focus:border-purple-300 focus:bg-white outline-none font-bold text-lg text-gray-700 placeholder:text-gray-400 transition-all shadow-inner disabled:opacity-70"
          />
          <button 
            onClick={() => handleSend()} 
            disabled={!input.trim() || isTyping}
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all transform 
              ${!input.trim() || isTyping 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed scale-90' 
                : 'bg-purple-600 text-white hover:bg-purple-500 hover:scale-110 active:scale-95'}`}
          >
            <span className="text-2xl md:text-3xl ml-1">🚀</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
