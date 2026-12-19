// src/lib/runtime-env.ts

export interface CloudflareKvNamespace {
    get(key: string, type?: 'text'): Promise<string | null>;
    get<T = unknown>(key: string, type: 'json'): Promise<T | null>;
    get(key: string, type: 'arrayBuffer'): Promise<ArrayBuffer | null>;
    put(
        key: string,
        value: string | ArrayBuffer | ArrayBufferView,
        options?: { metadata?: Record<string, unknown> }
    ): Promise<void>;
    delete(key: string): Promise<void>;
}

export interface CloudflareR2ObjectBody {
    arrayBuffer(): Promise<ArrayBuffer>;
}

export interface CloudflareR2Bucket {
    get(key: string): Promise<CloudflareR2ObjectBody | null>;
    put(
        key: string,
        value: ArrayBuffer | ArrayBufferView,
        options?: { httpMetadata?: { contentType?: string } }
    ): Promise<unknown>;
    delete(key: string): Promise<void>;
}

export interface CloudflareEnvBindings {
    CMS_KV?: CloudflareKvNamespace;
    CMS_MEDIA?: CloudflareR2Bucket;
    ADMIN_PASSWORD?: string;
    SESSION_SECRET?: string;
    PUBLIC_SITE_URL?: string;
    GITHUB_TOKEN?: string;
    GITHUB_REPO?: string;
    GITHUB_BRANCH?: string;
    [key: string]: unknown;
}

let activeEnv: CloudflareEnvBindings = {};

export function setCloudflareEnv(env?: CloudflareEnvBindings | null): void {
    if (env && typeof env === 'object') {
        activeEnv = env;
    }
}

export function getCloudflareEnv(): CloudflareEnvBindings {
    return activeEnv;
}

export function getEnvVar(key: string): string {
    const fromCf = activeEnv?.[key];
    if (typeof fromCf === 'string' && fromCf.length > 0) return fromCf;

    const metaEnv = (import.meta as unknown as { env?: Record<string, unknown> }).env;
    const fromMeta = metaEnv?.[key];
    if (typeof fromMeta === 'string' && fromMeta.length > 0) return fromMeta;

    if (typeof globalThis !== 'undefined' && 'process' in globalThis) {
        const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
        const fromProc = proc?.env?.[key];
        if (typeof fromProc === 'string' && fromProc.length > 0) return fromProc;
    }

    return '';
}
