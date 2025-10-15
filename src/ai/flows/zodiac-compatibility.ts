'use server';
/**
 * @fileOverview Flow for checking compatibility between two zodiac signs.
 *
 * - checkZodiacCompatibility - A function that generates a compatibility analysis.
 * - ZodiacCompatibilityInput - The input type for the checkZodiacCompatibility function.
 * - ZodiacCompatibilityOutput - The return type for the checkZodiacCompatibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ZodiacCompatibilityInputSchema = z.object({
  sign1: z.string().describe('O primeiro signo do zodíaco.'),
  sign2: z.string().describe('O segundo signo do zodíaco.'),
});
export type ZodiacCompatibilityInput = z.infer<typeof ZodiacCompatibilityInputSchema>;

const ZodiacCompatibilityOutputSchema = z.object({
  compatibility: z.string().describe('Uma análise detalhada da compatibilidade entre os dois signos, destacando pontos fortes e desafios.'),
});
export type ZodiacCompatibilityOutput = z.infer<typeof ZodiacCompatibilityOutputSchema>;

export async function checkZodiacCompatibility(input: ZodiacCompatibilityInput): Promise<ZodiacCompatibilityOutput> {
  return zodiacCompatibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'zodiacCompatibilityPrompt',
  input: {schema: ZodiacCompatibilityInputSchema},
  output: {schema: ZodiacCompatibilityOutputSchema},
  prompt: `Você é um astrólogo especialista em sinastria amorosa e compatibilidade de signos.

  Analise a compatibilidade entre {{sign1}} e {{sign2}}.

  Forneça uma análise de compatibilidade que cubra os seguintes pontos:
  1.  **Combinação de Elementos:** Como os elementos (Fogo, Terra, Ar, Água) dos dois signos interagem.
  2.  **Pontos Fortes da Relação:** Onde essa combinação brilha? Quais são as afinidades naturais?
  3.  **Desafios Potenciais:** Quais são os pontos de atrito e as diferenças que podem precisar de atenção?
  4.  **Conselho Astrológico:** Dê um conselho para que a relação entre {{sign1}} e {{sign2}} floresça.

  Seja perspicaz, encorajador e claro na sua análise.
  Responda em português brasileiro.`,
});

const zodiacCompatibilityFlow = ai.defineFlow(
  {
    name: 'zodiacCompatibilityFlow',
    inputSchema: ZodiacCompatibilityInputSchema,
    outputSchema: ZodiacCompatibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
