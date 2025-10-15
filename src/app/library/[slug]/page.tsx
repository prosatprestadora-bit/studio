import { notFound } from 'next/navigation';
import Image from 'next/image';
import { mysticalLibraryArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = mysticalLibraryArticles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === article.imageId);

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <div className="space-y-4">
        <Button variant="ghost" asChild>
            <Link href="/library" className="text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para a Biblioteca
            </Link>
        </Button>
        
        {image && (
          <div className="relative h-64 w-full rounded-lg overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}

        <div className="space-y-2 pt-4">
            <Badge variant="secondary" className="w-fit">{article.category}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">{article.title}</h1>
        </div>

        <div className="text-lg leading-relaxed space-y-6">
            <p className="text-muted-foreground">{article.summary}</p>
            {/* O conteúdo completo do artigo iria aqui. Por enquanto, estamos usando o resumo. */}
            <p>{article.summary}</p>
             <p>{article.summary}</p>
        </div>
      </div>
    </div>
  );
}
