import { events } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default function AgendaPage() {
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date());
  const pastEvents = events.filter(e => new Date(e.date) < new Date());

  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Calendar className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Agenda Sekolah</h1>
        <p className="text-lg text-muted-foreground mt-2">Jadwal kegiatan dan acara penting di SMA Advent Salemba.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6">Akan Datang</h2>
          <div className="space-y-6">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(event => (
                <Card key={event.id} className="border-l-4 border-primary">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                    <div className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {new Date(event.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{event.description}</p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-muted-foreground">Tidak ada agenda mendatang.</p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Telah Lewat</h2>
          <div className="space-y-4">
            {pastEvents.length > 0 ? (
              pastEvents.map(event => (
                <div key={event.id} className="pl-4 border-l-2">
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">Tidak ada agenda yang telah lewat.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
