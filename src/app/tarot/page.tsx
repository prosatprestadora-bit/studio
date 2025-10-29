'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { tarotReading, type TarotReadingOutput } from '@/ai/flows/tarot-reading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Wand2, Loader2, Shuffle, AlertCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

const majorArcana = [
  "O Louco", "O Mago", "A Sacerdotisa", "A Imperatriz", "O Imperador",
  "O Papa", "Os Amantes", "O Carro", "A Justiça", "O Eremita",
  "A Roda da Fortuna", "A Força", "O Enforcado", "A Morte", "A Temperança",
  "O Diabo", "A Torre", "A Estrela", "A Lua", "O Sol", "O Julgamento", "O Mundo"
];

const getRandomCard = () => {
    // This needs to run on the client only after mount to avoid hydration mismatch
    return majorArcana[Math.floor(Math.random() * majorArcana.length)];
}


export default function TarotPage() {
  const [interpretation, setInterpretation] = useState<TarotReadingOutput | null>(null);
  const [drawnCard, setDrawnCard] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiKeyConfigured, setIsApiKeyConfigured] = useState<boolean | null>(null);
  const [isClient, setIsClient] = useState(false);

  const cardBackImage = useMemo(() => PlaceHolderImages.find(img => img.id === 'tarot-card-back'), []);

  useEffect(() => {
    setIsClient(true);
    const storedApiKey = localStorage.getItem('gemini-api-key');
    setIsApiKeyConfigured(!!storedApiKey);
  }, []);

  async function handleDrawCard() {
    if (!isApiKeyConfigured) {
      setError('Por favor, configure sua chave de API na página de Configurações para ler as cartas de tarô.');
      setDrawnCard('Erro de Configuração'); // Para mostrar a tela de erro
      return;
    }
    
    const card = getRandomCard();
    setDrawnCard(card);
    setLoading(true);
    setError(null);
    setInterpretation(null);

    try {
      const result = await tarotReading({ cardName: card });
      setInterpretation(result);
    } catch (e: any) {
      const errorMessage = e.message || '';
      if (errorMessage.includes('API key') || errorMessage.includes('suspended') || errorMessage.includes('expired')) {
        setError('Sua chave de API é inválida ou expirou. Por favor, gere uma nova chave no Google AI Studio e atualize-a na página de Configurações.');
      } else {
        setError('Falha ao obter a interpretação da sua carta. Por favor, tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setDrawnCard(null);
    setInterpretation(null);
    setError(null);
    setLoading(false);
  }
  
  if (!isClient) {
     return (
        <div className="container mx-auto max-w-4xl space-y-8">
            <header className="space-y-2">
                <Skeleton className="h-12 w-2/3" />
                <Skeleton className="h-6 w-1/3" />
            </header>
            <div className="flex justify-center">
                <Card className="w-full max-w-sm text-center">
                    <CardHeader>
                        <Skeleton className="h-8 w-3/4 mx-auto" />
                        <Skeleton className="h-4 w-1/2 mx-auto" />
                    </CardHeader>
                    <CardContent className="flex flex-col items-center gap-4">
                        <Skeleton className="w-[200px] h-[340px] rounded-lg" />
                        <Skeleton className="h-12 w-40" />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Leitura de Tarô do Dia</h1>
        <p className="text-lg text-muted-foreground">Puxe uma carta para receber sua mensagem cósmica.</p>
      </header>

      <div className="flex justify-center">
        {!drawnCard ? (
          <Card className="w-full max-w-sm text-center">
             <CardHeader>
                <CardTitle>Sua Carta do Dia</CardTitle>
                <CardDescription>Concentre-se em sua pergunta e puxe uma carta.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                {cardBackImage && (
                    <div className="relative w-[200px] h-[340px] rounded-lg overflow-hidden shadow-lg">
                        <Image
                            src={cardBackImage.imageUrl}
                            alt={cardBackImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={cardBackImage.imageHint}
                        />
                    </div>
                )}
              <Button onClick={handleDrawCard} disabled={loading} size="lg" className="mt-4">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Puxar uma Carta
              </Button>
               {isApiKeyConfigured === false && (
                    <Alert className="mt-4 text-left">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Funcionalidade Desativada</AlertTitle>
                        <AlertDescription>
                        Configure uma chave de API para usar a leitura de tarô.
                        <Button variant="link" asChild className="p-0 h-auto mt-1 block">
                            <Link href="/settings">Ir para Configurações</Link>
                        </Button>
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>
          </Card>
        ) : (
          <div className="w-full space-y-6">
            {loading && drawnCard && <InterpretationSkeleton cardName={drawnCard} />}
            {error && <InterpretationError message={error} onReset={handleReset} />}
            {interpretation && !loading && drawnCard && (
              <InterpretationResult 
                interpretation={interpretation.interpretation} 
                cardName={drawnCard} 
                onReset={handleReset}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const InterpretationSkeleton = ({ cardName }: { cardName: string }) => (
    <Card className="w-full">
        <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">{cardName}</CardTitle>
            <Skeleton className="h-4 w-2/3 mx-auto mt-2" />
        </CardHeader>
        <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="pt-4 space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        </CardContent>
    </Card>
)

const InterpretationError = ({ message, onReset }: { message: string, onReset: () => void }) => (
  <div className="w-full text-center space-y-4">
    <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Erro na Leitura</AlertTitle>
        <AlertDescription>
          {message}
           {message.includes("chave de API") && (
            <Button variant="link" asChild className="p-0 h-auto mt-2">
                <Link href="/settings">Ir para Configurações</Link>
            </Button>
          )}
        </AlertDescription>
    </Alert>
    <Button onClick={onReset} variant="outline">
      <Shuffle className="mr-2 h-4 w-4"/>
      Tentar Novamente
    </Button>
  </div>
)

const InterpretationResult = ({ interpretation, cardName, onReset }: { interpretation: string; cardName: string, onReset: () => void }) => {
  const cardImage = PlaceHolderImages.find(img => img.id === 'tarot-reading');

  return (
    <Card className="animate-in fade-in-50 duration-500 w-full">
        <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">{cardName}</CardTitle>
            <CardDescription>Sua carta para hoje.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {cardImage && (
                <div className="relative w-[150px] h-[255px] md:w-[200px] md:h-[340px] rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                    <Image
                        src={cardImage.imageUrl}
                        alt={cardImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={cardImage.imageHint}
                    />
                </div>
            )}
            <div className="prose prose-invert max-w-none text-lg leading-relaxed space-y-4">
              {interpretation.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph.replace(/\n/g, ' ')}</p>
              ))}
            </div>
        </CardContent>
        <div className="p-6 pt-0 flex justify-center">
            <Button onClick={onReset} variant="outline">
              <Shuffle className="mr-2 h-4 w-4"/>
              Puxar Outra Carta
            </Button>
        </div>
    </Card>
  )
}
