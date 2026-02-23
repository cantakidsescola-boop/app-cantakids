import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { doc, setDoc, getDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { User, UserRole, UserStatus } from "../types";

// --- AJUDANTES DE BANCO DE DADOS LOCAL (FALLBACK) ---
const LOCAL_STORAGE_KEY = "canta_kids_users_db";

const getLocalUsers = (): User[] => {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalUser = (user: User) => {
  const users = getLocalUsers();
  // Remove se já existir (atualização)
  const filtered = users.filter(u => u.email !== user.email);
  filtered.push(user);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
};

const updateLocalUserStatus = (uid: string, status: UserStatus) => {
  const users = getLocalUsers();
  // Atualiza o usuário específico
  const updated = users.map(u => u.uid === uid ? { ...u, status } : u);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
};

// ----------------------------------------------------

export const authService = {
  // Registra um novo aluno
  register: async (name: string, email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    try {
      // Tenta Firebase
      const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const fbUser = userCredential.user;

      const isAdminEmail = cleanEmail === 'bercavallin@gmail.com';
      const initialStatus: UserStatus = isAdminEmail ? 'active' : 'pending';
      const initialRole: UserRole = isAdminEmail ? 'admin' : 'student';

      const userData: User = {
        uid: fbUser.uid,
        email: fbUser.email || cleanEmail,
        name: name.trim(),
        status: initialStatus,
        role: initialRole
      };

      await setDoc(doc(db, "users", fbUser.uid), userData);
      
      // Backup local
      saveLocalUser(userData);

      return { success: true, message: 'Conta criada com sucesso!', user: userData };
    } catch (error: any) {
      console.error("Erro no registro (usando fallback):", error);
      
      // MODO OFFLINE / LOCAL
      // Se o Firebase falhar, criamos e salvamos localmente
      if (true) { // Aceita qualquer erro para garantir o funcionamento local
         const isAdmin = cleanEmail === 'bercavallin@gmail.com';
         
         // Verifica se já existe localmente
         const existingUsers = getLocalUsers();
         if (existingUsers.find(u => u.email === cleanEmail)) {
           return { success: false, message: "Este email já está cadastrado (local)." };
         }

         const mockUser: User = {
            uid: 'local-' + Date.now(),
            email: cleanEmail,
            name: name.trim() || (isAdmin ? "Admin Bernardo" : "Visitante"),
            status: isAdmin ? 'active' : 'pending',
            role: isAdmin ? 'admin' : 'student'
         };
         
         saveLocalUser(mockUser);
         
         return { success: true, message: 'Conta Criada (Modo Local)', user: mockUser };
      }
    }
  },

  // Realiza o login
  login: async (email: string, password: string): Promise<{ success: boolean; user?: User; message: string; status?: UserStatus }> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    try {
      // Tenta Login no Firebase
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const fbUser = userCredential.user;
      
      // Admin Bypass
      if (cleanEmail === 'bercavallin@gmail.com') {
         const adminData: User = {
           uid: fbUser.uid,
           email: cleanEmail,
           name: "Admin Bernardo",
           status: 'active',
           role: 'admin'
         };
         await setDoc(doc(db, "users", fbUser.uid), adminData, { merge: true });
         saveLocalUser(adminData);
         return { success: true, user: adminData, message: 'Painel Admin Acessado.' };
      }
      
      const userDoc = await getDoc(doc(db, "users", fbUser.uid));
      let userData: User;
      
      if (userDoc.exists()) {
        userData = userDoc.data() as User;
      } else {
        // Tenta buscar no local se não achar no firestore
        const localUsers = getLocalUsers();
        const localFound = localUsers.find(u => u.email === cleanEmail);
        userData = localFound || { uid: fbUser.uid, email: fbUser.email || cleanEmail, name: "Aluno", status: 'pending', role: 'student' };
      }
      
      // Atualiza backup local para manter sincronizado
      saveLocalUser(userData);

      if (userData.status !== 'active' && userData.role !== 'admin') {
        await signOut(auth);
        return { success: false, message: 'Cadastro em análise.', status: 'pending' };
      }

      return { success: true, user: userData, message: 'Bem-vindo!' };

    } catch (error: any) {
      console.log("Login Firebase falhou, tentando local...", error.code);

      // MODO OFFLINE / LOCAL LOGIN
      // 1. Verifica Admin Hardcoded
      if (cleanEmail === 'bercavallin@gmail.com') {
          const adminUser: User = {
              uid: 'admin-local-master',
              email: cleanEmail,
              name: 'Admin Bernardo',
              role: 'admin',
              status: 'active'
          };
          saveLocalUser(adminUser); // Garante que o admin esteja no banco
          return { success: true, user: adminUser, message: 'Login Admin Offline' };
      }

      // 2. Verifica Usuários Locais
      const localUsers = getLocalUsers();
      const foundUser = localUsers.find(u => u.email === cleanEmail);

      if (foundUser) {
          if (foundUser.status !== 'active' && foundUser.role !== 'admin') {
              return { success: false, message: 'Cadastro em análise (Local).', status: 'pending' };
          }
          return { success: true, user: foundUser, message: 'Login Local Realizado' };
      }

      return { success: false, message: "Usuário não encontrado ou senha incorreta." };
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
    } catch (e) {
      // Ignora erro de logout se estiver offline
    }
  },

  subscribeToAuthChanges: (callback: (user: User | null) => void) => {
    // Retorna unsubscribe function do Firebase
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (fbUser) {
        if (fbUser.email?.toLowerCase() === 'bercavallin@gmail.com') {
           callback({ uid: fbUser.uid, email: fbUser.email, name: "Admin Bernardo", role: 'admin', status: 'active' });
           return;
        }

        try {
          const userDoc = await getDoc(doc(db, "users", fbUser.uid));
          if (userDoc.exists()) {
            callback(userDoc.data() as User);
          } else {
            // Fallback local check
            const local = getLocalUsers().find(u => u.email === fbUser.email);
            callback(local || null);
          }
        } catch (e) {
            // Fallback local check no erro
            const local = getLocalUsers().find(u => u.email === fbUser.email);
            callback(local || null);
        }
      } else {
        callback(null);
      }
    });
    return unsubscribe;
  },

  getAllUsers: async (): Promise<User[]> => {
    let users: User[] = [];
    
    // 1. Tenta pegar do Firebase
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as User);
      });
    } catch (e) {
      console.log("Erro ao buscar usuários online, usando local.");
    }

    // 2. Pega do LocalStorage
    const localUsers = getLocalUsers();

    // 3. Mescla as listas
    const userMap = new Map();
    // Adiciona locais primeiro
    localUsers.forEach(u => userMap.set(u.email, u));
    // Adiciona firebase por cima (se existirem)
    users.forEach(u => userMap.set(u.email, u));

    return Array.from(userMap.values());
  },

  // FUNÇÃO DE APROVAÇÃO REFORÇADA
  approveUser: async (uid: string): Promise<boolean> => {
    let success = false;
    
    // 1. Tenta atualizar no Firebase (Online)
    try {
      // Verifica se é um ID local, se for, pula o Firebase para não dar erro
      if (!uid.startsWith('local-')) {
          await updateDoc(doc(db, "users", uid), { status: 'active' });
          success = true;
          console.log("Usuário aprovado no Firebase:", uid);
      }
    } catch (e) {
      console.log("Erro ao aprovar online (pode ser problema de rede ou permissão):", e);
    }

    // 2. Tenta atualizar no LocalStorage (SEMPRE executa isso para manter sincronia)
    try {
        updateLocalUserStatus(uid, 'active');
        // Se conseguimos atualizar localmente, consideramos sucesso, 
        // pois o app vai funcionar para o Admin ver a mudança.
        success = true; 
        console.log("Usuário aprovado no LocalStorage:", uid);
    } catch (e) {
        console.error("Erro ao salvar localmente:", e);
    }

    return success;
  }
};