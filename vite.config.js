import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from 'path';

export default defineConfig({
  plugins: [react()],
  base: '/cuba-free-version/', 
  define: {
    'process.env': {
      PUBLIC_URL: '',
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist', 
    emptyOutDir: true
  }
});
