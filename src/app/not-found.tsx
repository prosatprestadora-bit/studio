import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Telescope } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center space-y-6 text-center">
      <Telescope className="h-24 w-24 text-primary" />
      <h1 className="font-headline text-5xl font-bold">Perdido no Cosmos?</h1>
      <p className="max-w-md text-muted-foreground">
        Parece que você se aventurou em um quadrante desconhecido do nosso universo. A página que você está procurando não existe.
      </p>
      <Button asChild>
        <Link href="/">Retornar ao Painel</Link>
      </Button>
    </div>
  );
}
