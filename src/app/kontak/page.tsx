import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function KontakPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Mail className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Hubungi Kami</h1>
        <p className="text-lg text-muted-foreground mt-2">Kami siap mendengar dari Anda. Kirimkan pertanyaan atau masukan Anda.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6">Informasi Kontak</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 p-3 bg-primary/10 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Alamat</h3>
                <p className="text-muted-foreground">Jl. Salemba Raya No.47, RT.1/RW.3, Paseban, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10440</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="mt-1 p-3 bg-primary/10 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-muted-foreground">info@adventsalemba.sch.id</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="mt-1 p-3 bg-primary/10 rounded-full">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Telepon</h3>
                <p className="text-muted-foreground">(021) 390-1234</p>
              </div>
            </div>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Kirim Pesan</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Alamat Email</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subjek</Label>
                <Input id="subject" placeholder="Pertanyaan tentang pendaftaran" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Pesan Anda</Label>
                <Textarea id="message" placeholder="Tuliskan pesan Anda di sini..." rows={5} />
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Kirim Pesan</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
