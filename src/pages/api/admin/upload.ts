// src/pages/api/admin/upload.ts
import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../lib/auth';
import { saveUploadedMedia } from '../../../lib/cms';
import { getFileExtension, slugify, stripExtension } from '../../../lib/utils';

const ALLOWED_EXT: Record<string, { kind: 'image' | 'audio' | 'video'; mime: string }> = {
    '.jpg': { kind: 'image', mime: 'image/jpeg' },
    '.jpeg': { kind: 'image', mime: 'image/jpeg' },
    '.png': { kind: 'image', mime: 'image/png' },
    '.webp': { kind: 'image', mime: 'image/webp' },
    '.gif': { kind: 'image', mime: 'image/gif' },
    '.avif': { kind: 'image', mime: 'image/avif' },
    '.mp3': { kind: 'audio', mime: 'audio/mpeg' },
    '.wav': { kind: 'audio', mime: 'audio/wav' },
    '.ogg': { kind: 'audio', mime: 'audio/ogg' },
    '.mp4': { kind: 'video', mime: 'video/mp4' },
    '.webm': { kind: 'video', mime: 'video/webm' },
};

const MAX_BYTES = 15 * 1024 * 1024; // 15 MB (dentro del límite de 25 MB de Cloudflare KV)

export const POST: APIRoute = async ({ request, cookies }) => {
    if (!(await isAuthenticated(cookies))) {
        return new Response(JSON.stringify({ ok: false, error: 'No autorizado.' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    try {
        const formData = await request.formData();
        const file = formData.get('file');
        if (!(file instanceof File)) {
            return new Response(JSON.stringify({ ok: false, error: 'No se recibió ningún archivo.' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        if (file.size > MAX_BYTES) {
            return new Response(
                JSON.stringify({ ok: false, error: 'El archivo supera el límite de 15 MB.' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const origExt = getFileExtension(file.name || '') || '.jpg';
        const meta = ALLOWED_EXT[origExt];
        if (!meta) {
            return new Response(
                JSON.stringify({
                    ok: false,
                    error: 'Formato no permitido. Usa JPG, PNG, WEBP, GIF, MP3, WAV o MP4.',
                }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const baseName = slugify(stripExtension(file.name || 'archivo')).slice(0, 48);
        const safeFileName = `${Date.now()}-${baseName}${origExt}`;
        const bytes = new Uint8Array(await file.arrayBuffer());

        const asset = await saveUploadedMedia(safeFileName, bytes, meta.kind, meta.mime);

        return new Response(JSON.stringify({ ok: true, asset }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        console.error('[Upload API]', err);
        return new Response(
            JSON.stringify({ ok: false, error: 'Error al guardar el archivo en Cloudflare Edge.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
};
