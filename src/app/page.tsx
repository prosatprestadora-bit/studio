'use client';

import { useState, useEffect } from 'react';
import { personalizedDailyHoroscope, type PersonalizedDailyHoroscopeOutput } from '@/ai/flows/personalized-daily-horoscope';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles } from 'lucide-react';

// Mock user birth chart data. In a real app, this would be fetched for the logged-in user.
const mockBirthChartData = JSON.stringify({
  sun: 'Leo',
  moon: 'Scorpio',
  rising: 'Aquarius',
  planets: {
    Mercury: 'Leo',
    Venus: 'Cancer',
    Mars: 'Virgo',
  },
  aspects: [
    { planet1: 'Sun', aspect: 'Trine', planet2: 'Mars' },
    { planet1: 'Moon', aspect: 'Square', planet2: 'Sun' },
  ],
});


export default function DashboardPage() {
  const [horoscope, setHoroscope] = useState<PersonalizedDailyHoroscopeOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    setCurrentDate(today.toLocaleDateString('en-US', {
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
        setError('Failed to generate your personalized horoscope. Please try again later.');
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
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Your Daily Reading</h1>
        <p className="text-lg text-muted-foreground">{currentDate || 'Loading date...'}</p>
      </header>

      <Card className="bg-card/50 border-primary/20 shadow-lg shadow-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Sparkles className="text-primary" />
            Personalized Horoscope
          </CardTitle>
          <CardDescription>Insights for your day, tailored to your unique birth chart.</CardDescription>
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
    <AlertTitle>Oh no!</AlertTitle>
    <AlertDescription>{message}</AlertDescription>
  </Alert>
);
