import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // NEXT_PUBLIC_ lets the keys Vercel's Supabase integration adds work as-is.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
