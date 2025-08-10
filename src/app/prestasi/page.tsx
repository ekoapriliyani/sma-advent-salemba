import { achievements } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Trophy } from 'lucide-react';

export default function PrestasiPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Trophy className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Prestasi Sekolah</h1>
        <p className="text-lg text-muted-foreground mt-2">Capaian membanggakan dari siswa dan siswi kami.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((ach) => (
          <Card key={ach.id} className="hover:border-primary transition-colors duration-300">
            <CardHeader className="flex-row gap-4 items-center">
              <div className="p-3 bg-primary/10 rounded-full">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle>{ach.title}</CardTitle>
                <CardDescription>{ach.date}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{ach.description}</p>
              <Badge variant="default" className="bg-accent text-accent-foreground">{ach.level}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
