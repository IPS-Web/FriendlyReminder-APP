'use server';

/**
 * @fileOverview Summarizes call notes from the appointment scheduling agent.
 *
 * - summarizeCallNotes - A function that summarizes call notes.
 * - SummarizeCallNotesInput - The input type for the summarizeCallNotes function.
 * - SummarizeCallNotesOutput - The return type for the summarizeCallNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCallNotesInputSchema = z.object({
  callNotes: z
    .string()
    .describe('The call notes from the appointment scheduling agent.'),
});
export type SummarizeCallNotesInput = z.infer<typeof SummarizeCallNotesInputSchema>;

const SummarizeCallNotesOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the key details from the call notes.'),
});
export type SummarizeCallNotesOutput = z.infer<typeof SummarizeCallNotesOutputSchema>;

export async function summarizeCallNotes(input: SummarizeCallNotesInput): Promise<SummarizeCallNotesOutput> {
  return summarizeCallNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCallNotesPrompt',
  input: {schema: SummarizeCallNotesInputSchema},
  output: {schema: SummarizeCallNotesOutputSchema},
  prompt: `You are an expert summarizer who can distill key information from call notes.

  Summarize the following call notes from an appointment scheduling agent:

  Call Notes: {{{callNotes}}}

  Provide a concise summary of the key details of the conversation, including the service requested, date and time of the appointment (if scheduled), and the caller's name and phone number.
`,
});

const summarizeCallNotesFlow = ai.defineFlow(
  {
    name: 'summarizeCallNotesFlow',
    inputSchema: SummarizeCallNotesInputSchema,
    outputSchema: SummarizeCallNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
