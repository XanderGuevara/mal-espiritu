// src/pages/api/confesiones.ts
import type { APIRoute } from 'astro';
import { readCmsDb, writeCmsDb, saveUploadedMedia } from '../../lib/cms';
import { getFileExtension, slugify, stripExtension } from '../../lib/utils';

const IMAGE_MIME: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.avif': 'image/avif',
};
const MAX_READER_IMAGE = 5 * 1024 * 1024; // 5 MB

export const POST: APIRoute = async ({ request }) => {
    try {
        const contentType = request.headers.get('content-type') || '';
        let name = '';
        let email = '';
        let location = '';
        let title = '';
        let message = '';
        let honeypot = '';
        let uploadedImageUrl = '';

        if (contentType.includes('multipart/form-data')) {
            const form = await request.formData();
            name = String(form.get('nombre') || '').trim();
            email = String(form.get('email') || '').trim();
            location = String(form.get('ubicacion') || '').trim();
            title = String(form.get('titulo') || '').trim();
            message = String(form.get('mensaje') || '').trim();
            honeypot = String(form.get('website') || '').trim();

            const file = form.get('evidencia');
            if (file instanceof File && file.size > 0) {
                if (file.size > MAX_READER_IMAGE) {
                    return new Response(
                        JSON.stringify({ ok: false, error: 'La fotografía no debe superar 5 MB.' }),
                        { status: 400, headers: { 'Content-Type': 'application/json' } }
                    );
                }
                const ext = getFileExtension(file.name || '') || '.jpg';
                const mime = IMAGE_MIME[ext];
                if (!mime) {
                    return new Response(
                        JSON.stringify({ ok: false, error: 'La evidencia debe ser una imagen (JPG, PNG, WEBP).' }),
                        { status: 400, headers: { 'Content-Type': 'application/json' } }
                    );
                }
                const safeName = `lector-${Date.now()}-${slugify(stripExtension(file.name || 'foto')).slice(0, 32)}${ext}`;
                const bytes = new Uint8Array(await file.arrayBuffer());
                const asset = await saveUploadedMedia(safeName, bytes, 'image', mime);
                uploadedImageUrl = asset.url;
            }
        } else {
            const body = await request.json();
            name = String(body?.nombre || '').trim();
            email = String(body?.email || '').trim();
            location = String(body?.ubicacion || '').trim();
            title = String(body?.titulo || '').trim();
            message = String(body?.mensaje || '').trim();
            honeypot = String(body?.website || '').trim();
        }

        if (honeypot) {
            return new Response(JSON.stringify({ ok: true }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        if (!name || !message || message.length < 15) {
            return new Response(
                JSON.stringify({
                    ok: false,
                    error: 'Por favor ingresa tu nombre/alias y un relato de al menos 15 caracteres.',
                }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const db = await readCmsDb();
        db.confesiones.unshift({
            id: `conf-${Date.now().toString(36)}`,
            name: name.slice(0, 80),
            email: email.slice(0, 120),
            location: (location || 'Ubicación no especificada').slice(0, 100),
            title: (title || `Relato de ${name}`).slice(0, 140),
            message: message.slice(0, 12000),
            imageUrl: uploadedImageUrl || undefined,
            createdAt: new Date().toISOString(),
            status: 'pending',
        });

        await writeCmsDb(db, `nueva confesión de lector ${name}`);

        return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        console.error('[Confesiones API]', err);
        return new Response(
            JSON.stringify({ ok: false, error: 'No se pudo registrar tu confesión en este momento.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
};
