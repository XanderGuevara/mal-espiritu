// src/lib/cms.ts
// Motor CMS 100% compatible con Cloudflare Workers / Pages (KV + R2 + GitHub API fallback)
import type { CmsDatabase, Historia, Noticia, SiteSettings, MediaAsset } from './types';
import { INITIAL_CMS_DATA } from './seed';
import { getCloudflareEnv, getEnvVar } from './runtime-env';
import { base64ToBytes, bytesToBase64, getSafeBaseName } from './utils';

const KV_DB_KEY = 'cms:database:v1';
const KV_MEDIA_PREFIX = 'cms:media:';

let edgeMemoryDb: CmsDatabase | null = null;
const edgeMemoryMedia = new Map<string, Uint8Array>();
let githubCacheTimestamp = 0;
const GITHUB_CACHE_TTL_MS = 15_000;

function getGithubConfig() {
    const token = getEnvVar('GITHUB_TOKEN');
    const repo = getEnvVar('GITHUB_REPO');
    const branch = getEnvVar('GITHUB_BRANCH') || 'main';
    return token && repo ? { token, repo, branch } : null;
}

export function getStorageModeInfo(): {
    mode: 'cloudflare-kv' | 'github' | 'edge-memory';
    label: string;
} {
    const cfEnv = getCloudflareEnv();
    if (cfEnv?.CMS_KV) {
        const hasR2 = Boolean(cfEnv.CMS_MEDIA);
        return {
            mode: 'cloudflare-kv',
            label: hasR2
                ? 'Cloudflare Edge Activo (KV + R2 Storage)'
                : 'Cloudflare Edge Activo (Workers KV Persistente)',
        };
    }
    if (getGithubConfig()) {
        return {
            mode: 'github',
            label: 'Cloudflare Edge + GitHub Cloud Sync Activo',
        };
    }
    return {
        mode: 'edge-memory',
        label: 'Memoria Temporal Edge — Vincula un Namespace KV llamado CMS_KV en Cloudflare para guardado permanente',
    };
}

function cloneData<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj)) as T;
}

function normalizeDb(raw?: Partial<CmsDatabase> | null): CmsDatabase {
    const src = raw || {};
    return {
        settings: { ...INITIAL_CMS_DATA.settings, ...(src.settings || {}) },
        historias: Array.isArray(src.historias) ? src.historias : cloneData(INITIAL_CMS_DATA.historias),
        noticias: Array.isArray(src.noticias) ? src.noticias : cloneData(INITIAL_CMS_DATA.noticias),
        confesiones: Array.isArray(src.confesiones) ? src.confesiones : cloneData(INITIAL_CMS_DATA.confesiones),
        media: Array.isArray(src.media) ? src.media : cloneData(INITIAL_CMS_DATA.media),
    };
}

async function githubGetFile(filePath: string): Promise<{ contentBase64: string; sha: string } | null> {
    const cfg = getGithubConfig();
    if (!cfg) return null;
    const url = `https://api.github.com/repos/${cfg.repo}/contents/${filePath}?ref=${encodeURIComponent(cfg.branch)}`;
    const res = await fetch(url, {
        headers: {
            Authorization: `Bearer ${cfg.token}`,
            Accept: 'application/vnd.github+json',
            'User-Agent': 'MalEspiritu-Cloudflare-CMS',
            'X-GitHub-Api-Version': '2022-11-28',
        },
    });
    if (res.status === 404) return null;
    if (!res.ok) {
        throw new Error(`GitHub API GET error (${res.status}) en ${filePath}`);
    }
    const json = (await res.json()) as { content: string; sha: string };
    return { contentBase64: (json.content || '').replace(/\s+/g, ''), sha: json.sha };
}

async function githubPutFile(filePath: string, bytes: Uint8Array, commitMessage: string): Promise<void> {
    const cfg = getGithubConfig();
    if (!cfg) return;
    const existing = await githubGetFile(filePath);
    const url = `https://api.github.com/repos/${cfg.repo}/contents/${filePath}`;
    const body: Record<string, unknown> = {
        message: commitMessage,
        content: bytesToBase64(bytes),
        branch: cfg.branch,
    };
    if (existing?.sha) body.sha = existing.sha;

    const res = await fetch(url, {
        method: 'PUT',
        headers: {
            Authorization: `Bearer ${cfg.token}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
            'User-Agent': 'MalEspiritu-Cloudflare-CMS',
            'X-GitHub-Api-Version': '2022-11-28',
        },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`GitHub API PUT error (${res.status}): ${errText}`);
    }
}

export async function readCmsDb(): Promise<CmsDatabase> {
    const cfEnv = getCloudflareEnv();

    // 1. Cloudflare KV (primario en Cloudflare Pages / Workers y Miniflare local)
    if (cfEnv?.CMS_KV) {
        try {
            const stored = await cfEnv.CMS_KV.get<Partial<CmsDatabase>>(KV_DB_KEY, 'json');
            if (stored) {
                const db = normalizeDb(stored);
                edgeMemoryDb = db;
                return cloneData(db);
            }
            const seeded = cloneData(INITIAL_CMS_DATA);
            await cfEnv.CMS_KV.put(KV_DB_KEY, JSON.stringify(seeded));
            edgeMemoryDb = seeded;
            return cloneData(seeded);
        } catch (err) {
            console.error('[CMS KV Read]', err);
            if (edgeMemoryDb) return cloneData(edgeMemoryDb);
        }
    }

    // 2. GitHub Cloud Sync opcional
    if (getGithubConfig()) {
        if (edgeMemoryDb && Date.now() - githubCacheTimestamp < GITHUB_CACHE_TTL_MS) {
            return cloneData(edgeMemoryDb);
        }
        try {
            const remote = await githubGetFile('data/cms.json');
            if (remote) {
                const jsonText = new TextDecoder().decode(base64ToBytes(remote.contentBase64));
                const db = normalizeDb(JSON.parse(jsonText));
                edgeMemoryDb = db;
                githubCacheTimestamp = Date.now();
                return cloneData(db);
            }
        } catch (err) {
            console.error('[CMS GitHub Read]', err);
            if (edgeMemoryDb) return cloneData(edgeMemoryDb);
        }
    }

    // 3. Respaldo en memoria del Worker
    if (!edgeMemoryDb) {
        edgeMemoryDb = cloneData(INITIAL_CMS_DATA);
    }
    return cloneData(edgeMemoryDb);
}

export async function writeCmsDb(db: CmsDatabase, reason: string = 'Actualizar contenido CMS'): Promise<void> {
    const normalized = normalizeDb(db);
    edgeMemoryDb = cloneData(normalized);
    githubCacheTimestamp = Date.now();
    const jsonString = JSON.stringify(normalized, null, 2);

    const cfEnv = getCloudflareEnv();
    if (cfEnv?.CMS_KV) {
        await cfEnv.CMS_KV.put(KV_DB_KEY, jsonString);
    }

    if (getGithubConfig()) {
        const bytes = new TextEncoder().encode(jsonString);
        await githubPutFile('data/cms.json', bytes, `cms: ${reason}`);
    }
}

export async function saveUploadedMedia(
    safeFileName: string,
    bytes: Uint8Array,
    mediaType: 'image' | 'audio' | 'video',
    contentType?: string
): Promise<MediaAsset> {
    const cleanName = getSafeBaseName(safeFileName);
    edgeMemoryMedia.set(cleanName, bytes);

    const cfEnv = getCloudflareEnv();
    if (cfEnv?.CMS_MEDIA) {
        await cfEnv.CMS_MEDIA.put(cleanName, bytes, {
            httpMetadata: contentType ? { contentType } : undefined,
        });
    } else if (cfEnv?.CMS_KV) {
        await cfEnv.CMS_KV.put(`${KV_MEDIA_PREFIX}${cleanName}`, bytes, {
            metadata: { contentType: contentType || '', uploadedAt: Date.now() },
        });
    }

    if (getGithubConfig()) {
        await githubPutFile(`data/uploads/${cleanName}`, bytes, `media: subir ${cleanName}`);
    }

    const asset: MediaAsset = {
        name: cleanName,
        url: `/api/media/${encodeURIComponent(cleanName)}`,
        type: mediaType,
        uploadedAt: new Date().toISOString().slice(0, 10),
        isBuiltIn: false,
    };

    const db = await readCmsDb();
    db.media = [asset, ...db.media.filter((m) => m.url !== asset.url)];
    await writeCmsDb(db, `registrar archivo ${cleanName}`);
    return asset;
}

export async function readUploadedMediaBytes(fileName: string): Promise<Uint8Array | null> {
    const cleanName = getSafeBaseName(fileName);
    if (!cleanName) return null;

    const cfEnv = getCloudflareEnv();
    if (cfEnv?.CMS_MEDIA) {
        const obj = await cfEnv.CMS_MEDIA.get(cleanName);
        if (obj) return new Uint8Array(await obj.arrayBuffer());
    }

    if (cfEnv?.CMS_KV) {
        const buf = await cfEnv.CMS_KV.get(`${KV_MEDIA_PREFIX}${cleanName}`, 'arrayBuffer');
        if (buf) return new Uint8Array(buf);
    }

    if (edgeMemoryMedia.has(cleanName)) {
        return edgeMemoryMedia.get(cleanName) || null;
    }

    if (getGithubConfig()) {
        const remote = await githubGetFile(`data/uploads/${cleanName}`);
        if (remote) {
            const bytes = base64ToBytes(remote.contentBase64);
            edgeMemoryMedia.set(cleanName, bytes);
            return bytes;
        }
    }

    return null;
}

export async function getPublishedHistorias(): Promise<Historia[]> {
    const db = await readCmsDb();
    return db.historias
        .filter((h) => h.status === 'published')
        .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
}

export async function getPublishedNoticias(): Promise<Noticia[]> {
    const db = await readCmsDb();
    return db.noticias
        .filter((n) => n.status === 'published')
        .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
}

export async function getSiteSettings(): Promise<SiteSettings> {
    const db = await readCmsDb();
    return db.settings;
}
