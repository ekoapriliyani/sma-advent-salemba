import Image from 'next/image';
import { galleryItems } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { GalleryHorizontal } from 'lucide-react';

export default function GaleriPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <GalleryHorizontal className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Galeri Sekolah</h1>
        <p className="text-lg text-muted-foreground mt-2">Momen-momen berharga di SMA Advent Salemba.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <CardContent className="p-0">
              <div className="aspect-square relative">
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint="school life"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white font-semibold text-sm">{item.caption}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
