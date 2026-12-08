import { cp } from 'node:fs/promises';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2020',
  // Plone Aurora reads an add-on's translations from `locales/`, next to the
  // file that `main` names: copy them next to the build.
  onSuccess: async () => {
    await cp('locales', 'dist/locales', { recursive: true });
  },
});
