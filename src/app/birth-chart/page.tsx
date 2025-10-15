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
import { CalendarIcon, Loader2, Wand2 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  birthDate: z.date({ required_error: 'A date of birth is required.' }),
  birthTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Invalid time format (HH:MM).' }),
  birthPlace: z.string().min(2, { message: 'Birth place is required.' }),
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

      const simulatedBirthChartData = {
        name: values.name,
        birthDate: values.birthDate.toISOString().split('T')[0],
        birthTime: values.birthTime,
        birthPlace: values.birthPlace,
        sunSign: 'Leo',
        moonSign: 'Pisces',
        risingSign: 'Sagittarius'
      };
      
      const result = await detailedChartInterpretations({
        birthChartData: JSON.stringify(simulatedBirthChartData, null, 2),
      });

      setInterpretation(result);
    } catch (e) {
      setError('Failed to generate your birth chart interpretation. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Your Natal Chart</h1>
        <p className="text-lg text-muted-foreground">Discover the cosmic blueprint of your soul.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Calculate Your Chart</CardTitle>
          <CardDescription>Enter your birth details to generate a personalized interpretation.</CardDescription>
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
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="e.g. Nova Starlight" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthDate"
                  render={({ field }) => (
                     <FormItem className="flex flex-col">
                      <FormLabel>Date of Birth</FormLabel>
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
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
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
                      <FormLabel>Time of Birth (24h)</FormLabel>
                      <FormControl><Input placeholder="e.g. 14:30" {...field} type="time" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="birthPlace"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City of Birth</FormLabel>
                      <FormControl><Input placeholder="e.g. New York, USA" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full md:w-auto">
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                  <><Wand2 className="mr-2 h-4 w-4" /> Interpret My Chart</>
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
        <AlertTitle>Interpretation Error</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
    </Alert>
)

const InterpretationResult = ({ interpretation, formData }: { interpretation: string; formData: BirthChartFormValues }) => (
    <Card className="mt-8 animate-in fade-in-50 duration-500">
        <CardHeader>
            <CardTitle className="font-headline text-3xl">Interpretation for {formData.name}</CardTitle>
            <CardDescription>{format(formData.birthDate, 'PPP')} at {formData.birthTime}, in {formData.birthPlace}</CardDescription>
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
