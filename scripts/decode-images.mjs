// Card photos are stored in the repo as base64 text (src/assets/cards/*.jpg.b64)
// and decoded into public/images/ before the Vite build, so the published site
// serves ordinary JPEG files at <base>images/<name>.jpg.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const src = 'src/assets/cards'
const out = join('public', 'images')
await mkdir(out, { recursive: true })
for (const f of await readdir(src)) {
  if (!f.endsWith('.b64')) continue
  const b64 = (await readFile(join(src, f), 'utf8')).replace(/\s+/g, '')
  const name = f.slice(0, -4)
  await writeFile(join(out, name), Buffer.from(b64, 'base64'))
  console.log('decode-images: wrote', join(out, name))
}

// Shareable A4 PDF guides are stored as base64 text (src/assets/guides/*.pdf.b64)
// and decoded into public/guides/ before the Vite build, so the published site
// serves ordinary PDF files at <base>guides/<name>.pdf.
const guidesSrc = 'src/assets/guides'
const guidesOut = join('public', 'guides')
await mkdir(guidesOut, { recursive: true })
for (const f of await readdir(guidesSrc)) {
  if (!f.endsWith('.b64')) continue
  const b64 = (await readFile(join(guidesSrc, f), 'utf8')).replace(/\s+/g, '')
  const name = f.slice(0, -4)
  await writeFile(join(guidesOut, name), Buffer.from(b64, 'base64'))
  console.log('decode-images: wrote', join(guidesOut, name))
}
