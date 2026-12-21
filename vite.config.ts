import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Preview on GitHub Pages project site: /source4supply-web/ (default).
// When www.source4supply.co.uk is attached, build with VITE_BASE_PATH=/ (npm run build:custom-domain).
function normalizeBase(raw?: string): string {
  const trimmed = (raw ?? '/source4supply-web/').trim()
  if (!trimmed || trimmed === '/') return '/'
  const withLeading = trimmed.startsWith('/') ? trimmed : '/' + trimmed
  return withLeading.endsWith('/') ? withLeading : withLeading + '/'
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH),
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false },
})
