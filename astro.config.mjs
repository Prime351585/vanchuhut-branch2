// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vanchuhut.in',
  integrations: [sitemap()],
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
