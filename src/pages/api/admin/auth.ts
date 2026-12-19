// src/pages/api/admin/auth.ts
import type { APIRoute } from 'astro';
import { verifyPassword, setSessionCookie, clearSessionCookie, isAuthenticated } from '../../../lib/auth';

export const GET: APIRoute = async ({ cookies }) => {
    const authed = await isAuthenticated(cookies);
    return new Response(
        JSON.stringify({ authenticated: authed }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
};

export const POST: APIRoute = async ({ request, cookies }) => {
    try {
        const body = await request.json();
        const action = body?.action || 'login';

        if (action === 'logout') {
            clearSessionCookie(cookies);
            return new Response(JSON.stringify({ ok: true }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        const password = String(body?.password || '');
        if (!verifyPassword(password)) {
            return new Response(
                JSON.stringify({ ok: false, error: 'Contraseña incorrecta. Verifica tus credenciales.' }),
                { status: 401, headers: { 'Content-Type': 'application/json' } }
            );
        }

        await setSessionCookie(cookies);
        return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: 'Solicitud inválida.' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
    }
};
