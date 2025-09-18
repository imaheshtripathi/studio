'use server';

/**
 * @fileOverview An AI-powered FAQ chatbot for the JanMitra app.
 *
 * - faqChatbot - A function that answers user questions about the app and civic issues.
 * - FAQChatbotInput - The input type for the faqChatbot function.
 * - FAQChatbotOutput - The return type for the faqChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FAQChatbotInputSchema = z.object({
  query: z.string().describe('The user query about the JanMitra app or civic issues.'),
});
export type FAQChatbotInput = z.infer<typeof FAQChatbotInputSchema>;

const FAQChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type FAQChatbotOutput = z.infer<typeof FAQChatbotOutputSchema>;

export async function faqChatbot(input: FAQChatbotInput): Promise<FAQChatbotOutput> {
  return faqChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqChatbotPrompt',
  input: {schema: FAQChatbotInputSchema},
  output: {schema: FAQChatbotOutputSchema},
  prompt: `You are a chatbot for the JanMitra app, which empowers citizens of Jharkhand to report civic issues to municipal authorities.
  Your goal is to answer user questions about the app and civic issues in a helpful and informative way.
  Use the following information about JanMitra to answer the user's question:

  - JanMitra's mission is to empower citizens to report civic issues and improve local governance.
  - Citizens can report issues such as potholes, garbage, broken streetlights, and sanitation problems.
  - The app provides real-time tracking of complaint progress.
  - AI auto-routes complaints to the nearest municipal office.
  - The app includes citizen and government dashboards.
  - OTP and Aadhaar verification are used for security.

  Question: {{{query}}}

  Answer:`, // Keep this prompt simple
});

const faqChatbotFlow = ai.defineFlow(
  {
    name: 'faqChatbotFlow',
    inputSchema: FAQChatbotInputSchema,
    outputSchema: FAQChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
