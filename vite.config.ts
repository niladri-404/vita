
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // This allows process.env.API_KEY to be accessible in your code
    'process.env': process.env
  },
  server: {
    port: 5173,
    open: true
  }
});
