'use server';

/**
 * @fileOverview An AI agent that answers questions about obscure or less-known aspects of the Harry Potter universe.
 *
 * - answerHarryPotterQuestions - A function that answers user questions about the Harry Potter universe.
 * - AnswerHarryPotterQuestionsInput - The input type for the answerHarryPotterQuestions function.
 * - AnswerHarryPotterQuestionsOutput - The return type for the answerHarryPotterQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerHarryPotterQuestionsInputSchema = z.object({
  question: z.string().describe('The question about the Harry Potter universe.'),
});
export type AnswerHarryPotterQuestionsInput = z.infer<
  typeof AnswerHarryPotterQuestionsInputSchema
>;

const AnswerHarryPotterQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerHarryPotterQuestionsOutput = z.infer<
  typeof AnswerHarryPotterQuestionsOutputSchema
>;

export async function answerHarryPotterQuestions(
  input: AnswerHarryPotterQuestionsInput
): Promise<AnswerHarryPotterQuestionsOutput> {
  return answerHarryPotterQuestionsFlow(input);
}

const answerHarryPotterQuestionsPrompt = ai.definePrompt({
  name: 'answerHarryPotterQuestionsPrompt',
  input: {schema: AnswerHarryPotterQuestionsInputSchema},
  output: {schema: AnswerHarryPotterQuestionsOutputSchema},
  prompt: `You are an expert on the Harry Potter universe. Answer the following question to the best of your ability.\n\nQuestion: {{{question}}}`,
});

const answerHarryPotterQuestionsFlow = ai.defineFlow(
  {
    name: 'answerHarryPotterQuestionsFlow',
    inputSchema: AnswerHarryPotterQuestionsInputSchema,
    outputSchema: AnswerHarryPotterQuestionsOutputSchema,
  },
  async input => {
    const {output} = await answerHarryPotterQuestionsPrompt(input);
    return output!;
  }
);
