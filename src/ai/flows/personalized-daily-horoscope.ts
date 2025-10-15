'use server';
/**
 * @fileOverview A personalized daily horoscope AI agent.
 *
 * - personalizedDailyHoroscope - A function that generates a personalized daily horoscope.
 * - PersonalizedDailyHoroscopeInput - The input type for the personalizedDailyHoroscope function.
 * - PersonalizedDailyHoroscopeOutput - The return type for the personalizedDailyHoroscope function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDailyHoroscopeInputSchema = z.object({
  birthChartData: z.string().describe('The user birth chart data.'),
  currentDate: z.string().describe('The current date.'),
});
export type PersonalizedDailyHoroscopeInput = z.infer<typeof PersonalizedDailyHoroscopeInputSchema>;

const PersonalizedDailyHoroscopeOutputSchema = z.object({
  horoscope: z.string().describe('The personalized daily horoscope.'),
});
export type PersonalizedDailyHoroscopeOutput = z.infer<typeof PersonalizedDailyHoroscopeOutputSchema>;

export async function personalizedDailyHoroscope(
  input: PersonalizedDailyHoroscopeInput
): Promise<PersonalizedDailyHoroscopeOutput> {
  return personalizedDailyHoroscopeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedDailyHoroscopePrompt',
  input: {schema: PersonalizedDailyHoroscopeInputSchema},
  output: {schema: PersonalizedDailyHoroscopeOutputSchema},
  prompt: `You are an expert astrologer providing personalized daily horoscopes based on the user's birth chart data and the current date.

  Birth Chart Data: {{{birthChartData}}}
  Current Date: {{{currentDate}}}

  Provide a personalized daily horoscope that offers insights and guidance for the day.
  The horoscope should be concise and relevant to the user's astrological profile.
  `,
});

const personalizedDailyHoroscopeFlow = ai.defineFlow(
  {
    name: 'personalizedDailyHoroscopeFlow',
    inputSchema: PersonalizedDailyHoroscopeInputSchema,
    outputSchema: PersonalizedDailyHoroscopeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
