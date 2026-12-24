import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Actions supplies both values, so the same code works at
// user.github.io/repo/ and on a custom domain.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({
    i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id-ID' } },
    filter: (page) => !new URL(page).pathname.startsWith(`${base.replace(/\/$/, '')}/en/`) // redirects only
      && !page.endsWith('/under-construction/'),
  })],
});
