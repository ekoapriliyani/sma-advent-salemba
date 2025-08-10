import { extracurriculars } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Newspaper, Music, Footprints } from 'lucide-react';

const icons: { [key: string]: React.ElementType } = {
  Basketball: Footprints,
  Campfire: Users,
  Newspaper: Newspaper,
  Music: Music,
};

export default function EkstrakurikulerPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Users className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Ekstrakurikuler</h1>
        <p className="text-lg text-muted-foreground mt-2">Kembangkan bakat dan minatmu di luar jam pelajaran.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {extracurriculars.map((item) => {
          const IconComponent = icons[item.icon] || Users;
          return (
            <Card key={item.id}>
              <CardHeader className="text-center">
                 <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-10 h-10" />
                 </div>
                <CardTitle>{item.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
