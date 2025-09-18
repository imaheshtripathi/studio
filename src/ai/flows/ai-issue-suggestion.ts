'use server';

/**
 * @fileOverview Provides AI-powered suggestions for resolving civic issues.
 * 
 * - aiIssueSuggestion - A function that returns a suggested resolution for a given issue.
 * - AIIssueSuggestionInput - The input type for the aiIssueSuggestion function.
 * - AIIssueSuggestionOutput - The return type for the aiIssueSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const AIIssueSuggestionInputSchema = z.object({
  title: z.string().describe('The title of the civic issue.'),
  description: z.string().describe('The detailed description of the civic issue.'),
});
export type AIIssueSuggestionInput = z.infer<typeof AIIssueSuggestionInputSchema>;

export const AIIssueSuggestionOutputSchema = z.object({
  suggestion: z.string().describe('An AI-generated suggestion for how to resolve the issue, based on past data.'),
});
export type AIIssueSuggestionOutput = z.infer<typeof AIIssueSuggestionOutputSchema>;

export async function aiIssueSuggestion(input: AIIssueSuggestionInput): Promise<AIIssueSuggestionOutput> {
  return aiIssueSuggestionFlow(input);
}

const suggestionPrompt = ai.definePrompt({
    name: 'aiIssueSuggestionPrompt',
    input: { schema: AIIssueSuggestionInputSchema },
    output: { schema: AIIssueSuggestionOutputSchema },
    prompt: `You are an AI assistant for government officials in Jharkhand, India, using the JanMitra app.
    Your task is to provide helpful suggestions for resolving civic issues reported by citizens.
    
    You have access to a knowledge base of previously resolved issues. Use this knowledge to provide a concise and actionable suggestion for the new issue.
    
    Here is the knowledge base of past issues and their resolutions:
    - Issue: "Large pothole on Main Road" -> Resolution: "Dispatched Public Works Department team. The pothole was filled with asphalt and compacted. Completed in 36 hours."
    - Issue: "Streetlight not working" -> Resolution: "Contacted the municipal electricity department. A technician replaced the faulty bulb. Completed in 24 hours."
    - Issue: "Garbage not collected" -> Resolution: "Informed the sanitation department supervisor. A collection truck was immediately sent to the location. The area was cleared in 4 hours."
    - Issue: "Broken playground swing" -> Resolution: "The parks and recreation department was notified. A maintenance team was sent to repair the swing set. Completed in 48 hours."
    - Issue: "Water logging after rain" -> Resolution: "The drainage department cleared a blocked drain that was causing the water logging. Completed in 2 days."

    Now, based on that knowledge, provide a resolution suggestion for the following new issue:
    
    Issue Title: {{{title}}}
    Issue Description: {{{description}}}
    
    Provide a brief, one-sentence suggestion. For example: "Based on similar issues, the typical resolution involves the Public Works Department and takes about 36 hours."
    `,
});

const aiIssueSuggestionFlow = ai.defineFlow(
  {
    name: 'aiIssueSuggestionFlow',
    inputSchema: AIIssueSuggestionInputSchema,
    outputSchema: AIIssueSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await suggestionPrompt(input);
    return output!;
  }
);
