import { defineConfig } from 'vitest/config';
import preact from '@preact/preset-vite';

// base './' supaya hasil build bisa dibuka dari folder mana pun (artifact, hosting statis, subfolder).
export default defineConfig({
  base: './',
  plugins: [preact()],
  build: { target: 'es2020', assetsInlineLimit: 0 },
  test: { environment: 'node' },
});
