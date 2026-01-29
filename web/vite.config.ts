import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for a simple React + TS web client.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
