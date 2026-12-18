import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // vercel's supabase integration uses NEXT_PUBLIC_ names
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
