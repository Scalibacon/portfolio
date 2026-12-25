import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serve o projeto em /portfolio/
  base: '/portfolio/',
  plugins: [react()],
  server: {
    port: 3000,
  },
  preview: {
    port: 4173,
  },
  build: {
    // Mantém o mesmo diretório usado pelo script de deploy (gh-pages -d build)
    outDir: 'build',
    assetsDir: 'assets',
  },
});
