import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Target, History, School } from 'lucide-react';

export default function ProfilPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <School className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Profil SMA Advent Salemba</h1>
        <p className="text-lg text-muted-foreground mt-2">Mengenal Lebih Dekat Institusi Kami</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold">Sejarah Singkat</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            SMA Advent Salemba didirikan pada tahun 1965 dengan komitmen untuk menyediakan pendidikan yang tidak hanya berfokus pada keunggulan akademis tetapi juga pada pembentukan karakter yang berlandaskan nilai-nilai Kristiani. Selama lebih dari lima dekade, kami telah berkembang menjadi institusi pendidikan yang dihormati, menghasilkan lulusan yang kompeten dan berintegritas yang siap berkontribusi bagi masyarakat.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Perjalanan kami diwarnai dengan berbagai pencapaian dan pengembangan fasilitas untuk menunjang proses belajar mengajar yang modern dan efektif. Kami terus berinovasi untuk menjawab tantangan zaman tanpa meninggalkan akar nilai-nilai yang kami pegang teguh.
          </p>
        </div>
        <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
          <Image src="https://placehold.co/600x400.png" alt="Gedung sekolah lama" layout="fill" objectFit="cover" data-ai-hint="historic school building" />
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Eye className="h-10 w-10 text-primary" />
            <CardTitle className="text-2xl">Visi Kami</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Menjadi lembaga pendidikan Kristen yang unggul dalam membentuk karakter, mengembangkan potensi, dan mempersiapkan pemimpin masa depan yang takut akan Tuhan dan berdampak bagi dunia.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Target className="h-10 w-10 text-primary" />
            <CardTitle className="text-2xl">Misi Kami</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>Menyelenggarakan pendidikan yang mengintegrasikan iman, ilmu pengetahuan, dan teknologi.</li>
              <li>Mengembangkan lingkungan belajar yang aman, suportif, dan menantang secara intelektual.</li>
              <li>Membekali siswa dengan keterampilan abad ke-21 untuk menghadapi tantangan global.</li>
              <li>Menanamkan nilai-nilai integritas, kepedulian, dan pelayanan kepada sesama.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

       <div className="mt-16">
        <h2 className="text-3xl font-bold text-center">Fasilitas Sekolah</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8 text-center">
            {['Perpustakaan', 'Lab Komputer', 'Lab Sains', 'Lapangan Olahraga', 'Ruang Musik', 'Kantin Sehat', 'Ruang UKS', 'Wi-Fi Area'].map(facility => (
                <div key={facility} className="p-6 bg-card rounded-lg shadow-sm border">
                    <p className="font-semibold">{facility}</p>
                </div>
            ))}
        </div>
       </div>
    </div>
  );
}
