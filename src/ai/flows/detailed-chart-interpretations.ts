'use server';
/**
 * @fileOverview Flow for providing detailed interpretations of a user's birth chart.
 *
 * - detailedChartInterpretations - A function that generates detailed interpretations of a birth chart.
 * - DetailedChartInterpretationsInput - The input type for the detailedChartInterpretations function.
 * - DetailedChartInterpretationsOutput - The return type for the detailedChartInterpretations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetailedChartInterpretationsInputSchema = z.object({
  birthChartData: z.string().describe('Os dados do mapa astral do usuário em formato JSON, incluindo posicionamentos planetários e aspectos.'),
});
export type DetailedChartInterpretationsInput = z.infer<typeof DetailedChartInterpretationsInputSchema>;

const DetailedChartInterpretationsOutputSchema = z.object({
  interpretation: z.string().describe('Interpretação detalhada do mapa astral, cobrindo posicionamentos planetários e aspectos.'),
});
export type DetailedChartInterpretationsOutput = z.infer<typeof DetailedChartInterpretationsOutputSchema>;

export async function detailedChartInterpretations(input: DetailedChartInterpretationsInput): Promise<DetailedChartInterpretationsOutput> {
  return detailedChartInterpretationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detailedChartInterpretationsPrompt',
  input: {schema: DetailedChartInterpretationsInputSchema},
  output: {schema: DetailedChartInterpretationsOutputSchema},
  prompt: `Você é um astrólogo especialista que fornece interpretações detalhadas de mapas astrais.

  Com base nos dados do mapa astral fornecidos, gere uma interpretação abrangente e perspicaz, cobrindo posicionamentos planetários e aspectos.

  Dados do Mapa Astral:
  {{birthChartData}}
  
  Responda em português brasileiro.`,
});

const detailedChartInterpretationsFlow = ai.defineFlow(
  {
    name: 'detailedChartInterpretationsFlow',
    inputSchema: DetailedChartInterpretationsInputSchema,
    outputSchema: DetailedChartInterpretationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
