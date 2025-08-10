export interface Article {
  id: number;
  title: string;
  slug: string;
  date: string;
  author: string;
  image: string;
  content: string;
  tags: string[];
  category: string;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  description: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  caption: string;
  category: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  level: 'Sekolah' | 'Kabupaten/Kota' | 'Provinsi' | 'Nasional' | 'Internasional';
  date: string;
}

export interface Extracurricular {
  id: number;
  name: string;
  description: string;
  icon: string; // or a component
}

export interface Downloadable {
  id: number;
  title:string;
  description: string;
  fileUrl: string;
}
