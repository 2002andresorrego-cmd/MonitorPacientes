import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Todo lo que empiece con /api se reenvía al backend en el puerto 5000
      '/api': 'http://localhost:5000'
    }
  }
});
