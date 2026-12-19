// src/pages/api/admin/cms.ts
import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../lib/auth';
import { readCmsDb, writeCmsDb, getStorageModeInfo } from '../../../lib/cms';
import { slugify } from '../../../lib/utils';
import type { Historia, Noticia, GalleryItem } from '../../../lib/types';

function jsonResponse(payload: unknown, status = 200) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });
}

function sanitizeGallery(raw: unknown, coverUrl: string): GalleryItem[] {
    if (!Array.isArray(raw)) {
        return coverUrl ? [{ url: coverUrl }] : [];
    }
    const items = raw
        .map((item) => {
            if (typeof item === 'string') return { url: item.trim(), caption: '' };
            if (item && typeof item === 'object' && 'url' in item) {
                return {
                    url: String((item as GalleryItem).url || '').trim(),
                    caption: String((item as GalleryItem).caption || '').trim(),
                };
            }
            return null;
        })
        .filter((x): x is { url: string; caption: string } => Boolean(x && x.url));
    return items;
}

export const GET: APIRoute = async ({ cookies }) => {
    if (!(await isAuthenticated(cookies))) {
        return jsonResponse({ ok: false, error: 'No autorizado' }, 401);
    }
    const db = await readCmsDb();
    return jsonResponse({ ok: true, db, storage: getStorageModeInfo() });
};

export const POST: APIRoute = async ({ request, cookies }) => {
    if (!(await isAuthenticated(cookies))) {
        return jsonResponse({ ok: false, error: 'Sesión expirada o no autorizada' }, 401);
    }

    try {
        const body = await request.json();
        const action = String(body?.action || '');
        const db = await readCmsDb();

        if (action === 'save_historia') {
            const input = body.item || {};
            const originalSlug = String(body.originalSlug || '').trim();
            const title = String(input.title || '').trim();
            if (!title) return jsonResponse({ ok: false, error: 'El título es obligatorio.' }, 400);

            let slug = slugify(input.slug || title);
            if (!originalSlug) {
                let counter = 2;
                const baseSlug = slug;
                while (db.historias.some((h) => h.slug === slug)) {
                    slug = `${baseSlug}-${counter++}`;
                }
            }

            const image = String(input.image || '/img/munecas.jpg').trim();
            const tags = Array.isArray(input.tags)
                ? input.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
                : String(input.tags || '')
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean);

            const dangerRaw = String(input.dangerLevel || 'Alto');
            const dangerLevel: Historia['dangerLevel'] = (
                ['Bajo', 'Moderado', 'Alto', 'Extremo'] as const
            ).includes(dangerRaw as Historia['dangerLevel'])
                ? (dangerRaw as Historia['dangerLevel'])
                : 'Alto';

            const historia: Historia = {
                slug,
                title,
                location: String(input.location || 'Ubicación Clasificada').trim(),
                image,
                gallery: sanitizeGallery(input.gallery, image),
                extract: String(input.extract || '').trim() || String(input.content || '').slice(0, 170).trim(),
                content: String(input.content || '').trim(),
                author: String(input.author || 'Archivo Central').trim(),
                publishedAt: String(input.publishedAt || new Date().toISOString().slice(0, 10)).trim(),
                tags,
                isNew: Boolean(input.isNew),
                isPopular: Boolean(input.isPopular),
                dangerLevel,
                videoUrl: String(input.videoUrl || '').trim(),
                audioUrl: String(input.audioUrl || '').trim(),
                status: input.status === 'draft' ? 'draft' : 'published',
            };

            const targetSlug = originalSlug || slug;
            const idx = db.historias.findIndex((h) => h.slug === targetSlug);
            if (idx >= 0) {
                db.historias[idx] = historia;
                if (db.settings.featuredStorySlug === originalSlug) {
                    db.settings.featuredStorySlug = historia.slug;
                }
            } else {
                db.historias.unshift(historia);
            }

            await writeCmsDb(db, `guardar historia ${historia.slug}`);
            return jsonResponse({ ok: true, item: historia, db });
        }

        if (action === 'delete_historia') {
            const slug = String(body.slug || '');
            db.historias = db.historias.filter((h) => h.slug !== slug);
            await writeCmsDb(db, `eliminar historia ${slug}`);
            return jsonResponse({ ok: true, db });
        }

        if (action === 'save_noticia') {
            const input = body.item || {};
            const originalSlug = String(body.originalSlug || '').trim();
            const title = String(input.title || '').trim();
            if (!title) return jsonResponse({ ok: false, error: 'El titular de la noticia es obligatorio.' }, 400);

            let slug = slugify(input.slug || title);
            if (!originalSlug) {
                let counter = 2;
                const baseSlug = slug;
                while (db.noticias.some((n) => n.slug === slug)) {
                    slug = `${baseSlug}-${counter++}`;
                }
            }

            const image = String(input.image || '/img/espana.jpg').trim();
            const noticia: Noticia = {
                slug,
                title,
                category: String(input.category || 'Investigación').trim(),
                location: String(input.location || 'Internacional').trim(),
                image,
                gallery: sanitizeGallery(input.gallery, image),
                summary: String(input.summary || '').trim() || String(input.content || '').slice(0, 180).trim(),
                content: String(input.content || '').trim(),
                author: String(input.author || 'Redacción Mal Espíritu').trim(),
                publishedAt: String(input.publishedAt || new Date().toISOString().slice(0, 10)).trim(),
                source: String(input.source || '').trim(),
                videoUrl: String(input.videoUrl || '').trim(),
                isBreaking: Boolean(input.isBreaking),
                status: input.status === 'draft' ? 'draft' : 'published',
            };

            const targetSlug = originalSlug || slug;
            const idx = db.noticias.findIndex((n) => n.slug === targetSlug);
            if (idx >= 0) {
                db.noticias[idx] = noticia;
            } else {
                db.noticias.unshift(noticia);
            }

            await writeCmsDb(db, `guardar noticia ${noticia.slug}`);
            return jsonResponse({ ok: true, item: noticia, db });
        }

        if (action === 'delete_noticia') {
            const slug = String(body.slug || '');
            db.noticias = db.noticias.filter((n) => n.slug !== slug);
            await writeCmsDb(db, `eliminar noticia ${slug}`);
            return jsonResponse({ ok: true, db });
        }

        if (action === 'save_settings') {
            const next = body.settings || {};
            db.settings = {
                ...db.settings,
                ...next,
                curiosities: Array.isArray(next.curiosities)
                    ? next.curiosities
                          .map((c: Record<string, unknown>, i: number) => ({
                              id: String(c.id || `cur-${Date.now()}-${i}`),
                              title: String(c.title || '').trim(),
                              description: String(c.description || '').trim(),
                          }))
                          .filter((c: { title: string; description: string }) => c.title || c.description)
                    : db.settings.curiosities,
            };
            await writeCmsDb(db, 'actualizar configuración de portada');
            return jsonResponse({ ok: true, settings: db.settings, db });
        }

        if (action === 'update_confesion') {
            const id = String(body.id || '');
            if (body.remove) {
                db.confesiones = db.confesiones.filter((c) => c.id !== id);
            } else {
                const target = db.confesiones.find((c) => c.id === id);
                if (target && body.status) {
                    target.status = body.status;
                }
            }
            await writeCmsDb(db, `moderar confesión ${id}`);
            return jsonResponse({ ok: true, db });
        }

        if (action === 'publish_confesion') {
            const id = String(body.id || '');
            const conf = db.confesiones.find((c) => c.id === id);
            if (!conf) return jsonResponse({ ok: false, error: 'Confesión no encontrada.' }, 404);

            const baseTitle = conf.title || `Testimonio desde ${conf.location || 'las sombras'}`;
            let slug = slugify(baseTitle);
            let counter = 2;
            const rootSlug = slug;
            while (db.historias.some((h) => h.slug === slug)) {
                slug = `${rootSlug}-${counter++}`;
            }

            const coverImage = conf.imageUrl || '/img/japon.jpg';
            const nuevaHistoria: Historia = {
                slug,
                title: baseTitle,
                location: conf.location || 'Ubicación Anónima',
                image: coverImage,
                gallery: conf.imageUrl ? [{ url: conf.imageUrl, caption: `Evidencia enviada por ${conf.name}` }] : [],
                extract: conf.message.slice(0, 175).trim() + (conf.message.length > 175 ? '...' : ''),
                content: conf.message,
                author: `Testimonio: ${conf.name || 'Anónimo'}`,
                publishedAt: new Date().toISOString().slice(0, 10),
                tags: ['Testimonios', 'Lectores'],
                isNew: true,
                isPopular: false,
                dangerLevel: 'Moderado',
                status: 'published',
            };

            db.historias.unshift(nuevaHistoria);
            conf.status = 'approved';
            conf.publishedSlug = slug;

            await writeCmsDb(db, `publicar confesión ${id} como expediente ${slug}`);
            return jsonResponse({ ok: true, historia: nuevaHistoria, db });
        }

        if (action === 'delete_media') {
            const url = String(body.url || '');
            db.media = db.media.filter((m) => m.url !== url || m.isBuiltIn);
            await writeCmsDb(db, 'eliminar referencia multimedia');
            return jsonResponse({ ok: true, db });
        }

        return jsonResponse({ ok: false, error: `Acción desconocida: ${action}` }, 400);
    } catch (err) {
        console.error('[CMS API]', err);
        return jsonResponse({ ok: false, error: 'Error interno al guardar cambios.' }, 500);
    }
};
