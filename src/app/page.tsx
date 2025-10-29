'use client';

import { useState, useEffect } from 'react';
import { personalizedDailyHoroscope, type PersonalizedDailyHoroscopeOutput } from '@/ai/flows/personalized-daily-horoscope';
import { checkZodiacCompatibility, type ZodiacCompatibilityOutput } from '@/ai/flows/zodiac-compatibility';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Loader2, Sparkles, Gift, Copy, AlertCircle } from 'lucide-react';
import { zodiacSigns } from '@/lib/data';
import { ZodiacIcon } from '@/components/icons/zodiac-icons';
import { useToast } from "@/hooks/use-toast";
import { Input } from '@/components/ui/input';
import Link from 'next/link';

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
  const [currentDate, setCurrentDate] = useState<string | null>(null);
  const [isApiKeyConfigured, setIsApiKeyConfigured] = useState<boolean | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedApiKey = localStorage.getItem('gemini-api-key');
    setIsApiKeyConfigured(!!storedApiKey);

    const today = new Date();
    setCurrentDate(today.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }));

    if (!storedApiKey) {
        setLoading(false);
        return;
    }
      
    async function getHoroscope() {
      try {
        setLoading(true);
        setError(null);
        
        const result = await personalizedDailyHoroscope({
          birthChartData: mockBirthChartData,
          currentDate: new Date().toISOString().split('T')[0],
        });
        setHoroscope(result);
      } catch (e: any) {
        const errorMessage = e.message || '';
        if (errorMessage.includes('API key') || errorMessage.includes('suspended') || errorMessage.includes('expired')) {
          setError('Sua chave de API é inválida ou expirou. Por favor, gere uma nova chave no Google AI Studio e atualize-a na página de Configurações.');
        } else if (errorMessage.includes('503 Service Unavailable') || errorMessage.includes('The model is overloaded')) {
          setError('Nossos guias cósmicos estão muito ocupados no momento. Por favor, tente novamente mais tarde.');
        } else {
          setError('Falha ao gerar seu horóscopo personalizado. Por favor, tente novamente mais tarde.');
        }
      } finally {
        setLoading(false);
      }
    }
    getHoroscope();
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
            Horóscopo Personalizado
          </CardTitle>
          <CardDescription>Insights para o seu dia, adaptados ao seu mapa astral único.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && <HoroscopeSkeleton />}
          {!loading && error && <HoroscopeError message={error} />}
          {!loading && isApiKeyConfigured === false && <ApiKeyNotConfigured />}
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

      <ZodiacCompatibilityChecker isApiKeyConfigured={isApiKeyConfigured} />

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

const HoroscopeError = ({ message }: { message: string }) => (
  <Alert variant="destructive">
    <AlertCircle className="h-4 w-4" />
    <AlertTitle>Ah, não!</AlertTitle>
    <AlertDescription>
      {message}
      {message.includes("chave de API") && (
         <Button variant="link" asChild className="p-0 h-auto mt-2">
            <Link href="/settings">Ir para Configurações</Link>
        </Button>
      )}
    </AlertDescription>
  </Alert>
);

const ApiKeyNotConfigured = () => (
    <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Funcionalidade de IA Desativada</AlertTitle>
        <AlertDescription>
            <p>Para receber seu horóscopo personalizado, configure uma chave de API do Google AI.</p>
            <Button variant="link" asChild className="p-0 h-auto mt-2">
                <Link href="/settings">Ir para a página de Configurações</Link>
            </Button>
        </AlertDescription>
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

const ZodiacCompatibilityChecker = ({ isApiKeyConfigured }: { isApiKeyConfigured: boolean | null }) => {
  const [sign1, setSign1] = useState<string>('');
  const [sign2, setSign2] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ZodiacCompatibilityOutput | null>(null);

  async function handleCheckCompatibility() {
    if (!isApiKeyConfigured) {
      setError('Por favor, configure sua chave de API na página de Configurações para usar esta funcionalidade.');
      return;
    }
    if (!sign1 || !sign2) {
      setError('Por favor, selecione dois signos para comparar.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const compatibilityResult = await checkZodiacCompatibility({ sign1, sign2 });
      setResult(compatibilityResult);
    } catch (e: any) {
      const errorMessage = e.message || '';
      if (errorMessage.includes('API key') || errorMessage.includes('suspended') || errorMessage.includes('expired')) {
        setError('Sua chave de API é inválida ou expirou. Por favor, atualize-a na página de Configurações.');
      } else if (errorMessage.includes('503 Service Unavailable') || errorMessage.includes('The model is overloaded')) {
        setError('O serviço de compatibilidade está ocupado. Por favor, tente novamente mais tarde.');
      } else {
        setError('Houve um erro ao verificar a compatibilidade. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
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
        <Button onClick={handleCheckCompatibility} disabled={loading || !sign1 || !sign2}>
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verificando...</>
          ) : (
            <><Heart className="mr-2 h-4 w-4" /> Verificar Compatibilidade</>
          )}
        </Button>

        {loading && (
          <div className="space-y-4 pt-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
          </div>
        )}
        
        {isApiKeyConfigured === false && !error && (
            <Alert className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Funcionalidade Desativada</AlertTitle>
                <AlertDescription>
                  <p>Configure uma chave de API para usar a verificação de compatibilidade.</p>
                   <Button variant="link" asChild className="p-0 h-auto mt-1">
                        <Link href="/settings">Ir para Configurações</Link>
                    </Button>
                </AlertDescription>
            </Alert>
        )}

        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>
                  {error}
                  {error.includes("chave de API") && (
                    <Button variant="link" asChild className="p-0 h-auto mt-2">
                        <Link href="/settings">Ir para Configurações</Link>
                    </Button>
                  )}
                </AlertDescription>
            </Alert>
        )}
        
        {result && (
          <div className="pt-4 space-y-4 text-lg leading-relaxed animate-in fade-in-50 duration-500">
             {result.compatibility.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph.replace(/\n/g, ' ')}</p>              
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
