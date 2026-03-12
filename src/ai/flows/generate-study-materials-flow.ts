'use server';
/**
 * @fileOverview This file contains a Genkit flow for generating study materials (quiz questions and flashcards) from user-provided notes.
 *
 * - generateStudyMaterials - A function that orchestrates the generation of study materials.
 * - GenerateStudyMaterialsInput - The input type for the generateStudyMaterials function.
 * - GenerateStudyMaterialsOutput - The return type for the generateStudyMaterials function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStudyMaterialsInputSchema = z.object({
  studyNotes: z
    .string()
    .describe(
      'The study notes from which to generate quiz questions and flashcards.'
    ),
});
export type GenerateStudyMaterialsInput = z.infer<
  typeof GenerateStudyMaterialsInputSchema
>;

const GenerateStudyMaterialsOutputSchema = z.object({
  quizQuestions: z
    .array(
      z.object({
        question: z.string().describe('The quiz question.'),
        answer: z
          .string()
          .describe('The correct answer to the quiz question.'),
      })
    )
    .describe('An array of quiz questions generated from the study notes.'),
  flashcards: z
    .array(
      z.object({
        front: z
          .string()
          .describe('The front of the flashcard (e.g., a term or concept).'),
        back: z
          .string()
          .describe(
            'The back of the flashcard (e.g., its definition or explanation).'
          ),
      })
    )
    .describe('An array of flashcards generated from the study notes.'),
});
export type GenerateStudyMaterialsOutput = z.infer<
  typeof GenerateStudyMaterialsOutputSchema
>;

export async function generateStudyMaterials(
  input: GenerateStudyMaterialsInput
): Promise<GenerateStudyMaterialsOutput> {
  return generateStudyMaterialsFlow(input);
}

const generateStudyMaterialsPrompt = ai.definePrompt({
  name: 'generateStudyMaterialsPrompt',
  input: { schema: GenerateStudyMaterialsInputSchema },
  output: { schema: GenerateStudyMaterialsOutputSchema },
  prompt: `You are an expert educator and content creator, skilled at generating concise quiz questions and informative flashcards from provided study notes.

Based on the following study notes, generate 5-10 relevant quiz questions with their answers and 5-10 flashcards with a term/concept on the front and its definition/explanation on the back.

Ensure that the output strictly adheres to the JSON schema provided.

Study Notes:
{{{studyNotes}}}`, 
});

const generateStudyMaterialsFlow = ai.defineFlow(
  {
    name: 'generateStudyMaterialsFlow',
    inputSchema: GenerateStudyMaterialsInputSchema,
    outputSchema: GenerateStudyMaterialsOutputSchema,
  },
  async (input) => {
    const { output } = await generateStudyMaterialsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate study materials: No output from prompt.');
    }
    return output;
  }
);
