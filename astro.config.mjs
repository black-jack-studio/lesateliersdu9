// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  devToolbar: { enabled: false },
  // Styles intégrés aux pages : pendant une mise en ligne, un fichier CSS séparé peut
  // répondre 404 un instant et laisser la page sans mise en forme.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()]
  }
});