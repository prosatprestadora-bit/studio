'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cosmicCalendarEvents, type CosmicCalendarEvent } from '@/lib/data';
import { Moon, MoveRight } from 'lucide-react';

export default function CosmicCalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const eventDates = Object.keys(cosmicCalendarEvents).map(dateStr => new Date(dateStr));

  const selectedDayEvents = date ? cosmicCalendarEvents[format(date, 'yyyy-MM-dd') as keyof typeof cosmicCalendarEvents] : [];

  return (
    <div className="container mx-auto max-w-6xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Cosmic Calendar</h1>
        <p className="text-lg text-muted-foreground">Sync with the rhythm of the universe.</p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <Card className="md:col-span-2">
            <CardContent className="p-2 md:p-6 flex justify-center">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    modifiers={{ highlighted: eventDates }}
                    modifiersClassNames={{
                        highlighted: "bg-primary/20 text-primary-foreground border-primary/50",
                    }}
                />
            </CardContent>
        </Card>

        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                        {date ? format(date, 'MMMM d, yyyy') : 'Select a day'}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {selectedDayEvents && selectedDayEvents.length > 0 ? (
                        <ul className="space-y-4">
                            {selectedDayEvents.map((event, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        {event.type === 'Moon' ? <Moon size={16} /> : <MoveRight size={16} />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{event.type}</p>
                                        <p className="text-muted-foreground">{event.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-muted-foreground">No significant cosmic events on this day.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
