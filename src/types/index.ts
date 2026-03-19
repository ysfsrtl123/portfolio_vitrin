// Çoklu dil destekli metin yapımız
export interface LocalizedString {
  tr: string;
  en: string;
  de: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: LocalizedString;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  isFeatured: boolean; // True olanlar ana sayfada çıkacak
}

export interface Document {
  id: string;
  title: LocalizedString;
  issuer: string;
  date: string;
  fileUrl: string;
  isFeatured: boolean;
}