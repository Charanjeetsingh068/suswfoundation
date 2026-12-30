import { existsSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/** Makes `npm run preview` serve each page's own HTML, as a normal web host does. */
const pageFolders: Plugin = {
  name: 'page-folders',
  configurePreviewServer(server) {
    const { base, build } = server.config;
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url ?? '/').split('?');
      if (!path.endsWith('/') && existsSync(`${build.outDir}/${path.slice(base.length)}/index.html`)) req.url = `${path}/${query ? `?${query}` : ''}`;
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), pageFolders],
  // The build writes these while the dev server may be running.
  server: { watch: { ignored: ['**/dist/**', '**/dist-ssr/**', '**/dist-susw/**'] } },
  ssr: { noExternal: ['react-helmet-async'] },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
