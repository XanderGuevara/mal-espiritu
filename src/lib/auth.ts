// src/lib/auth.ts
// Autenticación compatible al 100% con Cloudflare Workers (Web Crypto API)
import type { AstroCookies } from 'astro';
import { getEnvVar } from './runtime-env';

const COOKIE_NAME = 'me_owner_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 días
const encoder = new TextEncoder();

function getAdminPassword(): string {
    return getEnvVar('ADMIN_PASSWORD') || 'malespiritu2026';
}

function getSigningSecret(): string {
    return getEnvVar('SESSION_SECRET') || `mal-espiritu-cf-edge::${getAdminPassword()}`;
}

export function isUsingDefaultPassword(): boolean {
    return !getEnvVar('ADMIN_PASSWORD');
}

function timingSafeStringEqual(a: string, b: string): boolean {
    const aBytes = encoder.encode(a);
    const bBytes = encoder.encode(b);
    if (aBytes.length !== bBytes.length) return false;
    let diff = 0;
    for (let i = 0; i < aBytes.length; i++) {
        diff |= aBytes[i] ^ bBytes[i];
    }
    return diff === 0;
}

export function verifyPassword(candidate: string): boolean {
    return timingSafeStringEqual(candidate || '', getAdminPassword());
}

async function hmacSha256Hex(message: string, secret: string): Promise<string> {
    const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const sigBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
    const sigBytes = new Uint8Array(sigBuffer);
    return Array.from(sigBytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
}

function toBase64Url(str: string): string {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url: string): string {
    const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    return atob(padded + '='.repeat(padLen));
}

export async function createSessionToken(): Promise<string> {
    const expiresAt = Date.now() + SESSION_TTL_MS;
    const payload = `owner:${expiresAt}`;
    const sig = await hmacSha256Hex(payload, getSigningSecret());
    return `${toBase64Url(payload)}.${sig}`;
}

export async function verifySessionToken(token?: string): Promise<boolean> {
    if (!token || !token.includes('.')) return false;
    const [b64, sig] = token.split('.');
    if (!b64 || !sig) return false;
    try {
        const payload = fromBase64Url(b64);
        const expectedSig = await hmacSha256Hex(payload, getSigningSecret());
        if (!timingSafeStringEqual(sig, expectedSig)) return false;

        const [, expStr] = payload.split(':');
        const exp = Number(expStr);
        return Number.isFinite(exp) && Date.now() < exp;
    } catch {
        return false;
    }
}

export async function isAuthenticated(cookies: AstroCookies): Promise<boolean> {
    const raw = cookies.get(COOKIE_NAME)?.value;
    return verifySessionToken(raw);
}

export async function setSessionCookie(cookies: AstroCookies): Promise<void> {
    const token = await createSessionToken();
    cookies.set(COOKIE_NAME, token, {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: import.meta.env.PROD,
        maxAge: Math.floor(SESSION_TTL_MS / 1000),
    });
}

export function clearSessionCookie(cookies: AstroCookies): void {
    cookies.delete(COOKIE_NAME, { path: '/' });
}
