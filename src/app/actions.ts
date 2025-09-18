// This is a server-side file.
'use server';

import { faqChatbot, FAQChatbotInput } from '@/ai/flows/ai-faq-chatbot';
import { aiIssueSuggestion, AIIssueSuggestionInput } from '@/ai/flows/ai-issue-suggestion';

export async function getFaqResponse(input: FAQChatbotInput): Promise<{answer?: string, error?: string}> {
  try {
    const response = await faqChatbot(input);
    return { answer: response.answer };
  } catch (error) {
    console.error('Error calling FAQ chatbot:', error);
    return { error: 'Sorry, I am having trouble connecting to my knowledge base. Please try again later.' };
  }
}

export async function getIssueSuggestion(input: AIIssueSuggestionInput): Promise<{suggestion?: string, error?: string}> {
    try {
        const response = await aiIssueSuggestion(input);
        return { suggestion: response.suggestion };
    } catch (error) {
        console.error('Error getting AI suggestion:', error);
        return { error: 'Could not retrieve an AI suggestion at this time.' };
    }
}
