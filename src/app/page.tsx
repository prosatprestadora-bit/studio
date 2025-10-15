'use client';

import { useState, useEffect } from 'react';
import { personalizedDailyHoroscope, type PersonalizedDailyHoroscopeOutput } from '@/ai/flows/personalized-daily-horoscope';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles } from 'lucide-react';

// Mock user birth chart data. In a real app, this would be fetched for the logged-in user.
const mockBirthChartData = JSON.stringify({
  sol: 'Leão',
  lua: 'Escorpião',
  ascendente: 'Aquário',
  planetas: {
    Mercurio: 'Leão',
    Venus: 'Câncer',
    Marte: 'Virgem',
  },
  aspectos: [
    { planeta1: 'Sol', aspecto: 'Trígono', planeta2: 'Marte' },
    { planeta1: 'Lua', aspecto: 'Quadratura', planeta2: 'Sol' },
  ],
});


export default function DashboardPage() {
  const [horoscope, setHoroscope] = useState<PersonalizedDailyHoroscopeOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    setCurrentDate(today.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }));

    async function getHoroscope() {
      try {
        setLoading(true);
        setError(null);
        const result = await personalizedDailyHoroscope({
          birthChartData: mockBirthChartData,
          currentDate: new Date().toISOString().split('T')[0],
        });
        setHoroscope(result);
      } catch (e) {
        setError('Falha ao gerar seu horóscopo personalizado. Por favor, tente novamente mais tarde.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    getHoroscope();
  }, []);

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Sua Leitura Diária</h1>
        <p className="text-lg text-muted-foreground">{currentDate || 'Carregando data...'}</p>
      </header>

      <Card className="bg-card/50 border-primary/20 shadow-lg shadow-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Sparkles className="text-primary" />
            Horóscopo Personalizado
          </CardTitle>
          <CardDescription>Insights para o seu dia, adaptados ao seu mapa astral único.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && <HoroscopeSkeleton />}
          {error && <HoroscopeError message={error} />}
          {horoscope && (
            <p className="text-lg leading-relaxed">{horoscope.horoscope}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

const HoroscopeSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-4 w-3/4" />
  </div>
);

const HoroscopeError = ({ message }: { message: string }) => (
  <Alert variant="destructive">
    <AlertTitle>Ah, não!</AlertTitle>
    <AlertDescription>{message}</AlertDescription>
  </Alert>
);
