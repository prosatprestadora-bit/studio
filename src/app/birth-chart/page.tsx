'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { detailedChartInterpretations, type DetailedChartInterpretationsOutput } from '@/ai/flows/detailed-chart-interpretations';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Loader2, Wand2, AlertCircle } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const formSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  birthDate: z.date({ required_error: 'A data de nascimento é obrigatória.' }),
  birthTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Formato de hora inválido (HH:MM).' }),
  birthPlace: z.string().min(2, { message: 'O local de nascimento é obrigatório.' }),
});

type BirthChartFormValues = z.infer<typeof formSchema>;

export default function BirthChartPage() {
  const [interpretation, setInterpretation] = useState<DetailedChartInterpretationsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<BirthChartFormValues | null>(null);

  const form = useForm<BirthChartFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      birthTime: '',
      birthPlace: '',
    },
  });

  async function onSubmit(values: BirthChartFormValues) {
    try {
      setLoading(true);
      setError(null);
      setInterpretation(null);
      setFormData(values);

      if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
        setError("A funcionalidade de IA está desativada. Por favor, insira uma chave de API válida do Google AI Studio no arquivo .env para ativá-la.");
        setLoading(false);
        return;
      }

      const birthChartDataForAI = {
        nome: values.name,
        dataNascimento: values.birthDate.toISOString().split('T')[0],
        horaNascimento: values.birthTime,
        localNascimento: values.birthPlace,
      };
      
      const result = await detailedChartInterpretations({
        birthChartData: JSON.stringify(birthChartDataForAI, null, 2),
      });

      setInterpretation(result);
    } catch (e: any) {
      if (e.message?.includes('API key expired') || e.message?.includes('has been suspended')) {
        setError('Ocorreu um problema de configuração. A chave de API para o serviço de IA pode estar expirada ou suspensa. Por favor, gere uma nova chave no Google AI Studio e atualize o arquivo .env.');
      } else {
        setError('Falha ao gerar a interpretação do seu mapa astral. Por favor, tente novamente.');
      }
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Seu Mapa Astral</h1>
        <p className="text-lg text-muted-foreground">Descubra o projeto cósmico da sua alma.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Calcule seu Mapa</CardTitle>
          <CardDescription>Insira seus dados de nascimento para gerar uma interpretação personalizada.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome Completo</FormLabel>
                      <FormControl><Input placeholder="ex: Nova Starlight" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthDate"
                  render={({ field }) => (
                     <FormItem className="flex flex-col">
                      <FormLabel>Data de Nascimento</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP", { locale: ptBR })
                              ) : (
                                <span>Escolha uma data</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            captionLayout="dropdown-buttons"
                            fromYear={1900}
                            toYear={new Date().getFullYear()}
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                            locale={ptBR}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hora de Nascimento (24h)</FormLabel>
                      <FormControl><Input placeholder="ex: 14:30" {...field} type="time" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthPlace"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cidade de Nascimento</FormLabel>
                      <FormControl><Input placeholder="ex: São Paulo, Brasil" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full md:w-auto">
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Gerando...</>
                ) : (
                  <><Wand2 className="mr-2 h-4 w-4" /> Interpretar meu Mapa</>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {loading && <InterpretationSkeleton />}
      {error && <InterpretationError message={error} />}
      {interpretation && formData && <InterpretationResult interpretation={interpretation.interpretation} formData={formData} />}

    </div>
  );
}

const InterpretationSkeleton = () => (
    <Card className="mt-8">
        <CardHeader>
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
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

const InterpretationError = ({ message }: { message: string }) => (
    <Alert variant="destructive" className="mt-8">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Erro na Interpretação</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
    </Alert>
)

const InterpretationResult = ({ interpretation, formData }: { interpretation: string; formData: BirthChartFormValues }) => (
    <Card className="mt-8 animate-in fade-in-50 duration-500">
        <CardHeader>
            <CardTitle className="font-headline text-3xl">Interpretação para {formData.name}</CardTitle>
            <CardDescription>{format(formData.birthDate, 'PPP', { locale: ptBR })} às {formData.birthTime}, em {formData.birthPlace}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-lg leading-relaxed space-y-4">
              {interpretation.split('\\n\\n').map((paragraph, index) => (
                <p key={index}>{paragraph.replace(/\\n/g, ' ')}</p>
              ))}
            </div>
        </CardContent>
    </Card>
)
