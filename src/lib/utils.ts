// src/lib/utils.ts
import { marked } from 'marked';

marked.setOptions({
    gfm: true,
    breaks: true,
});

export function slugify(text: string): string {
    return (
        text
            .toString()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
    );
}

export function getFileExtension(name: string): string {
    const clean = (name || '').split('?')[0].split('#')[0];
    const idx = clean.lastIndexOf('.');
    return idx >= 0 ? clean.slice(idx).toLowerCase() : '';
}

export function getSafeBaseName(name: string): string {
    const clean = (name || '').replace(/\\/g, '/').split('/').pop() || '';
    return clean.replace(/[^a-zA-Z0-9._-]/g, '');
}

export function stripExtension(name: string): string {
    const base = getSafeBaseName(name);
    const idx = base.lastIndexOf('.');
    return idx > 0 ? base.slice(0, idx) : base;
}

export function bytesToBase64(bytes: Uint8Array): string {
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
        const sub = bytes.subarray(i, i + chunkSize);
        binary += String.fromCharCode(...sub);
    }
    return btoa(binary);
}

export function base64ToBytes(b64: string): Uint8Array {
    const binary = atob((b64 || '').replace(/\s+/g, ''));
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        out[i] = binary.charCodeAt(i);
    }
    return out;
}

export function estimateReadingTime(text: string): number {
    const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 190));
}

export function formatDateEs(dateStr: string): string {
    if (!dateStr) return '';
    try {
        const d = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T12:00:00`);
        if (Number.isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    } catch {
        return dateStr;
    }
}

export function renderRichText(markdown: string): string {
    const rawHtml = marked.parse(markdown || '') as string;
    return rawHtml
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
        .replace(/\son\w+="[^"]*"/gi, '')
        .replace(/\son\w+='[^']*'/gi, '')
        .replace(/javascript:/gi, '');
}

export function parseVideoSource(url?: string): { kind: 'youtube' | 'direct'; src: string } | null {
    if (!url || !url.trim()) return null;
    const clean = url.trim();
    const ytMatch = clean.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch) {
        return { kind: 'youtube', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
    }
    if (
        /^https?:\/\/.+\.(mp4|webm|ogg)(\?.*)?$/i.test(clean) ||
        clean.startsWith('/api/media/') ||
        clean.startsWith('/')
    ) {
        return { kind: 'direct', src: clean };
    }
    return null;
}
