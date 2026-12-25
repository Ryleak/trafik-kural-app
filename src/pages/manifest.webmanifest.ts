import type { APIRoute } from 'astro';
import { UYGULAMA } from '../lib/kimlik';
import { yol } from '../lib/yol';

export const GET: APIRoute = () => {
  const belge = {
    name: `${UYGULAMA.ad} — ${UYGULAMA.altBaslik}`,
    short_name: UYGULAMA.ad,
    description: UYGULAMA.aciklama,
    lang: 'tr',
    start_url: yol(),
    scope: yol(),
    display: 'standalone',
    background_color: '#f6f7f9',
    theme_color: '#1d4ed8',
    icons: [
      {
        src: yol('ikon.svg'),
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  };

  return new Response(JSON.stringify(belge, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
