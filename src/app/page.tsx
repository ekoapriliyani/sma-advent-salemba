import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Newspaper,
  Calendar,
  GalleryHorizontal,
  Award,
  Users,
  ArrowRight,
} from 'lucide-react';
import { articles, events, galleryItems, achievements } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center py-20 md:py-32">
          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-accent">
              SMA ADVENT SALEMBA
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90">
              Membentuk Karakter Unggul, Meraih Masa Depan Gemilang
            </p>
            <div className="pt-4 flex gap-4 justify-center md:justify-start">
              <Button asChild size="lg" variant="secondary">
                <Link href="/profil">Tentang Kami</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                <Link href="/kontak">Hubungi Kami</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://placehold.co/600x400.png"
              alt="Gedung Sekolah"
              fill
              className="object-cover"
              data-ai-hint="school building"
            />
            <div className="absolute inset-0 bg-primary/30"></div>
          </div>
        </div>
      </section>

      {/* Profil Singkat */}
      <section className="container mx-auto text-center">
        <h2 className="text-3xl font-bold">Selamat Datang di SMA Advent Salemba</h2>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Kami berkomitmen untuk menyediakan pendidikan berkualitas yang seimbang antara akademis, spiritual, dan pengembangan karakter. Mari bergabung dengan komunitas kami yang hangat dan mendukung.
        </p>
      </section>

      {/* Berita & Artikel */}
      <section className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Berita & Artikel</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/berita">Lihat Semua <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article) => (
            <Card key={article.id} className="flex flex-col">
              <CardHeader>
                <div className="aspect-video relative rounded-t-lg overflow-hidden -mt-6 -mx-6">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                    data-ai-hint="student activities"
                  />
                </div>
                <CardTitle className="pt-4">{article.title}</CardTitle>
                <CardDescription>{article.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3">
                  {article.content.substring(0, 150)}...
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full bg-primary hover:bg-primary/90">
                  <Link href={`/berita/${article.slug}`}>Baca Selengkapnya</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Access Icons */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {[
              { icon: Newspaper, label: 'Berita', href: '/berita' },
              { icon: Calendar, label: 'Agenda', href: '/agenda' },
              { icon: GalleryHorizontal, label: 'Galeri', href: '/galeri' },
              { icon: Award, label: 'Prestasi', href: '/prestasi' },
              { icon: Users, label: 'Ekstrakurikuler', href: '/ekstrakurikuler' },
            ].map((item) => (
              <Link href={item.href} key={item.label} className="group">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110">
                  <item.icon className="h-8 w-8" />
                </div>
                <p className="mt-4 font-semibold text-lg">{item.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* Agenda & Galeri */}
      <section className="container mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <h2 className="text-3xl font-bold mb-8">Agenda Sekolah</h2>
          <div className="space-y-6">
            {events.slice(0, 3).map(event => (
              <div key={event.id} className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                 <div className="flex-shrink-0 text-center bg-primary text-primary-foreground rounded-md p-3">
                   <p className="text-sm font-bold">{new Date(event.date).toLocaleDateString('id-ID', { month: 'short' })}</p>
                   <p className="text-2xl font-bold">{new Date(event.date).getDate()}</p>
                 </div>
                 <div>
                   <h3 className="font-semibold">{event.title}</h3>
                   <p className="text-sm text-muted-foreground">{event.description}</p>
                 </div>
              </div>
            ))}
          </div>
          <Button asChild variant="link" className="mt-4 text-primary">
            <Link href="/agenda">Lihat Kalender Lengkap <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-8">Galeri</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.slice(0, 6).map(item => (
              <div key={item.id} className="aspect-square relative rounded-lg overflow-hidden group">
                 <Image src={item.src} alt={item.caption} fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="school event"/>
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white text-sm text-center p-2">{item.caption}</p>
                 </div>
              </div>
            ))}
          </div>
           <Button asChild variant="link" className="mt-4 text-primary">
            <Link href="/galeri">Lihat Galeri Lengkap <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Prestasi */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Prestasi Sekolah</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {achievements.slice(0, 4).map(ach => (
              <Card key={ach.id} className="text-center">
                <CardHeader>
                  <Award className="h-12 w-12 mx-auto text-accent"/>
                </CardHeader>
                <CardContent>
                  <h3 className="font-bold">{ach.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{ach.description}</p>
                  <Badge variant="secondary" className="mt-3">{ach.level}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/prestasi">Lihat Semua Prestasi</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
