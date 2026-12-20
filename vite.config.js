import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

const soundtrack = ['christmas-tree.mp3', 'christmas-tree.m4a']
  .find(name => existsSync(new URL(`./public/audio/${name}`, import.meta.url)));
// Use the filename as stored on disk, including macOS Vietnamese accent normalization.
const endingTrack = readdirSync(new URL('./public/audio/', import.meta.url))
  .find(name => name.includes('VeJFayj_aZ0') && name.endsWith('.m4a'));

// Pure HTTP + IPv4 0.0.0.0 binding + allowedHosts: true for instant, warning-free LAN access
export default defineConfig({
  base: './',
  define: {
    __SHOW_TRACK__: JSON.stringify(soundtrack || ''),
    __ENDING_TRACK__: JSON.stringify(endingTrack || ''),
  },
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
