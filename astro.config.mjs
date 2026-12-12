import { defineConfig } from 'astro/config';

// Set SITE_URL in Vercel (e.g. https://www.yourdomain.com) once the domain is connected.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
});
