import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dockbar.com.br',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
