// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/**
 * Fills in the Content-Security-Policy in _headers after each build. Small scripts sit inside the pages,
 * so the policy lists a fingerprint of each one; anything not on the list is blocked from running.
 */
const securityPolicy = () => ({
  name: 'security-policy',
  hooks: {
    /** @param {{ dir: URL }} built */
    'astro:build:done': async ({ dir }) => {
      const out = fileURLToPath(dir), hashes = new Set();
      for (const f of await readdir(out, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        for (const [, attrs, body] of (await readFile(out + f, 'utf8')).matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))
          if (body.trim() && !attrs.includes('ld+json')) hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
      }
      const google = 'https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://*.google.co.in';
      const policy = [
        "default-src 'self'",
        `script-src 'self' https://*.googletagmanager.com ${[...hashes].join(' ')}`,
        "style-src 'self' 'unsafe-inline'",
        `img-src 'self' data: ${google}`,
        `connect-src 'self' ${google}`,
        'frame-src https://www.google.com https://maps.google.com',
        "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'", 'upgrade-insecure-requests',
      ].join('; ');
      if (policy.length > 1950) throw new Error('Content-Security-Policy is over Cloudflare\u2019s 2,000 character line limit');
      const file = out + '_headers', text = await readFile(file, 'utf8');
      if (!text.includes('__CSP__')) throw new Error('public/_headers has lost its __CSP__ line');
      await writeFile(file, text.replace('__CSP__', policy));
    },
  },
});

export default defineConfig({
  site: 'https://vanchuhut.in',
  integrations: [sitemap(), securityPolicy()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained', responsiveStyles: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Dela Gothic One',
      cssVariable: '--font-display',
      fallbacks: ['Arial Black', 'sans-serif'],
      options: { variants: [{ weight: 400, style: 'normal', src: ['./src/assets/fonts/dela-gothic-one.woff2'] }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Anek Latin',
      cssVariable: '--font-text',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { weight: '400 800', stretch: '75% 125%', style: 'normal', src: ['./src/assets/fonts/anek-latin.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Hut Signs',
      cssVariable: '--font-signs',
      fallbacks: ['serif'],
      options: { variants: [{ weight: 600, style: 'normal', src: ['./src/assets/fonts/noto-serif-sc-signs.woff2'] }] },
    },
  ],
});
