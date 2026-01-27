import type { Project } from '@/types';

type ProjectWithPublish = Project & {
  published?: boolean; // varsayılan true gibi davranacağız
};

export const projects: ProjectWithPublish[] = [
  {
    id: '1',
    title: 'Ankara Kurtuluş Savaşı Müzesi 1.TBMM',
    category: 'architecture',
    year: '2026',
    slug: 'kurtulus-savasi-muzesi',
    coverImage: '/photos/1.jpg',
    description: `Kurtuluş Savaşı Müzesi veya I. TBMM Binası, Ankara'nın Altındağ ilçesinde bulunan bir tarih müzesidir. Ulus Meydanı'na komşu olan yapı, 1924 yılına kadar Türkiye Büyük Millet Meclisinin ilk binası olarak kullanılmıştır. 1961 yılında müzeye çevrilerek "Türkiye Büyük Millet Meclisi Müzesi" adıyla ziyarete açılmıştır.`,
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'Hacı Bayram, Cumhuriyet Cd. No: 2/1, 06050 Altındağ/Ankara',

    youtubeUrl: "https://www.youtube.com/watch?v=TRB6zCPgN90",
    virtualTourUrl: 'https://sanalmuze.gov.tr/muzeler/ankara-kurtulus-savasi-muzesi/',

    published: true,

    images: [
      { id: '1-1', src: '/photos/2.jpg', alt: 'Kurtuluş Savaşı Müzesi - dış cephe', aspectRatio: 'landscape' },
      { id: '1-2', src: '/photos/3.jpg', alt: 'Kurtuluş Savaşı Müzesi - detay', aspectRatio: 'portrait' },
      { id: '1-3', src: '/photos/4.jpg', alt: 'Kurtuluş Savaşı Müzesi - genel görünüm', aspectRatio: 'landscape' },
    ]
  },
  {
    id: '2',
    title: 'Urban Portraits',
    category: 'portraits',
    year: '2026',
    slug: 'urban-portraits',
    coverImage: '/photos/6.jpg',
    description: 'A portrait series celebrating the diversity and character of city dwellers. Each subject was photographed in their favorite urban location, revealing the intimate connection between people and their environment.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'New York City',

    youtubeUrl: '',

    // Henüz eklenmediyse false yap:
    published: false,

    images: [
      { id: '2-1', src: '/photos/7.jpg', alt: 'Urban portrait 1', aspectRatio: 'portrait' },
      { id: '2-2', src: '/photos/8.jpg', alt: 'Urban portrait 2', aspectRatio: 'portrait' },
      { id: '2-3', src: '/photos/9.jpg', alt: 'Urban portrait 3', aspectRatio: 'square' },
      { id: '2-4', src: '/photos/10.jpg', alt: 'Urban portrait 4', aspectRatio: 'portrait' }
    ]
  },
  {
    id: '3',
    title: 'Architectural Visions',
    category: 'architecture',
    year: '2026',
    slug: 'architectural-visions',
    coverImage: '/photos/11.jpg',
    description: 'Modern architecture captured through a minimalist lens. This series focuses on geometric forms, materiality, and the interplay of structure with natural light.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'International',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '3-1', src: '/photos/12.jpg', alt: 'Architecture 1', aspectRatio: 'portrait' },
      { id: '3-2', src: '/photos/13.jpg', alt: 'Architecture 2', aspectRatio: 'landscape' },
      { id: '3-3', src: '/photos/14.jpg', alt: 'Architecture 3', aspectRatio: 'square' },
      { id: '3-4', src: '/photos/15.jpg', alt: 'Architecture 4', aspectRatio: 'landscape' }
    ]
  },
  {
    id: '4',
    title: 'Fashion Forward',
    category: 'editorial',
    year: '2026',
    slug: 'fashion-forward',
    coverImage: '/photos/16.jpg',
    description: 'An editorial series exploring contemporary fashion through bold compositions and dramatic lighting. Shot on location and in studio.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'New York & Paris',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '4-1', src: '/photos/17.jpg', alt: 'Fashion 1', aspectRatio: 'portrait' },
      { id: '4-2', src: '/photos/18.jpg', alt: 'Fashion 2', aspectRatio: 'portrait' },
      { id: '4-3', src: '/photos/19.jpg', alt: 'Fashion 3', aspectRatio: 'landscape' },
      { id: '4-4', src: '/photos/20.jpg', alt: 'Fashion 4', aspectRatio: 'portrait' }
    ]
  },
  {
    id: '5',
    title: 'Mountain Stories',
    category: 'documentary',
    year: '2026',
    slug: 'mountain-stories',
    coverImage: '/photos/21.jpg',
    description: 'Documentary series following mountain communities and their relationship with the changing alpine environment. A year-long project documenting life at altitude.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'Swiss Alps',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '5-1', src: '/photos/22.jpg', alt: 'Mountain 1', aspectRatio: 'landscape' },
      { id: '5-2', src: '/photos/23.jpg', alt: 'Mountain 2', aspectRatio: 'landscape' },
      { id: '5-3', src: '/photos/24.jpg', alt: 'Mountain 3', aspectRatio: 'portrait' },
      { id: '5-4', src: '/photos/25.jpg', alt: 'Mountain 4', aspectRatio: 'landscape' }
    ]
  },
  {
    id: '6',
    title: 'Coastal Light',
    category: 'landscapes',
    year: '2026',
    slug: 'coastal-light',
    coverImage: '/photos/26.jpg',
    description: 'The ever-changing mood of the coastline captured through different seasons and weather conditions. A meditation on light, water, and time.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'Pacific Northwest',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '6-1', src: '/photos/27.jpg', alt: 'Coastal 1', aspectRatio: 'landscape' },
      { id: '6-2', src: '/photos/28.jpg', alt: 'Coastal 2', aspectRatio: 'landscape' },
      { id: '6-3', src: '/photos/29.jpg', alt: 'Coastal 3', aspectRatio: 'landscape' },
      { id: '6-4', src: '/photos/30.jpg', alt: 'Coastal 4', aspectRatio: 'portrait' }
    ]
  },
  {
    id: '7',
    title: 'Studio Sessions',
    category: 'portraits',
    year: '2026',
    slug: 'studio-sessions',
    coverImage: '/photos/31.jpg',
    description: 'Controlled studio portraiture emphasizing form, light, and expression. Classic approach to contemporary subjects.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'New York Studio',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '7-1', src: '/photos/32.jpg', alt: 'Studio 1', aspectRatio: 'portrait' },
      { id: '7-2', src: '/photos/33.jpg', alt: 'Studio 2', aspectRatio: 'portrait' },
      { id: '7-3', src: '/photos/34.jpg', alt: 'Studio 3', aspectRatio: 'square' },
      { id: '7-4', src: '/photos/35.jpg', alt: 'Studio 4', aspectRatio: 'portrait' }
    ]
  },
  {
    id: '8',
    title: 'City Lights',
    category: 'editorial',
    year: '2026',
    slug: 'city-lights',
    coverImage: '/photos/36.jpg',
    description: 'Urban nightscapes and the electric energy of city life after dark. Long exposures and ambient light create a dreamlike quality.',
    client: 'Bilge Toğan',
    camera: 'DJI Osmo Pocket 3',
    location: 'Tokyo & New York',

    youtubeUrl: '',

    published: false,

    images: [
      { id: '8-1', src: '/photos/37.jpg', alt: 'City lights 1', aspectRatio: 'landscape' },
      { id: '8-2', src: '/photos/38.jpg', alt: 'City lights 2', aspectRatio: 'landscape' },
      { id: '8-3', src: '/photos/39.jpg', alt: 'City lights 3', aspectRatio: 'portrait' },
      { id: '8-4', src: '/photos/40.jpg', alt: 'City lights 4', aspectRatio: 'landscape' }
    ]
  }
];

// ✅ Sadece yayındaki projeleri döndür
const isPublished = (p: ProjectWithPublish) => p.published !== false;

// Helper function to get project by slug (yayında değilse null döner)
export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find(project => project.slug === slug && isPublished(project));
};

// Helper function to get projects by category (yayındakiler)
export const getProjectsByCategory = (category: string): Project[] => {
  const publishedProjects = projects.filter(isPublished);
  if (category === 'all') return publishedProjects;
  return publishedProjects.filter(project => project.category === category);
};

// Helper function to get featured projects (ilk 4 - yayındakiler)
export const getFeaturedProjects = (): Project[] => {
  return projects.filter(isPublished).slice(0, 4);
};

// Helper function to get next/previous project (yayındakiler arasında)
export const getAdjacentProjects = (
  currentSlug: string
): { prev: Project | null; next: Project | null } => {
  const publishedProjects = projects.filter(isPublished);
  const currentIndex = publishedProjects.findIndex(p => p.slug === currentSlug);

  return {
    prev: currentIndex > 0 ? publishedProjects[currentIndex - 1] : null,
    next: currentIndex < publishedProjects.length - 1 ? publishedProjects[currentIndex + 1] : null
  };
};
