import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';

// CRM pages (/admin/*, /my-project/*) are SSR (prerender: false), so they ship
// as Vercel serverless functions. When DEPLOY_TARGET=public the postbuild
// script `scripts/purge-crm-from-public-build.mjs` strips those functions and
// routes from .vercel/output so the public playerstall.com project does not
// expose the CRM.

// https://astro.build/config
export default defineConfig({
  site: 'https://www.playerstall.com',
  output: 'static',
  adapter: vercel(),
  integrations: [mdx()],
  vite: {
    build: {
      // Room planner / 3D client bundles exceed Vite’s default 500 kB warning threshold.
      chunkSizeWarningLimit: 900,
    },
  },
  // Production redirects live in vercel.json (single-hop, no chain).
  // These duplicates are kept ONLY so `npm run dev` handles legacy URLs locally.
  redirects: {
    '/services': '/custom-athletic-lockers',
    '/sports_locker.html': '/custom-athletic-lockers',
    '/staff.html': '/contact',
    '/other.html': '/custom-athletic-lockers',
    '/custom.html': '/custom-athletic-lockers',
    '/contact.html': '/contact',
    '/wall_locker.html': '/sport/hockey',
    '/full.html': '/custom-athletic-lockers',
    '/football_stalls.html': '/sport/football',
    '/hockey_stalls.html': '/sport/hockey',
    '/hockey': '/sport/hockey',
    '/basketball_stalls.html': '/sport/basketball',
    '/baseball_stalls.html': '/sport/baseball',
    '/soccer_stalls.html': '/sport/soccer',
    '/semi_pro.html': '/product-semi-pro-locker',
    '/pro.html': '/custom-athletic-lockers',
    '/product-pro-locker': '/custom-athletic-lockers',
    '/pdf/pro-locker-spec': '/custom-athletic-lockers',
    // old spec sheets: now the ones from HQ (Monika, 10 Dec 2026)
    '/pdf/elite-locker-spec': '/spec-sheets/Model-Z-Specification-Sheet.pdf',
    '/pdf/model-l-locker-spec': '/spec-sheets/Model-L-Specification-Sheet.pdf',
    '/pdf/model-s-locker-spec': '/spec-sheets/Model-S-Specification-Sheet.pdf',
    '/pdf/model-x-locker-spec': '/spec-sheets/Model-X-Specification-Sheet.pdf',
    '/pdf/stadium-locker-spec': '/spec-sheets/Stadium-Specification-Sheet.pdf',
    '/pdf/essential-locker-spec': '/custom-athletic-lockers',
    '/stadium.html': '/product-stadium-locker',
    '/varsity.html': '/product-varsity-locker',
    '/quote.html': '/request-a-quote',
  },
});

