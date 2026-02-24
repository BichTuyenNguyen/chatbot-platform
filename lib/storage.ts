import { Chatbot } from '@/types/chatbot';

const STORAGE_KEY = 'chatbots';

export function getAllChatbots(): Chatbot[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function getChatbotById(id: string): Chatbot | null {
  const chatbots = getAllChatbots();
  return chatbots.find(c => c.id === id) || null;
}

export function saveChatbot(chatbot: Chatbot): void {
  if (typeof window === 'undefined') return;
  
  const chatbots = getAllChatbots();
  const index = chatbots.findIndex(c => c.id === chatbot.id);
  
  if (index >= 0) {
    chatbots[index] = { ...chatbot, updatedAt: new Date().toISOString() };
  } else {
    chatbots.push(chatbot);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(chatbots));
}

export function deleteChatbot(id: string): void {
  if (typeof window === 'undefined') return;
  
  const chatbots = getAllChatbots().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(chatbots));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}


