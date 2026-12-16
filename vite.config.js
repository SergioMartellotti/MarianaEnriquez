import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Como los otros sitios: en GitHub Pages viviría en sergiomartellotti.github.io/MarianaEnriquez/,
// así que la versión publicada (npm run build y npm run preview) usa esa carpeta como base.
// Con dominio propio (por ejemplo marianaenriquez.com), cambiar a base: '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/MarianaEnriquez/' : '/',
  plugins: [react()],
}));
