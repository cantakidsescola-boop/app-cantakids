
import React, { useState, useEffect } from 'react';
import { Tab, User } from './types';
import Lessons from './components/Lessons';
import Games from './components/Games';
import AIChat from './components/AIChat';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import { authService } from './services/auth';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('lessons');
  const [isLoading, setIsLoading] = useState(true);

  // Ouve o Firebase para saber se o usuário já estava logado antes
  useEffect(() => {
    const unsubscribe = authService.subscribeToAuthChanges((user) => {
      setCurrentUser(user);
      setIsLoading(false);
    });

    // Limpa o ouvinte quando o componente desmonta
    return () => unsubscribe();
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = async () => {
    await authService.logout();
    // CRUCIAL: Força a limpeza do estado para garantir que volte para a tela de Login imediatamente.
    // Isso garante que o botão "Sair" funcione mesmo no modo offline/simulado.
    setCurrentUser(null);
    setActiveTab('lessons');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'lessons': return <Lessons />;
      case 'games': return <Games />;
      case 'ai': return <AIChat />;
      default: return <Lessons />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFBEB]">
        <span className="text-6xl animate-bounce mb-4">🎸</span>
        <p className="font-black text-orange-400 text-xl animate-pulse">Afinando as cordas...</p>
      </div>
    );
  }

  // Se não estiver logado, mostra apenas a tela de Login
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  // LÓGICA DE ADMIN: Se for o email do admin, mostra o painel administrativo
  if (currentUser.role === 'admin' || currentUser.email.toLowerCase() === 'bercavallin@gmail.com') {
    return <AdminPanel currentUser={currentUser} onLogout={handleLogout} />;
  }

  // Se estiver logado como ALUNO e estiver ATIVO, mostra o App completo
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBEB]">
      <header className="bg-white px-6 py-4 shadow-xl border-b-[8px] border-yellow-400 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-100 p-2 rounded-full rotate-12 text-2xl shrink-0">🎸</div>
          <div>
            <h1 className="text-3xl md:text-4xl canta-kids-text italic leading-tight pr-2 pb-1">Canta Kids</h1>
            <p className="text-blue-500 font-black tracking-widest uppercase text-[10px]">Violão Mágico</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Olá, {currentUser.name}</p>
            <button onClick={handleLogout} className="text-sm font-black text-red-400 hover:text-red-500 hover:underline">Sair</button>
          </div>
          <button onClick={handleLogout} className="sm:hidden bg-red-100 p-2 rounded-full text-red-500 font-bold text-xs shadow-sm">
            SAIR
          </button>
        </div>
      </header>

      <nav className="max-w-4xl mx-auto w-full px-4 mt-6 mb-6">
        <div className="bg-white p-2 rounded-[3rem] shadow-xl flex gap-2 border-4 border-gray-50 overflow-hidden">
          <button 
            onClick={() => setActiveTab('lessons')} 
            className={`flex-1 py-4 px-2 rounded-[2rem] font-black text-sm md:text-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'lessons' ? 'bg-orange-500 text-white shadow-lg scale-105' : 'text-orange-200 hover:text-orange-300'}`}
          >
            <span className="text-2xl">📺</span> <span className="hidden sm:inline">AULAS</span>
          </button>
          <button 
            onClick={() => setActiveTab('games')} 
            className={`flex-1 py-4 px-2 rounded-[2rem] font-black text-sm md:text-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'games' ? 'bg-blue-500 text-white shadow-lg scale-105' : 'text-blue-200 hover:text-blue-300'}`}
          >
            <span className="text-2xl">🧩</span> <span className="hidden sm:inline">JOGOS</span>
          </button>
          <button 
            onClick={() => setActiveTab('ai')} 
            className={`flex-1 py-4 px-2 rounded-[2rem] font-black text-sm md:text-xl transition-all flex items-center justify-center gap-2 ${activeTab === 'ai' ? 'bg-purple-500 text-white shadow-lg scale-105' : 'text-purple-200 hover:text-purple-300'}`}
          >
            <span className="text-2xl">👨‍🏫</span> <span className="hidden sm:inline">PROFESSOR IA</span>
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 pb-20">
        {renderContent()}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 pointer-events-none flex justify-center z-40">
        <div className="bg-white/80 backdrop-blur-md px-8 py-2 rounded-full text-[10px] font-black text-gray-400 border border-gray-100 pointer-events-auto shadow-sm">
          © 2024 CANTA KIDS - CRIADO COM AMOR PARA PEQUENOS MÚSICOS ❤️
        </div>
      </footer>
    </div>
  );
};

export default App;
