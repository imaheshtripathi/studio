export interface ChatState {
    messages: {
      role: 'user' | 'assistant';
      content: string;
    }[];
  }