import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src', // Optional: Add alias for easier imports (e.g., import Navbar from '@/components/Navbar/Navbar')
    },
  },
});