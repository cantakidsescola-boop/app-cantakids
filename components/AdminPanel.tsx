
import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { authService } from '../services/auth';

interface AdminPanelProps {
  currentUser: User;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser, onLogout }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null); // Rastreia qual usuário está sendo aprovado
  const [activeTab, setActiveTab] = useState<'pending' | 'active'>('pending');

  const fetchUsers = async () => {
    setLoading(true);
    const allUsers = await authService.getAllUsers();
    // Filtra para não mostrar o próprio admin na lista
    setUsers(allUsers.filter(u => u.email !== currentUser.email));
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleApprove = async (uid: string) => {
    if (!uid) return;
    setProcessingId(uid); // Ativa loading no botão específico

    try {
      const success = await authService.approveUser(uid);
      
      if (success) {
        // Atualiza a lista localmente IMEDIATAMENTE para dar feedback rápido
        setUsers(prev => prev.map(u => u.uid === uid ? { ...u, status: 'active' } : u));
        
        // Se aprovou, já pode mudar para a aba de ativos para ver o resultado? 
        // Não, melhor manter na aba atual para não confundir, mas o item vai sumir da lista de pendentes.
      } else {
        alert("Erro ao aprovar. Tente novamente.");
      }
    } catch (error) {
      console.error("Erro no clique de aprovar:", error);
    } finally {
      setProcessingId(null);
    }
  };

  const pendingUsers = users.filter(u => u.status === 'pending' || !u.status);
  const activeUsers = users.filter(u => u.status === 'active');

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 text-gray-900 w-10 h-10 rounded-full flex items-center justify-center text-xl">👑</div>
          <div>
            <h1 className="text-xl font-bold">Painel do Professor</h1>
            <p className="text-xs text-gray-400">Gerenciar Alunos</p>
          </div>
        </div>
        <button 
          onClick={onLogout} 
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 px-4 rounded transition-colors"
        >
          Sair
        </button>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden min-h-[500px]">
          {/* Abas */}
          <div className="flex border-b border-gray-200">
            <button 
              onClick={() => setActiveTab('pending')}
              className={`flex-1 py-4 text-center font-bold text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${activeTab === 'pending' ? 'bg-yellow-50 text-yellow-600 border-b-2 border-yellow-500' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <span>⏳</span> Pendentes ({pendingUsers.length})
            </button>
            <button 
              onClick={() => setActiveTab('active')}
              className={`flex-1 py-4 text-center font-bold text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${activeTab === 'active' ? 'bg-green-50 text-green-600 border-b-2 border-green-500' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <span>✅</span> Ativos ({activeUsers.length})
            </button>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-20 text-gray-400 flex flex-col items-center">
                 <span className="text-4xl animate-spin mb-4">⌛</span>
                 <p>Carregando lista de alunos...</p>
              </div>
            ) : (
              <>
                {activeTab === 'pending' && (
                  <div className="space-y-4">
                    {pendingUsers.length === 0 ? (
                      <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <span className="text-4xl block mb-2">🎉</span>
                        <p className="text-gray-500 font-bold">Tudo limpo! Nenhum aluno esperando.</p>
                      </div>
                    ) : (
                      pendingUsers.map(user => (
                        <div key={user.uid} className="flex flex-col sm:flex-row items-center justify-between bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
                          <div className="mb-4 sm:mb-0 w-full sm:w-auto">
                            <div className="flex items-center gap-2 mb-1">
                               <h3 className="font-black text-lg text-gray-800">{user.name}</h3>
                               <span className="bg-yellow-200 text-yellow-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">Novo</span>
                            </div>
                            <p className="text-sm text-gray-600 font-mono bg-white/50 px-2 py-1 rounded inline-block">{user.email}</p>
                          </div>
                          
                          <button 
                            onClick={() => user.uid && handleApprove(user.uid)}
                            disabled={processingId === user.uid}
                            className={`w-full sm:w-auto font-bold py-3 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2
                              ${processingId === user.uid 
                                ? 'bg-gray-400 cursor-not-allowed text-white' 
                                : 'bg-green-500 hover:bg-green-600 hover:scale-105 active:scale-95 text-white'}`}
                          >
                            {processingId === user.uid ? (
                              <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Liberando...
                              </>
                            ) : (
                              <>
                                <span>🚀</span> Liberar Acesso
                              </>
                            )}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'active' && (
                  <div className="space-y-2">
                     {activeUsers.length === 0 ? (
                      <div className="text-center py-10 text-gray-400">Nenhum aluno ativo.</div>
                    ) : (
                      activeUsers.map(user => (
                        <div key={user.uid} className="flex items-center justify-between bg-white border border-gray-100 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                           <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-lg">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <span className="font-bold text-gray-700 block">{user.name}</span>
                                <span className="text-xs text-gray-400">{user.email}</span>
                            </div>
                           </div>
                           <span className="text-green-500 font-bold text-xs bg-green-50 px-3 py-1 rounded-full border border-green-100">ATIVO</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
