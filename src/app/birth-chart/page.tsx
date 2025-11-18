'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Wand2 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { getStaticInterpretation } from '@/lib/static-interpretations';
import { ProtectedRoute } from '@/components/auth/protected-route';

const formSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  birthDate: z.date({ required_error: 'A data de nascimento é obrigatória.' }),
  birthTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Formato de hora inválido (HH:MM).' }),
  birthPlace: z.string().min(2, { message: 'O local de nascimento é obrigatório.' }),
});

type BirthChartFormValues = z.infer<typeof formSchema>;

function BirthChartPageContent() {
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [formData, setFormData] = useState<BirthChartFormValues | null>(null);

  const form = useForm<BirthChartFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      birthTime: '',
      birthPlace: '',
    },
  });

  function onSubmit(values: BirthChartFormValues) {
    setFormData(values);
    const staticInterpretation = getStaticInterpretation(values.name, values.birthDate);
    setInterpretation(staticInterpretation);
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
          <CardDescription>Insira seus dados de nascimento para gerar uma interpretação astrológica.</CardDescription>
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
              <Button type="submit" className="w-full md:w-auto">
                  <Wand2 className="mr-2 h-4 w-4" /> Interpretar meu Mapa
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {interpretation && formData && <InterpretationResult interpretation={interpretation} formData={formData} />}

    </div>
  );
}

const InterpretationResult = ({ interpretation, formData }: { interpretation: string; formData: BirthChartFormValues }) => (
    <Card className="mt-8 animate-in fade-in-50 duration-500">
        <CardHeader>
            <CardTitle className="font-headline text-3xl">Interpretação para {formData.name}</CardTitle>
            <CardDescription>{format(formData.birthDate, 'PPP', { locale: ptBR })} às {formData.birthTime}, em {formData.birthPlace}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="prose prose-invert max-w-none text-lg leading-relaxed space-y-4">
              {interpretation.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
        </CardContent>
    </Card>
)

export default function BirthChartPage() {
    return (
        <ProtectedRoute>
            <BirthChartPageContent />
        </ProtectedRoute>
    );
}
