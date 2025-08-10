import Link from 'next/link';
import Image from 'next/image';
import { articles } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Newspaper } from 'lucide-react';

export default function BeritaPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Newspaper className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Berita & Artikel</h1>
        <p className="text-lg text-muted-foreground mt-2">Ikuti perkembangan dan kegiatan terbaru dari SMA Advent Salemba.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <Card key={article.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Link href={`/berita/${article.slug}`} className="block">
              <div className="aspect-video relative">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  data-ai-hint="school students"
                />
              </div>
            </Link>
            <CardHeader>
              <CardTitle className="hover:text-primary transition-colors">
                <Link href={`/berita/${article.slug}`}>{article.title}</Link>
              </CardTitle>
              <CardDescription>
                <span>{article.date}</span> | <span>Oleh: {article.author}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex gap-2 mb-2">
                <Badge variant="secondary">{article.category}</Badge>
              </div>
              <p className="text-muted-foreground line-clamp-4">
                {article.content.substring(0, 200)}...
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant="outline">
                <Link href={`/berita/${article.slug}`}>Baca Selengkapnya</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
