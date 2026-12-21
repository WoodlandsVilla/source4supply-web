// GitHub Pages serves 404.html for unknown paths; the app shell reads the path.
import { copyFile, access, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const out = 'dist'
try {
  await access(join(out, 'index.html'))
} catch {
  console.error('prepare-static: dist/index.html missing')
  process.exit(1)
}
await copyFile(join(out, 'index.html'), join(out, '404.html'))
await writeFile(join(out, '.nojekyll'), '')
// Pre-rendered copy so /privacy returns 200 on GitHub Pages.
await mkdir(join(out, 'privacy'), { recursive: true })
await copyFile(join(out, 'index.html'), join(out, 'privacy', 'index.html'))
// GitHub Pages custom domain.
await writeFile(join(out, 'CNAME'), 'www.source4supply.co.uk\n')
console.log('prepare-static: wrote 404.html, .nojekyll, privacy/index.html, CNAME')
