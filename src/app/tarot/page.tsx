'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2, Shuffle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { tarotInterpretations } from '@/lib/static-interpretations';
import { ProtectedRoute } from '@/components/auth/protected-route';


const majorArcana = Object.keys(tarotInterpretations) as (keyof typeof tarotInterpretations)[];

const getRandomCard = () => {
    // This needs to run on the client only after mount to avoid hydration mismatch
    return majorArcana[Math.floor(Math.random() * majorArcana.length)];
}

function TarotPageContent() {
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [drawnCard, setDrawnCard] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  const cardBackImage = useMemo(() => PlaceHolderImages.find(img => img.id === 'tarot-card-back'), []);

  useEffect(() => {
    setIsClient(true);
  }, []);

  function handleDrawCard() {
    const card = getRandomCard();
    setDrawnCard(card);
    setInterpretation(tarotInterpretations[card as keyof typeof tarotInterpretations]);
  }

  function handleReset() {
    setDrawnCard(null);
    setInterpretation(null);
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
              <Button onClick={handleDrawCard} size="lg" className="mt-4">
                <Wand2 className="mr-2 h-4 w-4" />
                Puxar uma Carta
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="w-full space-y-6">
            {interpretation && drawnCard && (
              <InterpretationResult 
                interpretation={interpretation} 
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
                <p key={index}>{paragraph}</p>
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

export default function TarotPage() {
    return (
        <ProtectedRoute>
            <TarotPageContent />
        </ProtectedRoute>
    );
}
