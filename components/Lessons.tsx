import React, { useState, useEffect } from 'react';
import { Lesson } from '../types';

// ==================================================================================
// 📸 ESTAMPA DAS AULAS (CAPA PADRÃO)
// Substitua o link abaixo pelo link da imagem do seu personagem (menino com violão verde)
// ==================================================================================
const LESSON_COVER = "https://images.unsplash.com/photo-1607434472257-d9f8e57a643d?q=80&w=600&auto=format&fit=crop"; 

// ==================================================================================
// 📝 ÁREA DE EDIÇÃO DAS AULAS
// Edite a lista abaixo. Troque os links de exemplo pelos seus links do YouTube!
// ==================================================================================
const INITIAL_LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Aula 1: Ritmo da Fazendinha',
    thumbnail: LESSON_COVER,
    
    // 🔴 WISTIA CONFIGURADO
    videoUrl: 'e0z95af04s', // ID do Wistia
    provider: 'wistia',     // Define que é Wistia
    
    level: 'Iniciante',
    duration: '5 min'
  },
  {
    id: '2',
    title: 'Aula 2: Nomes das Cordas',
    thumbnail: LESSON_COVER,
    
    // 🔴 WISTIA CONFIGURADO
    videoUrl: 'eyxcvedals',
    provider: 'wistia',
    
    level: 'Iniciante',
    duration: '7 min'
  },
  {
    id: '3',
    title: 'Aula 3: O Primeiro Acorde',
    thumbnail: LESSON_COVER,
    
    // 🔴 WISTIA CONFIGURADO
    videoUrl: 'kzs23ooiud',
    provider: 'wistia',
    
    level: 'Iniciante',
    duration: '6 min'
  },
  {
    id: '4',
    title: 'Aula 4: Ritmo de Batida',
    thumbnail: LESSON_COVER,
    
    // 🔴 WISTIA CONFIGURADO
    videoUrl: 'n2q660zblq',
    provider: 'wistia',
    
    level: 'Iniciante',
    duration: '8 min'
  },
  {
    id: '5',
    title: 'Aula 5: Minha Primeira Música',
    thumbnail: LESSON_COVER,
    
    // 🔴 WISTIA CONFIGURADO
    videoUrl: 'q0iu0bquo9',
    provider: 'wistia',
    
    level: 'Iniciante',
    duration: '10 min'
  }
];

const Lessons: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
  }, [selectedLesson]);

  // Carrega scripts do Wistia quando necessário
  useEffect(() => {
    if (selectedLesson?.provider === 'wistia' && isPlaying) {
      const mediaId = selectedLesson.videoUrl;
      
      // Script Principal do Player
      if (!document.querySelector('script[src*="fast.wistia.com/player.js"]')) {
        const script = document.createElement('script');
        script.src = "https://fast.wistia.com/player.js";
        script.async = true;
        document.body.appendChild(script);
      }

      // Script Específico do Vídeo (Embed)
      const specificScriptUrl = `https://fast.wistia.com/embed/${mediaId}.js`;
      if (!document.querySelector(`script[src="${specificScriptUrl}"]`)) {
        const script = document.createElement('script');
        script.src = specificScriptUrl;
        script.async = true;
        script.type = "module";
        document.body.appendChild(script);
      }
    }
  }, [selectedLesson, isPlaying]);

  const toggleComplete = (id: string) => {
    setLessons(prev => prev.map(l => l.id === id ? { ...l, completed: !l.completed } : l));
  };

  const completedCount = lessons.filter(l => l.completed).length;

  if (selectedLesson) {
    const isWistia = selectedLesson.provider === 'wistia';
    
    // FUNÇÃO MELHORADA PARA DETECTAR ID DO YOUTUBE
    const getYouTubeId = (url: string) => {
      if (!url) return null;
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
      const match = url.match(regExp);
      return (match && match[2].length === 11) ? match[2] : null;
    };

    const youtubeId = !isWistia ? getYouTubeId(selectedLesson.videoUrl) : null;

    return (
      <div className="animate-in fade-in zoom-in duration-300">
        <button 
          onClick={() => setSelectedLesson(null)}
          className="mb-6 flex items-center gap-2 text-orange-600 font-black bg-white px-8 py-4 rounded-full shadow-lg border-4 border-orange-100 hover:scale-105 transition-transform"
        >
          <span className="text-2xl">🔙</span> Voltar para a Lista
        </button>

        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-orange-100">
          <div className="p-6 bg-orange-50 border-b-4 border-orange-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-800 uppercase tracking-tight text-center sm:text-left">
              {selectedLesson.title}
            </h2>
            <button 
              onClick={() => toggleComplete(selectedLesson.id)}
              className={`px-6 py-2 rounded-full font-black text-white transition-colors whitespace-nowrap shadow-md ${selectedLesson.completed ? 'bg-green-500' : 'bg-gray-400'}`}
            >
              {selectedLesson.completed ? '✅ CONCLUÍDA' : 'CONCLUIR AULA'}
            </button>
          </div>
          
          <div className="aspect-video w-full bg-black relative group">
            {!isPlaying ? (
               <button 
                 onClick={() => setIsPlaying(true)}
                 className="absolute inset-0 w-full h-full block cursor-pointer z-10"
               >
                 <img 
                   src={selectedLesson.thumbnail} 
                   alt="Capa da Aula" 
                   className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                 />
                 <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center">
                   <div className="w-24 h-24 sm:w-32 sm:h-32 bg-orange-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.6)] animate-pulse hover:scale-110 transition-transform duration-300 border-4 border-white">
                     <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white ml-2" fill="currentColor" viewBox="0 0 24 24">
                       <path d="M8 5v14l11-7z" />
                     </svg>
                   </div>
                   <p className="mt-6 text-white font-black text-xl sm:text-2xl drop-shadow-md uppercase tracking-wider animate-bounce">
                     Assistir Agora! 🎸
                   </p>
                 </div>
               </button>
            ) : (
               isWistia ? (
                 <>
                    {/* Estilo específico para o Wistia não ficar piscando antes de carregar */}
                    <style>{`
                      wistia-player[media-id='${selectedLesson.videoUrl}']:not(:defined) {
                        background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${selectedLesson.videoUrl}/swatch');
                        display: block;
                        filter: blur(5px);
                        padding-top: 56.25%;
                      }
                    `}</style>
                    <wistia-player media-id={selectedLesson.videoUrl} aspect="1.7777777777777777"></wistia-player>
                 </>
               ) : youtubeId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                    title={selectedLesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
               ) : (
                  <div className="w-full h-full flex items-center justify-center bg-black text-white p-10 text-center">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Ops! Vídeo não carregou.</h3>
                      <p>Verifique se o link do YouTube está correto.</p>
                      <p className="text-sm mt-4 text-gray-400 break-all">{selectedLesson.videoUrl}</p>
                    </div>
                  </div>
               )
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-orange-100 p-10 rounded-[4rem] mb-12 border-4 border-dashed border-orange-300 text-center md:text-left relative overflow-hidden">
        <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
            <h2 className="text-4xl font-black text-orange-600">Minhas Aulas 🎬</h2>
            <span className="bg-orange-500 text-white px-6 py-2 rounded-full font-black shadow-lg">
                {completedCount}/{lessons.length} CONCLUÍDAS
            </span>
            </div>
            <div className="w-full bg-white h-8 rounded-full overflow-hidden border-4 border-orange-200">
            <div 
                className="h-full bg-gradient-to-r from-orange-400 to-yellow-400 transition-all duration-1000 relative" 
                style={{ width: `${(completedCount / lessons.length) * 100}%` }}
            >
                <div className="absolute top-0 bottom-0 right-0 w-full animate-shimmer bg-white/20 skew-x-12"></div>
            </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {lessons.map((lesson) => (
          <div 
            key={lesson.id}
            className={`bg-white rounded-[3rem] overflow-hidden shadow-xl border-8 transition-all cursor-pointer transform hover:-translate-y-2 group ${lesson.completed ? 'border-green-200 shadow-green-100' : 'border-white hover:border-orange-200'}`}
            onClick={() => setSelectedLesson(lesson)}
          >
            <div className="relative h-56 overflow-hidden">
              {/* Imagem de Capa */}
              <img src={lesson.thumbnail} alt={lesson.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
              
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <div className="bg-white p-4 rounded-full shadow-2xl text-orange-500 transform scale-110">
                    <span className="text-4xl">▶️</span>
                 </div>
              </div>
              
              {lesson.completed && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-1 rounded-full font-black text-sm shadow-md flex items-center gap-1">
                    <span>🌟</span> CONCLUÍDA
                </div>
              )}
            </div>
            
            <div className="p-6 relative">
              <div className="absolute -top-8 left-6 w-16 h-16 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center shadow-md font-black text-2xl text-white">
                {lesson.id}
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-black text-gray-800 mb-2 leading-tight group-hover:text-orange-500 transition-colors">{lesson.title}</h3>
                <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-2 text-gray-500 font-bold text-sm">
                        <span>⏰ {lesson.duration}</span>
                    </div>
                    <span className="bg-blue-100 text-blue-500 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest border-2 border-blue-200">{lesson.level}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lessons;