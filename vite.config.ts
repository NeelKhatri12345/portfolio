import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { profile } from './src/data/profile.ts';
import { seoPlugin } from './scripts/seo-plugin.ts';

const resumeAvailable = Boolean(
  profile.resumePath && existsSync(path.resolve('public', profile.resumePath.replace(/^\//, ''))),
);

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin({ resumeAvailable })],
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
  },
  build: {
    target: 'es2022',
    cssMinify: true,
  },
});
