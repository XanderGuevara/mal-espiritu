// src/lib/types.ts

export interface GalleryItem {
    url: string;
    caption?: string;
}

export interface Historia {
    slug: string;
    title: string;
    location: string;
    image: string;
    gallery: GalleryItem[];
    extract: string;
    content: string;
    author: string;
    publishedAt: string;
    tags: string[];
    isNew: boolean;
    isPopular: boolean;
    dangerLevel: 'Bajo' | 'Moderado' | 'Alto' | 'Extremo';
    videoUrl?: string;
    audioUrl?: string;
    status: 'published' | 'draft';
}

export interface Noticia {
    slug: string;
    title: string;
    category: string;
    location: string;
    image: string;
    gallery: GalleryItem[];
    summary: string;
    content: string;
    author: string;
    publishedAt: string;
    source?: string;
    videoUrl?: string;
    isBreaking: boolean;
    status: 'published' | 'draft';
}

export interface Confesion {
    id: string;
    name: string;
    email?: string;
    location: string;
    title: string;
    message: string;
    imageUrl?: string;
    createdAt: string;
    status: 'pending' | 'approved' | 'archived';
    publishedSlug?: string;
}

export interface CuriosityItem {
    id: string;
    title: string;
    description: string;
}

export interface SiteSettings {
    siteName: string;
    siteTagline: string;
    seoDescription: string;
    heroKicker: string;
    heroTitleLine1: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    heroWelcome: string;
    heroPrimaryCtaText: string;
    heroSecondaryCtaText: string;
    heroBackgroundImage?: string;
    featuredSectionLabel: string;
    featuredBadge: string;
    featuredStorySlug: string;
    curiositiesTitle: string;
    curiositiesAccent: string;
    curiosities: CuriosityItem[];
    inboxTitle: string;
    inboxSubtitle: string;
    footerText: string;
}

export interface MediaAsset {
    name: string;
    url: string;
    type: 'image' | 'audio' | 'video';
    uploadedAt: string;
    isBuiltIn?: boolean;
}

export interface CmsDatabase {
    settings: SiteSettings;
    historias: Historia[];
    noticias: Noticia[];
    confesiones: Confesion[];
    media: MediaAsset[];
}
