/**
 * Core TypeScript interfaces for Frame Portfolio
 * Based on SPECIFICATION.md data model requirements
 */

export type ProjectCategory =
  | 'portraits'
  | 'landscapes'
  | 'editorial'
  | 'architecture'
  | 'documentary';

export const categoryLabels: Record<ProjectCategory, string> = {
  portraits: 'Portre',
  landscapes: 'Manzara',
  editorial: 'Editoryal',
  architecture: 'Mimari',
  documentary: 'Belgesel',
};

export type AspectRatio = 'portrait' | 'landscape' | 'square';

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: AspectRatio;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  coverImage: string;
  images: ProjectImage[];
  description: string;
  client?: string;
  camera?: string;
  location?: string;
  slug: string;

  // ✅ Video için eklendi
  youtubeUrl?: string;
  virtualTourUrl?: string;
}

export interface PhotographerInfo {
  name: string;
  tagline: string;
  heroIntroduction: string;
  biography: string;
  approach: string;
  awards: string[];
  clients: string[];
  education: string;
  location: string;
  email: string;

  // boş bırakmak istersen opsiyonel yaptım
  phone?: string;

  availability: string;

  // ✅ Tip düzeltildi (değer değil type olmalı)
  socialLinks: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    linkedin?: string;
    behance?: string;
  };

  portraitImage: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  projectType: 'editorial' | 'commercial' | 'personal';
  message: string;
  timestamp: Date;
}
