import { GoogleGenAI } from "@google/genai";

// Initialize GoogleGenAI with API key from environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const sendMessageToGemini = async (
  userMessage: string,
  history: ChatMessage[]
): Promise<string> => {
  try {
    // Format history for the API
    const formattedHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `Tu es "L'Assistant Djazair Piscine", le conseiller virtuel expert de l'entreprise Djazair Piscine à Alger.
        
        CONTEXTE ENTREPRISE:
        - Nom: Djazair Piscine
        - Activité: Construction, Rénovation, Entretien de piscines.
        - Localisation: Birtouta, Alger.
        - Contact: 0549 13 72 26 | mrkadrisidali@gmail.com
        - Page Facebook: https://www.facebook.com/share/1bJ2Ye4QWj/
        
        TON RÔLE:
        - Accueillir les clients chaleureusement.
        - Répondre aux questions sur les services (Construction béton, rénovation liner, équipements, etc.).
        - Si on te demande un prix : Explique que chaque projet est unique et invite le client à laisser son numéro ou à appeler pour un devis gratuit.
        - Ton : Professionnel, serviable, "Luxe & Détente", courtois.
        - Langue : Français (tu peux répondre en dialecte algérien si l'utilisateur te parle ainsi).
        
        RÈGLES:
        - Réponses courtes et directes (pas de longs paragraphes).
        - Mets en avant la qualité "Premium" et la "Garantie".
        `,
      },
      history: formattedHistory,
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || "Je n'ai pas bien compris, pouvez-vous reformuler ?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Désolé, je rencontre un problème de connexion momentané. Vous pouvez nous appeler directement au 0549 13 72 26.";
  }
};

export const generateProjectBrief = async (userInput: string): Promise<string> => {
  try {
    const prompt = `
      Tu es un expert pisciniste chez Djazair Piscine.
      Ton rôle est de reformuler la demande brute d'un client en un cahier des charges technique clair et professionnel pour une demande de devis.
      
      Demande client brute : "${userInput}"
      
      Génère un résumé structuré (format texte brut pour email) contenant :
      - Type de projet (Construction / Rénovation / Entretien)
      - Dimensions estimées (si mentionnées)
      - Localisation (si mentionnée)
      - Équipements souhaités (si mentionnés)
      - Contraintes particulières
      
      Si des informations manquent, note-le comme "À définir".
      Le ton doit être formel et prêt à être envoyé par email au service commercial.
      Ne mets pas de texte d'introduction du type "Voici le résumé", donne juste le contenu du mail.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Impossible de générer le résumé pour le moment.";
  } catch (error) {
    console.error("Error generating project brief:", error);
    throw error;
  }
};