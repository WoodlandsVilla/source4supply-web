import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Production: served from the root of https://www.source4supply.co.uk (default base /).
// For the github.io project preview, build with VITE_BASE_PATH=/source4supply-web/ (npm run build:preview).
function normalizeBase(raw?: string): string {
  const trimmed = (raw ?? '/').trim()
  if (!trimmed || trimmed === '/') return '/'
  const withLeading = trimmed.startsWith('/') ? trimmed : '/' + trimmed
  return withLeading.endsWith('/') ? withLeading : withLeading + '/'
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH),
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false },
})
