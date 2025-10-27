'use server';
/**
 * @fileOverview A personalized daily horoscope AI agent.
 *
 * - personalizedDailyHoroscope - A function that generates a personalized daily horoscope.
 * - PersonalizedDailyHoroscopeInput - The input type for the personalizedDailyHoroscope function.
 * - PersonalizedDailyHoroscopeOutput - The return type for the personalizedDailyHoroscope function.
 */

import { configureGenkit } from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDailyHoroscopeInputSchema = z.object({
  birthChartData: z.string().describe('Os dados do mapa astral do usuário.'),
  currentDate: z.string().describe('A data atual.'),
  apiKey: z.string().optional().describe('Chave de API do Google AI'),
});
export type PersonalizedDailyHoroscopeInput = z.infer<typeof PersonalizedDailyHoroscopeInputSchema>;

const PersonalizedDailyHoroscopeOutputSchema = z.object({
  horoscope: z.string().describe('O horóscopo diário personalizado.'),
});
export type PersonalizedDailyHoroscopeOutput = z.infer<typeof PersonalizedDailyHoroscopeOutputSchema>;

export async function personalizedDailyHoroscope(
  input: PersonalizedDailyHoroscopeInput
): Promise<PersonalizedDailyHoroscopeOutput> {
  const { apiKey, ...promptData } = input;
  const ai = configureGenkit(apiKey);

  const prompt = ai.definePrompt({
    name: 'personalizedDailyHoroscopePrompt',
    input: {schema: PersonalizedDailyHoroscopeInputSchema.omit({ apiKey: true })},
    output: {schema: PersonalizedDailyHoroscopeOutputSchema},
    prompt: `Você é um astrólogo especialista que fornece horóscopos diários personalizados com base nos dados do mapa astral do usuário e na data atual.

    Dados do Mapa Astral: {{{birthChartData}}}
    Data Atual: {{{currentDate}}}

    Forneça um horóscopo diário personalizado que ofereça insights e orientações para o dia.
    O horóscopo deve ser conciso e relevante para o perfil astrológico do usuário.
    Responda em português brasileiro.
    `,
  });

  const {output} = await prompt(promptData);
  return output!;
}
