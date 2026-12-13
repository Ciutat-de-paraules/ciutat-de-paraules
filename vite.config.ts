import { defineConfig } from 'vite';

// El contingut (contingut/**/*.yaml) s'importa com a text a src/ui/main.ts i el motor el carrega al navegador.
// «npm run build» valida el contingut abans de construir.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', target: 'es2022' }
});
