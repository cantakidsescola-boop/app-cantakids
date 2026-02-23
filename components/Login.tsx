import React, { useState } from 'react';
import { authService } from '../services/auth';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pendingMessage, setPendingMessage] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setPendingMessage(false);
    setIsLoading(true);

    try {
      if (isRegistering) {
        // --- FLUXO DE REGISTRO ---
        const result = await authService.register(name, email, password);
        
        if (result.success && result.user) {
          if (result.user.role === 'admin') {
            onLogin(result.user);
          } else {
            setRegisteredEmail(email);
            setRegistrationSuccess(true);
          }
        } else {
          setError(result.message);
        }

      } else {
        // --- FLUXO DE LOGIN ---
        const result = await authService.login(email, password);
        
        if (result.success && result.user) {
          onLogin(result.user);
        } else if (result.status === 'pending') {
          setPendingMessage(true);
        } else {
          setError(result.message);
        }
      }
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro inesperado.");
    } finally {
      setIsLoading(false);
    }
  };

  const getWhatsAppLink = () => {
    const message = `Olá! Fiz meu cadastro no Canta Kids e gostaria de liberar meu acesso. Meu email é: ${registeredEmail}`;
    // Atualizado para o novo número: 55 + 42 98418-7200
    return `https://wa.me/5542984187200?text=${encodeURIComponent(message)}`;
  };

  if (registrationSuccess) {
    return (
       <div className="min-h-screen flex items-center justify-center p-4 bg-green-50">
         <div className="bg-white w-full max-w-md rounded-[3rem] p-8 text-center shadow-2xl border-8 border-green-200 animate-in zoom-in duration-300">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-3xl font-black text-gray-800 mb-4">Cadastro Realizado!</h2>
            <p className="text-gray-600 font-bold text-lg mb-8">
              Para começar a usar, você precisa avisar o Professor para liberar seu acesso.
            </p>
            
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-full font-black text-xl shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Liberar Acesso
            </a>
            
            <button onClick={() => setRegistrationSuccess(false)} className="mt-6 text-gray-400 font-bold text-sm hover:underline">Voltar para Login</button>
         </div>
       </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-yellow-50">
      <div className="bg-white w-full max-w-md rounded-[4rem] shadow-2xl overflow-hidden border-[12px] border-white transform hover:rotate-1 transition-transform duration-500 relative">
        
        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 z-50 flex flex-col items-center justify-center backdrop-blur-sm">
            <span className="text-6xl animate-spin">⏳</span>
            <p className="font-black text-orange-400 mt-4">Só um minutinho...</p>
          </div>
        )}

        {/* --- CABEÇALHO --- */}
        <div className="bg-yellow-400 p-8 text-center border-b-8 border-yellow-500 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-white drop-shadow-lg uppercase tracking-tight">
              {isRegistering ? 'Criar Conta' : 'Entrar no Clube'}
            </h2>
            <span className="text-6xl mt-4 block animate-bounce">🎸</span>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          {/* MENSAGEM DE ERRO GERAL */}
          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded font-bold text-sm mb-4 animate-pulse break-words">
              {error}
            </div>
          )}

          {/* --- MENSAGEM DE CADASTRO PENDENTE (Em Análise) --- */}
          {pendingMessage && (
            <div className="bg-orange-100 border-l-4 border-orange-500 text-orange-800 p-4 rounded-xl font-bold mb-4 animate-in slide-in-from-top">
              <div className="flex items-center gap-2 mb-2 text-xl">
                 <span>🚧</span> <span className="uppercase">Cadastro em Análise</span>
              </div>
              <p className="text-sm font-normal mb-3">
                Oi! Sua conta ainda não foi liberada pelo professor.
              </p>
              <a 
                href={`https://wa.me/5542984187200?text=${encodeURIComponent(`Oi! Tentei entrar mas meu cadastro ainda não foi aprovado. Meu email é: ${email}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-4 py-2 rounded-lg text-xs font-black uppercase flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-colors"
              >
                Mandar Mensagem
              </a>
            </div>
          )}

          {isRegistering && (
            <div className="animate-in slide-in-from-top duration-300">
              <label className="block text-gray-700 font-black mb-2 uppercase text-sm ml-2">Seu Nome</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como quer ser chamado?"
                disabled={isLoading}
                className="w-full px-6 py-4 rounded-full bg-gray-50 border-4 border-gray-100 focus:border-yellow-400 outline-none font-bold text-lg text-gray-800 placeholder:text-gray-300 transition-colors disabled:opacity-50"
              />
            </div>
          )}
          
          <div>
            <label className="block text-gray-700 font-black mb-2 uppercase text-sm ml-2">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemplo@email.com"
              disabled={isLoading}
              className="w-full px-6 py-4 rounded-full bg-gray-50 border-4 border-gray-100 focus:border-yellow-400 outline-none font-bold text-lg text-gray-800 placeholder:text-gray-300 transition-colors disabled:opacity-50"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-black mb-2 uppercase text-sm ml-2">Senha</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha secreta"
              disabled={isLoading}
              className="w-full px-6 py-4 rounded-full bg-gray-50 border-4 border-gray-100 focus:border-yellow-400 outline-none font-bold text-lg text-gray-800 placeholder:text-gray-300 transition-colors disabled:opacity-50"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-5 rounded-full font-black text-xl shadow-[0_6px_0_rgb(21,128,61)] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRegistering ? 'CRIAR MINHA CONTA! 🚀' : 'ENTRAR AGORA! 🎶'}
          </button>
          
          <div className="pt-4 border-t-2 border-gray-100 text-center space-y-4">
            <button 
              type="button"
              disabled={isLoading}
              onClick={() => { setIsRegistering(!isRegistering); setError(''); setPendingMessage(false); }}
              className="text-blue-500 font-black text-sm hover:underline hover:text-blue-600 transition-colors uppercase tracking-wide disabled:opacity-50 block w-full"
            >
              {isRegistering ? 'Já tenho conta, quero entrar' : 'Não tem conta? Criar uma agora! ✨'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;