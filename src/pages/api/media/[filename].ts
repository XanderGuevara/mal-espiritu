// src/pages/api/media/[filename].ts
import type { APIRoute } from 'astro';
import { readUploadedMediaBytes } from '../../../lib/cms';
import { getFileExtension, getSafeBaseName } from '../../../lib/utils';

const MIME_MAP: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.avif': 'image/avif',
    '.svg': 'image/svg+xml',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.ogg': 'audio/ogg',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
};

export const GET: APIRoute = async ({ params }) => {
    const rawName = params.filename || '';
    const safeName = getSafeBaseName(decodeURIComponent(rawName));
    if (!safeName) {
        return new Response('Archivo no especificado', { status: 400 });
    }

    const bytes = await readUploadedMediaBytes(safeName);
    if (!bytes) {
        return new Response('Archivo no encontrado', { status: 404 });
    }

    const ext = getFileExtension(safeName);
    const contentType = MIME_MAP[ext] || 'application/octet-stream';

    return new Response(bytes as unknown as BodyInit, {
        status: 200,
        headers: {
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
};
