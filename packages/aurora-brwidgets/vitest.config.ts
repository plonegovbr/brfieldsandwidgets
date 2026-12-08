import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // `@plonegovbr/brwidgets` is shared with the Volto app, and is linked
    // into this one: use the React of this app.
    dedupe: ['react', 'react-dom'],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTesting.ts',
    exclude: ['**/node_modules/**'],
  },
});
