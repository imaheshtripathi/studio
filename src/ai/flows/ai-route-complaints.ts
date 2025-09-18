// This is a server-side file.
'use server';

/**
 * @fileOverview This file defines a Genkit flow for automatically routing complaints to the appropriate municipal office using AI.
 *
 * - aiRouteComplaint - A function that takes the complaint text as input and returns the ID of the most relevant office.
 * - AIRouteComplaintInput - The input type for the aiRouteComplaint function.
 * - AIRouteComplaintOutput - The return type for the aiRouteComplaint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIRouteComplaintInputSchema = z.object({
  complaintText: z.string().describe('The text of the complaint.'),
  location: z.string().optional().describe('The location of the complaint, if available.'),
});
export type AIRouteComplaintInput = z.infer<typeof AIRouteComplaintInputSchema>;

const AIRouteComplaintOutputSchema = z.object({
  officeId: z.string().describe('The ID of the most relevant municipal office to handle the complaint.'),
  reason: z.string().describe('Reasoning behind choosing this office to handle the complaint.')
});
export type AIRouteComplaintOutput = z.infer<typeof AIRouteComplaintOutputSchema>;

export async function aiRouteComplaint(input: AIRouteComplaintInput): Promise<AIRouteComplaintOutput> {
  return aiRouteComplaintFlow(input);
}

const aiRouteComplaintPrompt = ai.definePrompt({
  name: 'aiRouteComplaintPrompt',
  input: {schema: AIRouteComplaintInputSchema},
  output: {schema: AIRouteComplaintOutputSchema},
  prompt: `You are an AI assistant designed to route citizen complaints to the appropriate municipal office in Jharkhand, India.

  The user has submitted the following complaint:
  Complaint Text: {{{complaintText}}}
  Location: {{{location}}}

  Based on the complaint text, determine the most relevant municipal office to handle the complaint. Return the office ID and a brief explanation of your reasoning.
  Avoid routing complaints related to Central or State government to municipal offices. Assume all complaints are related to municipal services unless specified otherwise.
  Respond ONLY with the JSON object.`, 
});

const aiRouteComplaintFlow = ai.defineFlow(
  {
    name: 'aiRouteComplaintFlow',
    inputSchema: AIRouteComplaintInputSchema,
    outputSchema: AIRouteComplaintOutputSchema,
  },
  async input => {
    const {output} = await aiRouteComplaintPrompt(input);
    return output!;
  }
);
