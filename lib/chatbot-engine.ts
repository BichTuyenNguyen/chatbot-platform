import { Chatbot, ChatbotResponse } from '@/types/chatbot';

export function findResponse(message: string, chatbot: Chatbot): string {
  const normalizedMessage = message.toLowerCase().trim();
  
  // Check each response rule
  for (const response of chatbot.responses) {
    const trigger = response.trigger.toLowerCase();
    
    if (response.type === 'exact' && normalizedMessage === trigger) {
      return response.response;
    }
    
    if (response.type === 'contains' && normalizedMessage.includes(trigger)) {
      return response.response;
    }
  }
  
  // Default response if no match found
  return "I'm sorry, I didn't understand that. Can you please rephrase?";
}


