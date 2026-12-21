import { chromium } from '/workspace/bbk-preview/src-repo/node_modules/playwright/index.mjs'
const base = process.argv[2] || 'http://localhost:4877/source4supply-web/'
const tag = process.argv[3] || 'local'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const results = {}
for (const [name, vp] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: name === 'mobile', hasTouch: name === 'mobile' })
  const page = await ctx.newPage()
  const errors = [], bad = []
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', e => errors.push(String(e)))
  page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()) })
  page.on('requestfailed', r => bad.push('FAILED ' + r.url()))
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForSelector('.app-card')
  // scroll to apps so hero + showcase are both in view if possible
  const appsTop = await page.evaluate(() => document.getElementById('apps').getBoundingClientRect().top + window.scrollY)
  const out = tag === 'local' ? '/workspace/source4supply-web-ref' : '/workspace'
  await page.evaluate((y) => window.scrollTo(0, y), 0);
  await page.screenshot({ path: out + '/source4supply-preview-' + name + (tag === 'local' ? '-local' : '') + '.png', clip: { x: 0, y: 0, width: vp.width, height: vp.height } })
  await page.screenshot({ path: out + '/source4supply-' + name + '-full' + (tag === 'local' ? '-local' : '') + '.png', fullPage: true })
  const info = await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.app-card')].map(c => ({
      id: c.id,
      text: c.innerText,
      links: [...c.querySelectorAll('a')].map(a => ({ text: a.innerText.trim(), href: a.href, target: a.target, rel: a.rel })),
      rect: c.getBoundingClientRect(),
    }))
    const allLinks = [...document.querySelectorAll('a[href^="http"]')].map(a => ({ text: a.innerText.trim(), href: a.getAttribute('href'), target: a.target, rel: a.rel }))
    const html = document.documentElement.outerHTML
    return {
      title: document.title,
      cards: cards.map(c => ({ id: c.id, links: c.links, x: Math.round(c.rect.x), y: Math.round(c.rect.y), w: Math.round(c.rect.width), hive: /hivemind/i.test(c.text) })),
      allLinks,
      worldData: /world\s*data/i.test(html),
      csn: /CSN\d+/.test(html),
      dialogs: document.querySelectorAll('[role=dialog], dialog, iframe').length,
      scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
      headerH: document.querySelector('.header-row').getBoundingClientRect().height,
      bodyText: document.body.innerText,
    }
  })
  // privacy
  const p2 = await ctx.newPage()
  const perr = [], pbad = []
  p2.on('console', m => { if (m.type() === 'error') perr.push(m.text()) })
  p2.on('response', r => { if (r.status() >= 400) pbad.push(r.status() + ' ' + r.url()) })
  const pres = await p2.goto(base + 'privacy/', { waitUntil: 'networkidle' })
  const ptext = await p2.evaluate(() => document.body.innerText)
  const pres2 = await p2.goto(base + 'privacy', { waitUntil: 'networkidle' })
  const ptext2 = await p2.evaluate(() => document.body.innerText)
  const pres3 = await p2.goto(base + 'does-not-exist/', { waitUntil: 'networkidle' })
  await p2.goto(base + 'privacy/', { waitUntil: 'networkidle' })
  await p2.screenshot({ path: out + '/source4supply-privacy-' + name + (tag === 'local' ? '-local' : '') + '.png', fullPage: true })
  results[name] = {
    errors, bad, appsTop: Math.round(appsTop), ...info, bodyText: undefined,
    privacy: { status: pres.status(), statusNoSlash: pres2.status(), unknownStatus: pres3.status(), ico: /ZC332445/.test(ptext), fraser: /Fraser McHenry/.test(ptext), email: /fraser@source4supply\.co\.uk/.test(ptext), csn: /CSN\d+/.test(ptext), privacyShownNoSlash: /Privacy Policy/.test(ptext2), perr, pbad, text: ptext },
    hasEmail: info.bodyText.includes('fraser@source4supply'),
  }
  await ctx.close()
}
await browser.close()
console.log(JSON.stringify(results, null, 1))
