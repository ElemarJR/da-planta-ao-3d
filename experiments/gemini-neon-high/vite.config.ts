import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    target: 'es2022',
    sourcemap: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'template.html',
      output: {
        format: 'iife',
        name: 'VeraMendesApp',
        entryFileNames: 'assets/app.js',
        assetFileNames: 'assets/app.[ext]',
      },
    },
  },
  server: {
    port: 4173,
    host: '127.0.0.1',
    open: '/template.html',
  },
});
