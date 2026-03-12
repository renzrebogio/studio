'use server';
/**
 * @fileOverview A Genkit flow for summarizing user-provided study notes.
 *
 * - summarizeNotes - A function that handles the note summarization process.
 * - SummarizeNotesInput - The input type for the summarizeNotes function.
 * - SummarizeNotesOutput - The return type for the summarizeNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNotesInputSchema = z
  .object({
    textNotes: z
      .string()
      .optional()
      .describe('Text content of the study notes.'),
    photoDataUri: z
      .string()
      .optional()
      .describe(
        "A photo of handwritten notes, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
  })
  .refine(input => input.textNotes || input.photoDataUri, {
    message: 'Either textNotes or photoDataUri must be provided.',
    path: ['textNotes', 'photoDataUri'],
  });
export type SummarizeNotesInput = z.infer<typeof SummarizeNotesInputSchema>;

const SummarizeNotesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided notes.'),
});
export type SummarizeNotesOutput = z.infer<typeof SummarizeNotesOutputSchema>;

export async function summarizeNotes(
  input: SummarizeNotesInput
): Promise<SummarizeNotesOutput> {
  return summarizeNotesFlow(input);
}

const summarizeNotesPrompt = ai.definePrompt({
  name: 'summarizeNotesPrompt',
  input: {schema: SummarizeNotesInputSchema},
  output: {schema: SummarizeNotesOutputSchema},
  prompt: `You are an expert at summarizing educational content. Your task is to condense the provided study notes into a concise summary, focusing on the main points and key information.

Only output the summary, without any additional conversational text.

Notes:
{{#if textNotes}}
{{{textNotes}}}
{{/if}}
{{#if photoDataUri}}
{{media url=photoDataUri}}
{{/if}}
`,
});

const summarizeNotesFlow = ai.defineFlow(
  {
    name: 'summarizeNotesFlow',
    inputSchema: SummarizeNotesInputSchema,
    outputSchema: SummarizeNotesOutputSchema,
  },
  async input => {
    const {output} = await summarizeNotesPrompt(input);
    return output!;
  }
);
