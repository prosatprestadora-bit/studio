import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Telescope } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center space-y-6 text-center">
      <Telescope className="h-24 w-24 text-primary" />
      <h1 className="font-headline text-5xl font-bold">Lost in the Cosmos?</h1>
      <p className="max-w-md text-muted-foreground">
        It seems you've ventured into an unknown quadrant of our universe. The page you're looking for doesn't exist.
      </p>
      <Button asChild>
        <Link href="/">Return to the Dashboard</Link>
      </Button>
    </div>
  );
}
