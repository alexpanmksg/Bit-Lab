import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://alexpanmksg.github.io/Bit-Lab/ (a GitHub Pages
// project site), so every asset URL must be prefixed with /Bit-Lab/.
// If the repo is renamed or moved to a custom domain, change `base` to match.
export default defineConfig({
  base: '/Bit-Lab/',
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
});
