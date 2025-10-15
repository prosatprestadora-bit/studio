'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mysticalLibraryArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LibraryPage() {
  const articlesWithImages = mysticalLibraryArticles.map(article => {
    const image = PlaceHolderImages.find(img => img.id === article.imageId);
    return { ...article, image };
  });

  return (
    <div className="container mx-auto max-w-6xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Biblioteca Mística</h1>
        <p className="text-lg text-muted-foreground">Explore a sabedoria antiga e o misticismo moderno.</p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articlesWithImages.map((article) => (
          <Link href={`/library/${article.slug}`} key={article.slug} passHref>
            <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-1 h-full">
              {article.image && (
                  <div className="relative h-48 w-full">
                      <Image
                          src={article.image.imageUrl}
                          alt={article.image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={article.image.imageHint}
                      />
                  </div>
              )}
              <CardHeader>
                <Badge variant="secondary" className="w-fit">{article.category}</Badge>
                <CardTitle className="font-headline text-xl pt-2">{article.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{article.summary}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                  <span className="text-primary font-semibold hover:underline">Leia mais &rarr;</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
