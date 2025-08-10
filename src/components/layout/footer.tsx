import Link from 'next/link';
import { School, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <School className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold font-headline">SMA ADVENT SALEMBA</span>
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Membentuk generasi unggul dengan pendidikan holistik.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline text-accent">Navigasi</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/profil" className="hover:text-accent">Profil</Link></li>
              <li><Link href="/berita" className="hover:text-accent">Berita</Link></li>
              <li><Link href="/agenda" className="hover:text-accent">Agenda</Link></li>
              <li><Link href="/kontak" className="hover:text-accent">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline text-accent">Hubungi Kami</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span>Jl. Salemba Raya No.47, RT.1/RW.3, Paseban, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10440</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 flex-shrink-0" />
                <span>info@adventsalemba.sch.id</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 flex-shrink-0" />
                <span>(021) 390-1234</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-headline text-accent">Ikuti Kami</h3>
            <div className="flex space-x-4 mt-4">
              <Link href="#" className="text-primary-foreground/80 hover:text-accent">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-accent">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary-foreground/80 hover:text-accent">
                <Instagram className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} SMA Advent Salemba. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
