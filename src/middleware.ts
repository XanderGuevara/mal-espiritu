// src/middleware.ts
import { defineMiddleware } from 'astro:middleware';
import { setCloudflareEnv, type CloudflareEnvBindings } from './lib/runtime-env';

export const onRequest = defineMiddleware(async (context, next) => {
    // Capturar bindings del runtime de Cloudflare (CMS_KV, CMS_MEDIA, variables secretas)
    const runtime = (context.locals as { runtime?: { env?: CloudflareEnvBindings } })?.runtime;
    if (runtime?.env) {
        setCloudflareEnv(runtime.env);
    }

    const { pathname, search } = context.url;

    // Compatibilidad con enlaces antiguos (/mal-espiritu/...)
    if (pathname === '/mal-espiritu' || pathname.startsWith('/mal-espiritu/')) {
        const rest = pathname.replace(/^\/mal-espiritu\/?/, '/');
        const target = (rest.startsWith('/') ? rest : `/${rest}`) + search;
        return context.redirect(target, 302);
    }

    return next();
});
