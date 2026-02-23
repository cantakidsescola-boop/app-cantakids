import React, { useState, useEffect } from 'react';
import { Game, GameType } from '../types';

const GAMES_LIST: Game[] = [
  {
    id: 'playalong',
    name: 'Tocar Junto',
    icon: '🎮',
    description: 'Acompanhe os vídeos com seu violão!',
    color: 'bg-indigo-500'
  },
  {
    id: 'quiz',
    name: 'Quiz das Partes',
    icon: '❓',
    description: 'Você conhece o corpo do violão?',
    color: 'bg-orange-500'
  },
  {
    id: 'notes',
    name: 'Mapa das Cordas',
    icon: '🎸',
    description: 'Veja os nomes de cada corda!',
    color: 'bg-green-500'
  },
  {
    id: 'memory',
    name: 'Jogo da Memória',
    icon: '🧠',
    description: 'Encontre os pares musicais!',
    color: 'bg-blue-500'
  },
  {
    id: 'chords',
    name: 'Letrinhas Musicais',
    icon: '🔤',
    description: 'Descubra o nome secreto das notas!',
    color: 'bg-pink-500'
  },
  {
    id: 'instruments',
    name: 'Quem Sou Eu?',
    icon: '🕵️',
    description: 'Descubra qual é o instrumento misterioso!',
    color: 'bg-teal-500'
  }
];

// Interface para os vídeos do jogo
interface PlayAlongVideo {
  id: string;
  title: string;
  url: string; // URL Youtube ou ID Wistia
  thumbnail: string;
  hint: string;
  provider?: 'youtube' | 'wistia';
}

// ==================================================================================
// 📝 ÁREA DE EDIÇÃO DOS VÍDEOS DE JOGOS
// Procure por "PLAY_ALONG_VIDEOS" e cole seus links do YouTube
// ==================================================================================
const PLAY_ALONG_VIDEOS: PlayAlongVideo[] = [
  {
    id: 'v1',
    title: 'Desafio: Estrela Cintilante',
    
    // 🔴 WISTIA CONFIGURADO
    url: '05fl33g4wf',
    provider: 'wistia',
    
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400',
    hint: 'Use o acorde de Dó e Sol!'
  },
  {
    id: 'v2',
    title: 'Ritmo: Batida de Rock',
    
    // 🔴 WISTIA CONFIGURADO
    url: 'ltjuuv63m7',
    provider: 'wistia',
    
    thumbnail: 'https://images.unsplash.com/photo-1514525253361-b83f85df0f5c?auto=format&fit=crop&q=80&w=400',
    hint: 'Mantenha o ritmo constante! 🥁'
  },
  {
    id: 'v3',
    title: 'Aquarela: Troca de Acordes',
    
    // 🔴 WISTIA CONFIGURADO
    url: '49e9vadebc',
    provider: 'wistia',
    
    thumbnail: 'https://images.unsplash.com/photo-1512733596533-7b00ccf8ebaf?auto=format&fit=crop&q=80&w=400',
    hint: 'Troque bem rápido entre Sol e Ré! 🎨'
  },
  {
    id: 'v4',
    title: 'Marcha Soldado: Ritmo Forte',
    
    // 🔴 WISTIA CONFIGURADO
    url: '9b6s95e6jz',
    provider: 'wistia',
    
    thumbnail: 'https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=400',
    hint: 'Toque para baixo com força e alegria! 💂‍♂️'
  }
];

const STRINGS_DATA = [
  { id: 6, name: "Mi", color: "bg-amber-800", thickness: "h-10", label: "6ª Corda", tone: "Grave" },
  { id: 5, name: "Lá", color: "bg-amber-700", thickness: "h-8", label: "5ª Corda", tone: "" },
  { id: 4, name: "Ré", color: "bg-amber-600", thickness: "h-6", label: "4ª Corda", tone: "" },
  { id: 3, name: "Sol", color: "bg-yellow-600", thickness: "h-5", label: "3ª Corda", tone: "" },
  { id: 2, name: "Si", color: "bg-yellow-500", thickness: "h-4", label: "2ª Corda", tone: "" },
  { id: 1, name: "Mi", color: "bg-yellow-400", thickness: "h-3", label: "1ª Corda", tone: "Aguda" },
];

const NOTE_PAIRS = [
  { letter: 'C', name: 'Dó' },
  { letter: 'D', name: 'Ré' },
  { letter: 'E', name: 'Mi' },
  { letter: 'F', name: 'Fá' },
  { letter: 'G', name: 'Sol' },
  { letter: 'A', name: 'Lá' },
  { letter: 'B', name: 'Si' },
];

const MEMORY_ICONS = ['🎸', '🎸', '🎵', '🎵', '🎼', '🎼', '🎻', '🎻', '🌟', '🌟', '🌈', '🌈'];

const GAMES_INSTRUMENTS = [
  { 
    id: 1,
    riddle: "Tenho teclas brancas e pretas. Posso ser tocado bem suave ou bem forte!", 
    answer: "Piano", 
    emoji: "🎹", 
    options: [
      { name: "Violão", emoji: "🎸" },
      { name: "Piano", emoji: "🎹" },
      { name: "Flauta", emoji: "🎺" }
    ]
  },
  { 
    id: 2,
    riddle: "Tenho 6 cordas e um corpo de madeira. Você me abraça para tocar!", 
    answer: "Violão", 
    emoji: "🎸", 
    options: [
      { name: "Violão", emoji: "🎸" },
      { name: "Violino", emoji: "🎻" },
      { name: "Harpa", emoji: "🎵" }
    ]
  },
  { 
    id: 3,
    riddle: "Você usa baquetas para bater em mim. Faço muito barulho e marco o ritmo!", 
    answer: "Bateria", 
    emoji: "🥁", 
    options: [
      { name: "Pandeiro", emoji: "📀" },
      { name: "Bateria", emoji: "🥁" },
      { name: "Xilofone", emoji: "🔨" }
    ]
  },
  { 
    id: 4,
    riddle: "Sou pequeno, tenho 4 cordas e venho do Havaí. Meu som é bem agudo e feliz!", 
    answer: "Ukulele", 
    emoji: "🏝️", 
    options: [
      { name: "Ukulele", emoji: "🏝️" },
      { name: "Guitarra", emoji: "🎸" },
      { name: "Violoncelo", emoji: "🎻" }
    ]
  },
  { 
    id: 5,
    riddle: "Sou feito de metal, sou dourado e você precisa soprar para eu cantar!", 
    answer: "Saxofone", 
    emoji: "🎷", 
    options: [
      { name: "Flauta", emoji: "🥢" },
      { name: "Saxofone", emoji: "🎷" },
      { name: "Microfone", emoji: "🎤" }
    ]
  }
];

const Games: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<PlayAlongVideo | null>(null);

  // Carrega scripts do Wistia quando necessário para os jogos
  useEffect(() => {
    if (selectedVideo?.provider === 'wistia') {
      const mediaId = selectedVideo.url;
      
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
  }, [selectedVideo]);

  // --- Quiz Logic ---
  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  
  const QUIZ = [
    { q: "Por onde o som 'sai' de dentro do violão?", a: ["Pelas Tarraxas", "Pela Boca (o furo)", "Pelo Braço"], c: 1 },
    { q: "Como se chama a parte bem comprida onde apertamos as cordas?", a: ["Braço", "Perna", "Pescoço"], c: 0 },
    { q: "Qual o nome da 'caixa' grande que faz o som balançar?", a: ["Barriga", "Mochila", "Corpo"], c: 2 },
    { q: "Onde giramos para deixar as cordas bem afinadinhas?", a: ["Nas Tarraxas", "No Cavalete", "Nas Cordas"], c: 0 },
    { q: "Como chamamos aquelas pecinhas de metal que ficam no braço?", a: ["Botões", "Trastes", "Escadinhas"], c: 1 }
  ];

  const handleQuizAnswer = (idx: number) => {
    if (feedback !== null) return;
    const correct = idx === QUIZ[quizStep].c;
    setFeedback(correct);
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null);
      if (quizStep < QUIZ.length - 1) setQuizStep(s => s + 1);
      else setQuizStep(-1);
    }, 1500);
  };

  // --- Letters Game Logic ---
  const [currentLetterPair, setCurrentLetterPair] = useState(NOTE_PAIRS[0]);
  const [letterOptions, setLetterOptions] = useState<string[]>([]);
  const [letterFeedback, setLetterFeedback] = useState<string | null>(null);

  const startNewLetterRound = () => {
    const correct = NOTE_PAIRS[Math.floor(Math.random() * NOTE_PAIRS.length)];
    setCurrentLetterPair(correct);
    const others = NOTE_PAIRS.filter(p => p.letter !== correct.letter)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2)
      .map(p => p.name);
    setLetterOptions([correct.name, ...others].sort(() => 0.5 - Math.random()));
    setLetterFeedback(null);
  };

  useEffect(() => {
    if (activeGame === 'chords') startNewLetterRound();
  }, [activeGame]);

  const handleLetterAnswer = (name: string) => {
    if (letterFeedback) return;
    if (name === currentLetterPair.name) {
      setLetterFeedback("Acertou! 🎉");
      setScore(s => s + 1);
      setTimeout(startNewLetterRound, 1500);
    } else {
      setLetterFeedback("Tente de novo! 💪");
      setTimeout(() => setLetterFeedback(null), 1000);
    }
  };

  // --- Memory Game Logic ---
  const [cards, setCards] = useState<{icon: string, flipped: boolean, matched: boolean}[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  useEffect(() => {
    if (activeGame === 'memory') {
      const shuffled = [...MEMORY_ICONS].sort(() => Math.random() - 0.5);
      setCards(shuffled.map(icon => ({ icon, flipped: false, matched: false })));
      setFlippedIndices([]);
    }
  }, [activeGame]);

  const handleCardClick = (idx: number) => {
    if (flippedIndices.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    const newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);
    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].icon === cards[second].icon) {
        newCards[first].matched = true;
        newCards[second].matched = true;
        setCards(newCards);
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards(newCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  // --- Instruments Game Logic ---
  const [instStep, setInstStep] = useState(0);
  const [instScore, setInstScore] = useState(0);
  const [instFeedback, setInstFeedback] = useState<string | null>(null);

  const handleInstrumentAnswer = (selectedName: string) => {
    if (instFeedback) return;
    const current = GAMES_INSTRUMENTS[instStep];
    if (selectedName === current.answer) {
      setInstFeedback('correct');
      setInstScore(s => s + 1);
    } else {
      setInstFeedback('wrong');
    }

    setTimeout(() => {
      setInstFeedback(null);
      if (instStep < GAMES_INSTRUMENTS.length - 1) {
        setInstStep(s => s + 1);
      } else {
        setInstStep(-1); // Fim do jogo
      }
    }, 1500);
  };

  const resetInstrumentGame = () => {
    setInstStep(0);
    setInstScore(0);
    setInstFeedback(null);
    setActiveGame(null);
  };

  const renderGame = () => {
    switch (activeGame) {
      case 'playalong':
        if (selectedVideo) {
          const isWistia = selectedVideo.provider === 'wistia';
          
          // Detecta se é YouTube com função melhorada
          const getYouTubeId = (url: string) => {
            if (!url) return null;
            const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
            const match = url.match(regExp);
            return (match && match[2].length === 11) ? match[2] : null;
          };
          
          const youtubeId = !isWistia ? getYouTubeId(selectedVideo.url) : null;
          const isYouTube = !!youtubeId;

          return (
            <div className="bg-white rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-indigo-100 animate-in zoom-in duration-300">
              <div className="p-6 bg-indigo-50 flex justify-between items-center border-b-4 border-indigo-100">
                <h2 className="text-2xl font-black text-indigo-600">{selectedVideo.title}</h2>
                <button onClick={() => setSelectedVideo(null)} className="bg-white px-6 py-2 rounded-full font-black text-indigo-400 border-2 border-indigo-100">Sair do Show</button>
              </div>
              <div className="aspect-video relative bg-black">
                {isWistia ? (
                   <>
                      <style>{`
                        wistia-player[media-id='${selectedVideo.url}']:not(:defined) {
                          background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/${selectedVideo.url}/swatch');
                          display: block;
                          filter: blur(5px);
                          padding-top: 56.25%;
                        }
                      `}</style>
                      <wistia-player media-id={selectedVideo.url} aspect="1.7777777777777777"></wistia-player>
                   </>
                ) : isYouTube && youtubeId ? (
                   <iframe
                     className="w-full h-full"
                     src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                     title={selectedVideo.title}
                     frameBorder="0"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                     allowFullScreen
                   ></iframe>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-black text-white p-10 text-center">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Ops! Vídeo não carregou.</h3>
                      <p>Verifique o link do YouTube.</p>
                      <p className="text-sm mt-4 text-gray-400">Edite o arquivo components/Games.tsx</p>
                    </div>
                  </div>
                )}
                
                <div className="absolute top-4 left-4 bg-yellow-400 text-white px-4 py-2 rounded-full font-black text-sm shadow-lg animate-pulse z-20">
                   DICA: {selectedVideo.hint}
                </div>
              </div>
              <div className="p-8 text-center">
                <p className="text-2xl font-black text-indigo-400 italic">"Você é o astro hoje! Toque junto com o vídeo!" 🎸✨</p>
              </div>
            </div>
          );
        }
        return (
          <div className="bg-white p-8 rounded-[4rem] shadow-2xl border-[10px] border-indigo-100">
             <div className="text-center mb-10">
                <h2 className="text-4xl font-black text-indigo-600 mb-2">Hora do Show! 🎤</h2>
                <p className="text-indigo-300 font-bold text-lg italic">Escolha uma música e toque junto com o vídeo!</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PLAY_ALONG_VIDEOS.map(v => (
                  <div key={v.id} onClick={() => setSelectedVideo(v)} className="bg-indigo-50 p-4 rounded-[3rem] border-4 border-white shadow-lg hover:scale-105 transition-all cursor-pointer group">
                    <div className="h-40 bg-indigo-200 rounded-[2.5rem] overflow-hidden relative mb-4">
                      <img src={v.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={v.title} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl group-hover:scale-125 transition-transform">▶️</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-indigo-600 text-center">{v.title}</h3>
                  </div>
                ))}
             </div>
             <button onClick={() => setActiveGame(null)} className="mt-10 w-full bg-gray-100 text-gray-400 py-4 rounded-full font-black text-xl">Voltar ao Parque</button>
          </div>
        );

      case 'quiz':
        if (quizStep === -1) {
          return (
            <div className="text-center p-10 bg-white rounded-[4rem] shadow-2xl border-[10px] border-orange-100">
              <span className="text-9xl mb-6 block">🌟</span>
              <h2 className="text-4xl font-black text-orange-500 mb-4">Fim do Quiz!</h2>
              <p className="text-xl font-bold text-gray-400 mb-8">Você acertou {score} perguntas!</p>
              <button onClick={() => { setQuizStep(0); setScore(0); setActiveGame(null); }} className="bg-orange-500 text-white px-10 py-4 rounded-full font-black text-xl shadow-xl">Voltar</button>
            </div>
          );
        }
        return (
          <div className="bg-white p-10 rounded-[4rem] shadow-2xl border-[10px] border-orange-100">
            <h3 className="text-3xl font-black text-center mb-8 text-gray-800 leading-tight">{QUIZ[quizStep].q}</h3>
            <div className="grid gap-4">
              {QUIZ[quizStep].a.map((ans, i) => (
                <button key={i} onClick={() => handleQuizAnswer(i)} className={`p-6 rounded-full font-black text-2xl border-4 transition-all ${feedback === null ? 'bg-white border-orange-50 hover:bg-orange-50 text-gray-800' : i === QUIZ[quizStep].c ? 'bg-green-500 border-green-600 text-white' : 'bg-red-100 border-red-200 text-red-600 opacity-50'}`}>{ans}</button>
              ))}
            </div>
          </div>
        );

      case 'notes':
        return (
          <div className="bg-white p-4 md:p-8 rounded-[4rem] shadow-2xl border-[10px] border-green-100 flex flex-col items-center overflow-hidden">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-black text-green-600 mb-2 tracking-tight">Mapa das Cordas</h2>
              <p className="text-green-400 font-bold text-base md:text-lg italic">Aprenda o nome de cada corda! 🌟</p>
            </div>

            <div className="w-full max-w-2xl bg-[#5d4037] p-6 md:p-10 rounded-3xl border-x-[12px] md:border-x-[20px] border-yellow-900 shadow-2xl flex flex-col gap-6 md:gap-8 relative">
              <div className="absolute inset-0 flex justify-around px-12 pointer-events-none opacity-20">
                {[1,2,3,4,5].map(t => <div key={t} className="w-1 md:w-2 bg-white h-full"></div>)}
              </div>

              {STRINGS_DATA.map((s) => (
                <div key={s.id} className="flex items-center gap-3 md:gap-6 relative z-10">
                  <div className="w-16 md:w-24 text-right flex-shrink-0">
                    <div className="flex flex-col">
                      <span className="text-yellow-100 font-black text-xl md:text-3xl leading-none drop-shadow-md">{s.name}</span>
                      {s.tone && <span className="text-yellow-200/50 text-[10px] md:text-xs font-bold uppercase">{s.tone}</span>}
                    </div>
                  </div>
                  <div className={`flex-1 ${s.thickness} ${s.color} rounded-full shadow-lg border-b-4 border-black/30`} />
                  <div className="w-10 md:w-14 bg-white/10 px-1 py-1 rounded-lg border-2 border-white/20 font-black text-white text-xs md:text-base text-center flex-shrink-0">
                    {s.id}ª
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => setActiveGame(null)} className="mt-8 bg-gray-200 text-gray-500 px-10 py-3 rounded-full font-black text-xl hover:bg-gray-300 transition-all shadow-md">Voltar para Jogos</button>
          </div>
        );

      case 'chords':
        return (
          <div className="bg-white p-8 rounded-[4rem] shadow-2xl border-[10px] border-pink-100 flex flex-col items-center">
             <div className="text-center mb-10">
                <h2 className="text-4xl font-black text-pink-600 mb-2">Letrinhas Musicais</h2>
                <p className="text-pink-300 font-bold text-lg">Qual o nome desta nota?</p>
             </div>

             <div className="w-48 h-48 bg-pink-500 rounded-full flex items-center justify-center border-[12px] border-pink-200 shadow-2xl mb-12 animate-bounce">
                <span className="text-8xl font-black text-white drop-shadow-lg">{currentLetterPair.letter}</span>
             </div>

             {letterFeedback && (
               <div className={`mb-6 text-3xl font-black ${letterFeedback.includes('Acertou') ? 'text-green-500' : 'text-red-400'}`}>
                 {letterFeedback}
               </div>
             )}

             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl">
               {letterOptions.map((opt, i) => (
                 <button 
                  key={i} 
                  onClick={() => handleLetterAnswer(opt)}
                  className="bg-white border-4 border-pink-100 p-6 rounded-[2rem] text-2xl font-black text-pink-600 hover:bg-pink-50 hover:scale-105 transition-all shadow-lg active:scale-95"
                 >
                   {opt}
                 </button>
               ))}
             </div>

             <button onClick={() => setActiveGame(null)} className="mt-12 bg-gray-100 text-gray-400 px-10 py-3 rounded-full font-black text-xl hover:bg-gray-200 transition-all">Voltar</button>
          </div>
        );

      case 'memory':
        const isWin = cards.length > 0 && cards.every(c => c.matched);
        return (
          <div className="bg-white p-10 rounded-[4rem] shadow-2xl border-[10px] border-blue-100">
             {isWin ? (
               <div className="text-center">
                 <h2 className="text-5xl font-black text-blue-500 mb-6">Você Ganhou! 🎉</h2>
                 <button onClick={() => { setActiveGame(null); setScore(0); }} className="bg-blue-500 text-white px-10 py-4 rounded-full font-black text-xl shadow-xl">Voltar</button>
               </div>
             ) : (
               <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                 {cards.map((c, i) => (
                   <div key={i} onClick={() => handleCardClick(i)} className={`aspect-square rounded-[2rem] flex items-center justify-center text-4xl cursor-pointer transition-all transform hover:scale-105 ${c.flipped || c.matched ? 'bg-white border-4 border-blue-200' : 'bg-blue-500 shadow-lg'}`}>{ (c.flipped || c.matched) ? c.icon : '❓' }</div>
                 ))}
               </div>
             )}
          </div>
        );

      case 'instruments':
        if (instStep === -1) {
          return (
             <div className="text-center p-10 bg-white rounded-[4rem] shadow-2xl border-[10px] border-teal-100">
               <span className="text-9xl mb-6 block">🕵️</span>
               <h2 className="text-4xl font-black text-teal-500 mb-4">Detetive Musical!</h2>
               <p className="text-xl font-bold text-gray-400 mb-8">Você descobriu {instScore} instrumentos!</p>
               <button onClick={resetInstrumentGame} className="bg-teal-500 text-white px-10 py-4 rounded-full font-black text-xl shadow-xl">Jogar de Novo</button>
             </div>
          );
        }
        const currentInst = GAMES_INSTRUMENTS[instStep];
        return (
          <div className="bg-white p-8 rounded-[4rem] shadow-2xl border-[10px] border-teal-100 max-w-2xl mx-auto">
             <div className="text-center mb-8">
               <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-4 border-4 border-teal-200">
                 🕵️‍♀️
               </div>
               <h2 className="text-3xl font-black text-teal-600 mb-2">Quem Sou Eu?</h2>
               <div className="bg-teal-50 p-6 rounded-3xl border-2 border-teal-100">
                 <p className="text-xl font-bold text-gray-600 italic">"{currentInst.riddle}"</p>
               </div>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               {currentInst.options.map((opt, i) => (
                 <button 
                   key={i}
                   onClick={() => handleInstrumentAnswer(opt.name)}
                   disabled={instFeedback !== null}
                   className={`p-6 rounded-[2rem] border-4 transition-all transform hover:scale-105 active:scale-95 flex flex-col items-center gap-2
                     ${instFeedback === null 
                        ? 'bg-white border-teal-100 hover:bg-teal-50' 
                        : opt.name === currentInst.answer 
                           ? 'bg-green-100 border-green-400 scale-110 shadow-lg' 
                           : 'bg-gray-50 border-gray-100 opacity-50'
                      }`}
                 >
                   <span className="text-5xl">{opt.emoji}</span>
                   <span className="font-black text-lg text-gray-700">{opt.name}</span>
                 </button>
               ))}
             </div>
             
             {instFeedback && (
               <div className={`mt-6 text-center text-2xl font-black animate-in zoom-in duration-300 ${instFeedback === 'correct' ? 'text-green-500' : 'text-red-400'}`}>
                 {instFeedback === 'correct' ? 'Isso mesmo! 🎉' : 'Ops, tente novamente!'}
               </div>
             )}
          </div>
        );

      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {GAMES_LIST.map(g => (
              <button key={g.id} onClick={() => setActiveGame(g.id)} className={`${g.color} p-10 rounded-[4rem] text-white shadow-2xl border-8 border-white hover:scale-105 transition-all text-center flex flex-col items-center justify-center gap-4`}>
                <span className="text-8xl">{g.icon}</span>
                <h3 className="text-3xl font-black leading-tight">{g.name}</h3>
                <p className="font-bold opacity-80 text-sm">{g.description}</p>
              </button>
            ))}
          </div>
        );
    }
  };

  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-5xl font-black text-blue-600 drop-shadow-sm">Parque de Diversões 🎡</h2>
        <p className="text-blue-300 font-bold text-xl">Aprenda brincando com nossos desafios!</p>
      </div>
      {renderGame()}
    </div>
  );
};

export default Games;