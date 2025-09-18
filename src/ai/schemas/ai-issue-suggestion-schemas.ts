/**
 * @fileOverview This file defines the Zod schemas and TypeScript types for the AI issue suggestion flow.
 *
 * - AIIssueSuggestionInputSchema - The Zod schema for the input of the AI issue suggestion flow.
 * - AIIssueSuggestionInput - The TypeScript type for the input of the AI issue suggestion flow.
 * - AIIssueSuggestionOutputSchema - The Zod schema for the output of the AI issue suggestion flow.
 * - AIIssueSuggestionOutput - The TypeScript type for the output of the AI issue suggestion flow.
 */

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
