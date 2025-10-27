import {genkit, type GenkitOptions} from 'genkit';
import {googleAI, type GoogleAIOptions} from '@genkit-ai/google-genai';

// Esta função é exportada para permitir a inicialização dinâmica com uma chave de API.
export function configureGenkit(apiKey?: string) {
  const plugins: GenkitOptions['plugins'] = [];

  if (apiKey) {
    const googleAIOptions: GoogleAIOptions = { apiKey };
    plugins.push(googleAI(googleAIOptions));
  } else {
    // Se não houver chave, podemos inicializar sem o plugin 
    // ou com uma configuração padrão que pode falhar graciosamente.
    // Neste caso, vamos apenas registrar um aviso.
    console.warn("Aviso: O plugin GoogleAI não foi inicializado porque nenhuma chave de API foi fornecida.");
  }
  
  return genkit({
    plugins,
    model: 'googleai/gemini-2.5-flash',
  });
}

// Exportamos uma instância padrão que pode ser usada em cenários sem chave,
// embora as chamadas de modelo provavelmente falhem.
export const ai = configureGenkit();
