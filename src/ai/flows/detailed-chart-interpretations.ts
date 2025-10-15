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
  birthChartData: z.string().describe('The user\'s birth chart data in JSON format, including planetary placements and aspects.'),
});
export type DetailedChartInterpretationsInput = z.infer<typeof DetailedChartInterpretationsInputSchema>;

const DetailedChartInterpretationsOutputSchema = z.object({
  interpretation: z.string().describe('Detailed interpretation of the birth chart, covering planetary placements and aspects.'),
});
export type DetailedChartInterpretationsOutput = z.infer<typeof DetailedChartInterpretationsOutputSchema>;

export async function detailedChartInterpretations(input: DetailedChartInterpretationsInput): Promise<DetailedChartInterpretationsOutput> {
  return detailedChartInterpretationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detailedChartInterpretationsPrompt',
  input: {schema: DetailedChartInterpretationsInputSchema},
  output: {schema: DetailedChartInterpretationsOutputSchema},
  prompt: `You are an expert astrologer providing detailed interpretations of birth charts.

  Based on the provided birth chart data, generate a comprehensive and insightful interpretation, covering planetary placements and aspects.

  Birth Chart Data:
  {{birthChartData}}`,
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
