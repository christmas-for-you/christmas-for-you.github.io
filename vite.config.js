import { existsSync } from 'node:fs';
import { defineConfig } from 'vite';

const soundtrack = ['christmas-tree.mp3', 'christmas-tree.m4a']
  .find(name => existsSync(new URL(`./public/audio/${name}`, import.meta.url)));

// Pure HTTP + IPv4 0.0.0.0 binding + allowedHosts: true for instant, warning-free LAN access
export default defineConfig({
  base: './',
  define: { __SHOW_TRACK__: JSON.stringify(soundtrack || '') },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    cors: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: false,
    cors: true,
    allowedHosts: true,
  },
  build: { target: 'es2022', outDir: 'dist' },
});
