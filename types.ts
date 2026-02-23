
export type Tab = 'lessons' | 'games' | 'ai';

export type UserStatus = 'pending' | 'active';
export type UserRole = 'admin' | 'student';

export interface User {
  uid?: string; // ID único do Firebase
  email: string;
  name: string;
  status?: UserStatus;
  role?: UserRole;
}

export interface Lesson {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  level: 'Iniciante' | 'Intermediário';
  duration: string;
  completed?: boolean;
  provider?: 'youtube' | 'wistia'; // Novo campo para identificar a fonte do vídeo
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type GameType = 'quiz' | 'memory' | 'notes' | 'chords' | 'playalong' | 'instruments';

export interface Game {
  id: GameType;
  name: string;
  icon: string;
  description: string;
  color: string;
}
