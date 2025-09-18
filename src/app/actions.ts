// This is a server-side file.
'use server';

import { faqChatbot, FAQChatbotInput } from '@/ai/flows/ai-faq-chatbot';

export interface ChatState {
  messages: {
    role: 'user' | 'assistant';
    content: string;
  }[];
}

export async function getFaqResponse(input: FAQChatbotInput): Promise<{answer?: string, error?: string}> {
  try {
    const response = await faqChatbot(input);
    return { answer: response.answer };
  } catch (error) {
    console.error('Error calling FAQ chatbot:', error);
    return { error: 'Sorry, I am having trouble connecting to my knowledge base. Please try again later.' };
  }
}
