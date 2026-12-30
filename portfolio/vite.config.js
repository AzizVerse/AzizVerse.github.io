import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2022', rollupOptions: { input: ['index.html', 'invoice-demo/index.html', 'payment-demo/index.html', 'support-demo/index.html'] } } });
