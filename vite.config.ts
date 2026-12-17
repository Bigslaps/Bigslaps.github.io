import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set by the deploy workflow: "/" for a <user>.github.io repo,
// "/<repo>/" for any other repo name. Defaults to "/" locally.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
