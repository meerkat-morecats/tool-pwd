import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        port: 6600
    },
    build: {
        outDir: 'dist',
        minify: 'esbuild'
    }
});