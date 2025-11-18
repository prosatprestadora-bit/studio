'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Sparkles, Gift, Copy } from 'lucide-react';
import { zodiacSigns, zodiacCompatibility, dailyInspirations } from '@/lib/data';
import { ZodiacIcon } from '@/components/icons/zodiac-icons';
import { useToast } from "@/hooks/use-toast";
import { Input } from '@/components/ui/input';
import { ProtectedRoute } from '@/components/auth/protected-route';

function DashboardPageContent() {
  const [horoscope, setHoroscope] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const today = new Date();
    setCurrentDate(today.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }));

    // Get a "random" daily inspiration based on the day of the year
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setHoroscope(dailyInspirations[dayOfYear % dailyInspirations.length]);
    setLoading(false);

  }, []);

  if (!isClient) {
    return (
        <div className="container mx-auto max-w-4xl space-y-8">
            <header className="space-y-2">
                <Skeleton className="h-12 w-2/3" />
                <Skeleton className="h-6 w-1/3" />
            </header>
            <Card className="bg-card/50 border-primary/20 shadow-lg shadow-primary/10">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <HoroscopeSkeleton />
                </CardContent>
            </Card>
        </div>
    );
  }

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
            Inspiração do Dia
          </CardTitle>
          <CardDescription>Um insight cósmico para guiar sua jornada hoje.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && <HoroscopeSkeleton />}
          {horoscope && (
            <p className="text-lg leading-relaxed">{horoscope}</p>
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

      <ZodiacCompatibilityChecker />

      <ReferAndEarnCard />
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
            <DialogDescription className="text-sm text-muted-foreground pt-1">{sign.dateRange}</DialogDescription>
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

const ZodiacCompatibilityChecker = () => {
  const [sign1, setSign1] = useState<string>('');
  const [sign2, setSign2] = useState<string>('');
  const [result, setResult] = useState<string | null>(null);

  function handleCheckCompatibility() {
    if (!sign1 || !sign2) {
      setResult('Por favor, selecione dois signos para comparar.');
      return;
    }
    
    const key = [sign1, sign2].sort().join('-') as keyof typeof zodiacCompatibility;
    const compatibilityResult = zodiacCompatibility[key] || "A combinação entre estes dois signos é única e cheia de potencial. A astrologia nos dá pistas, mas a verdadeira magia acontece na conexão humana. Com respeito e comunicação, qualquer relação pode florescer.";
    setResult(compatibilityResult);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Compatibilidade de Signos</CardTitle>
        <CardDescription>Descubra como os diferentes signos do zodíaco se relacionam.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select onValueChange={setSign1} value={sign1}>
            <SelectTrigger>
              <SelectValue placeholder="Escolha o primeiro signo" />
            </SelectTrigger>
            <SelectContent>
              {zodiacSigns.map(sign => (
                <SelectItem key={sign.name} value={sign.name}>{sign.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
           <Select onValueChange={setSign2} value={sign2}>
            <SelectTrigger>
              <SelectValue placeholder="Escolha o segundo signo" />
            </SelectTrigger>
            <SelectContent>
              {zodiacSigns.map(sign => (
                <SelectItem key={sign.name} value={sign.name}>{sign.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleCheckCompatibility} disabled={!sign1 || !sign2}>
            <Heart className="mr-2 h-4 w-4" /> Verificar Compatibilidade
        </Button>
        
        {result && (
          <div className="pt-4 space-y-4 text-lg leading-relaxed animate-in fade-in-50 duration-500">
             {result.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>              
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ReferAndEarnCard = () => {
  const { toast } = useToast();
  const referralCode = "COSMOS123";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    toast({
      title: "Copiado!",
      description: "Seu código de indicação foi copiado para a área de transferência.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <Gift className="text-primary" />
          Indique e Ganhe
        </CardTitle>
        <CardDescription>
          Compartilhe seu código com amigos e ganhe recompensas místicas!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Use o código abaixo para convidar seus amigos para o AstroSer.
        </p>
        <div className="flex w-full max-w-sm items-center space-x-2">
          <Input type="text" value={referralCode} readOnly className="font-mono"/>
          <Button type="button" size="icon" onClick={handleCopy} aria-label="Copiar código">
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function DashboardPage() {
    return (
        <ProtectedRoute>
            <DashboardPageContent />
        </ProtectedRoute>
    );
}