export interface Chatbot {
  id: string;
  name: string;
  description: string;
  welcomeMessage: string;
  primaryColor: string;
  avatar?: string;
  responses: ChatbotResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface ChatbotResponse {
  id: string;
  trigger: string; // keyword or phrase that triggers this response
  response: string; // the response message
  type: 'exact' | 'contains'; // match type
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}


