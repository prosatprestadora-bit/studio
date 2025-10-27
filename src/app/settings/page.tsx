'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  apiKey: z.string().startsWith('AIza', { message: 'A chave de API deve começar com "AIza".' }).min(30, { message: 'A chave de API parece muito curta.' }),
});

type SettingsFormValues = z.infer<typeof formSchema>;

export default function SettingsPage() {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  
  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      apiKey: '',
    },
  });

  useEffect(() => {
    setIsClient(true);
    const storedApiKey = localStorage.getItem('gemini-api-key');
    if (storedApiKey) {
      form.setValue('apiKey', storedApiKey);
    }
  }, [form]);

  function onSubmit(values: SettingsFormValues) {
    try {
      localStorage.setItem('gemini-api-key', values.apiKey);
      toast({
        title: 'Chave Salva!',
        description: 'Sua chave de API foi salva com sucesso no seu navegador.',
        action: <CheckCircle className="text-green-500" />,
      });
      form.reset({ apiKey: values.apiKey }); // Mantém o valor no campo após salvar
    } catch (e) {
      console.error('Failed to save API key:', e);
      toast({
        variant: 'destructive',
        title: 'Erro ao Salvar',
        description: 'Não foi possível salvar a chave de API. Verifique as permissões do seu navegador.',
      });
    }
  }
  
  if (!isClient) {
    return null; // ou um componente de loading
  }

  return (
    <div className="container mx-auto max-w-2xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Configurações</h1>
        <p className="text-lg text-muted-foreground">Gerencie suas configurações do AstroSer.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Chave de API do Google AI</CardTitle>
          <CardDescription>
            Para usar as funcionalidades de IA, você precisa de uma chave de API do Google AI Studio. 
            É gratuito e fácil de obter. A chave será salva localmente no seu navegador.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="apiKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sua Chave de API</FormLabel>
                    <FormControl>
                      <Input placeholder="Cole sua chave de API aqui" {...field} type="password" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <Button type="submit">
                  <KeyRound className="mr-2 h-4 w-4" />
                  Salvar Chave
                </Button>
                <Button variant="outline" asChild>
                    <Link href="https://aistudio.google.com/app/apikey" target="_blank">
                        Obter uma Chave de API
                    </Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
