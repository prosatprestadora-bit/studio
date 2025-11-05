'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';


const formSchema = z.object({
  apiKey: z.string().min(10, { message: 'A chave de API parece muito curta.' }),
});

type ApiKeyFormValues = z.infer<typeof formSchema>;

const API_KEY_STORAGE_KEY = 'gemini-api-key';

export default function SettingsPage() {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  const form = useForm<ApiKeyFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      apiKey: '',
    },
  });

  useEffect(() => {
    setIsClient(true);
    const storedApiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    if (storedApiKey) {
      form.setValue('apiKey', storedApiKey);
    }
  }, [form]);

  function onSubmit(values: ApiKeyFormValues) {
    localStorage.setItem(API_KEY_STORAGE_KEY, values.apiKey);
    toast({
      title: 'Sucesso!',
      description: 'Sua chave de API foi salva no armazenamento local do seu navegador.',
    });
  }

  function handleRemoveKey() {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
    form.reset({ apiKey: '' });
    toast({
      title: 'Chave Removida',
      description: 'Sua chave de API foi removida do armazenamento local.',
      variant: 'destructive',
    });
  }

  if (!isClient) {
    return null; // ou um skeleton/loading state
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Configurações</h1>
        <p className="text-lg text-muted-foreground">Gerencie suas configurações do aplicativo.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Chave de API do Google AI</CardTitle>
          <CardDescription>
            Insira sua chave de API do Google AI Studio para ativar as funcionalidades de IA. Sua chave é salva apenas no seu navegador e não é enviada para nossos servidores.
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
                    <div className="flex items-center gap-2">
                        <FormControl>
                            <Input placeholder="Cole sua chave de API aqui" {...field} type="password" />
                        </FormControl>
                        {form.getValues('apiKey') && (
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="destructive" size="icon" type="button">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Esta ação removerá permanentemente sua chave de API do armazenamento local do seu navegador.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleRemoveKey}>Remover</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        )}
                    </div>
                    <FormDescription>
                      Você pode obter sua chave em {' '}
                      <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                        Google AI Studio
                      </a>.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                <KeyRound className="mr-2 h-4 w-4" /> Salvar Chave
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
