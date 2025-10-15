'use client';

import { useState, useEffect } from 'react';
import { personalizedDailyHoroscope, type PersonalizedDailyHoroscopeOutput } from '@/ai/flows/personalized-daily-horoscope';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sparkles } from 'lucide-react';
import { zodiacSigns, type ZodiacSign } from '@/lib/data';
import { ZodiacIcon } from '@/components/icons/zodiac-icons';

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

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Explore os Signos</CardTitle>
          <CardDescription>Clique em um signo para aprender mais sobre suas características.</CardDescription>
        </CardHeader>
        <CardContent>
          <ZodiacGrid />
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

const ZodiacGrid = () => (
  <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
    {zodiacSigns.map((sign) => (
      <Dialog key={sign.name}>
        <DialogTrigger asChild>
          <button className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-4 text-center transition-all hover:bg-accent hover:shadow-lg hover:-translate-y-1">
            <ZodiacIcon sign={sign.name} className="h-10 w-10 text-primary" />
            <span className="text-sm font-medium">{sign.name}</span>
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-4 font-headline text-3xl">
              <ZodiacIcon sign={sign.name} className="h-8 w-8 text-primary" />
              {sign.name}
            </DialogTitle>
            <p className="text-sm text-muted-foreground pt-1">{sign.dateRange}</p>
          </DialogHeader>
          <div className="space-y-4 py-4 text-left">
            <p className="leading-relaxed">{sign.description}</p>
            <div>
              <h4 className="font-semibold">Elemento:</h4>
              <p>{sign.element}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    ))}
  </div>
);