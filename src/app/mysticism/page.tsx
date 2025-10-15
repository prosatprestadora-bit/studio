import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mysticalLibraryArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MysticismPage() {
  const mysticismArticles = mysticalLibraryArticles.filter(article => article.category === 'Misticismo').map(article => {
    const image = PlaceHolderImages.find(img => img.id === article.imageId);
    return { ...article, image };
  });

  return (
    <div className="container mx-auto max-w-4xl space-y-8 animate-in fade-in-50 duration-500">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Canal de Misticismo</h1>
        <p className="text-lg text-muted-foreground">Um espaço para explorar o esotérico, o oculto e o espiritual.</p>
      </header>

      <div className="space-y-6">
        {mysticismArticles.map((article) => (
          <Card key={article.slug} className="overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50">
            <div className="grid md:grid-cols-3">
                {article.image && (
                    <div className="relative h-48 md:h-full w-full md:col-span-1">
                        <Image
                            src={article.image.imageUrl}
                            alt={article.image.description}
                            fill
                            className="object-cover"
                            data-ai-hint={article.image.imageHint}
                        />
                    </div>
                )}
                <div className="md:col-span-2">
                    <CardHeader>
                      <Badge variant="secondary" className="w-fit">{article.category}</Badge>
                      <CardTitle className="font-headline text-xl pt-2">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{article.summary}</CardDescription>
                    </CardContent>
                    <div className="p-6 pt-0">
                        <Link href="#" className="text-primary font-semibold hover:underline">Leia mais &rarr;</Link>
                    </div>
                </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
