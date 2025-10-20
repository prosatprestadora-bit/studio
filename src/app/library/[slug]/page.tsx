import { notFound } from 'next/navigation';
import Image from 'next/image';
import { mysticalLibraryArticles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const resolvedParams = await params;
  const article = mysticalLibraryArticles.find((a) => a.slug === resolvedParams.slug);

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
          <div className="relative h-64 w-full overflow-hidden rounded-lg">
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

        <div className="prose prose-invert max-w-none text-lg leading-relaxed space-y-6">
            <p className="text-muted-foreground text-xl">{article.summary}</p>
            <p>Este é um parágrafo de exemplo que simula o conteúdo do artigo. {article.summary}</p>
            <p>Aprofundando no tópico, podemos explorar como os conceitos de {article.category.toLowerCase()} se aplicam no dia a dia. {article.summary}</p>
            <p>É fascinante considerar as implicações mais profundas deste assunto. {article.summary}</p>
            <p>Para concluir, a jornada pelo {article.category.toLowerCase()} é contínua e cheia de descobertas. {article.summary}</p>
        </div>
      </div>
    </div>
  );
}
