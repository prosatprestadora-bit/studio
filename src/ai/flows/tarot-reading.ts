'use server';
/**
 * @fileOverview Flow for interpreting a drawn Tarot card.
 *
 * - tarotReading - A function that provides an interpretation for a Tarot card.
 * - TarotReadingInput - The input type for the tarotReading function.
 * - TarotReadingOutput - The return type for the tarotReading function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TarotReadingInputSchema = z.object({
  cardName: z.string().describe('O nome da carta de Tarô sorteada.'),
});
export type TarotReadingInput = z.infer<typeof TarotReadingInputSchema>;

const TarotReadingOutputSchema = z.object({
  interpretation: z.string().describe('A interpretação da carta de Tarô, cobrindo seus significados e conselhos.'),
});
export type TarotReadingOutput = z.infer<typeof TarotReadingOutputSchema>;

export async function tarotReading(input: TarotReadingInput): Promise<TarotReadingOutput> {
  return tarotReadingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tarotReadingPrompt',
  input: {schema: TarotReadingInputSchema},
  output: {schema: TarotReadingOutputSchema},
  prompt: `Você é um tarólogo experiente. Forneça uma interpretação inspiradora e clara para a seguinte carta de Tarô: {{{cardName}}}.

  Explique os principais significados da carta, incluindo os aspectos de luz e sombra. Ofereça um conselho prático baseado na energia da carta para o dia do consulente.

  Responda em português brasileiro.`,
});

const tarotReadingFlow = ai.defineFlow(
  {
    name: 'tarotReadingFlow',
    inputSchema: TarotReadingInputSchema,
    outputSchema: TarotReadingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
