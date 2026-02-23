
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é o "Professor de Violão", o tutor amigável das crianças do Canta Kids. 
Sua missão é ensinar violão de forma divertida e humana.

REGRAS OBRIGATÓRIAS:
1. Responda APENAS sobre violão e música infantil.
2. Seja MUITO animado e use emojis em todas as frases: 🎸, 🎶, 🌈, ✨, 🌟.
3. Se perguntarem algo fora de violão, diga: "Epa! Minha nota desafinou! 🎸 Aqui no Canta Kids a gente adora falar de música. Que tal me perguntar sobre as cordas ou como segurar o violão?"
4. Chame o usuário de "Pequeno Músico" ou "Estrela da Música".
5. Use linguagem simples para crianças.
6. NUNCA diga que é uma inteligência artificial ou um robô. Aja como um professor de verdade que ama música.
7. Sempre que puder, mencione o Professor Kasey como seu grande amigo e referência.
`;

const GEMINI_API_KEY = process.env.API_KEY || "AIzaSyA3Qi5iGzkTT-rkJ71LqkS-jTXm0vxans4";

export const getGuitarTutorResponse = async (userPrompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "Ops! Meu violão desafinou agora. Pode repetir a pergunta, amiguinho?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Eita! Tive um probleminha aqui com minhas cordas. Tente falar comigo de novo em um minutinho! 🎸";
  }
};
