import { chromium } from '/workspace/bbk-preview/src-repo/node_modules/playwright/index.mjs'
const base = process.argv[2] || 'http://localhost:4877/source4supply-web/'
const out = process.argv[3] || '/workspace'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
async function shot(name, vp, mobile, file, scrollToApps) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile })
  const page = await ctx.newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.waitForSelector('.app-card')
  if (scrollToApps) {
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; const t = document.getElementById('apps').getBoundingClientRect().top + window.scrollY; window.scrollTo(0, t - 8) })
    await page.waitForTimeout(300)
  }
  await page.screenshot({ path: out + '/' + file })
  await ctx.close()
}
await shot('d', { width: 1280, height: 800 }, false, 'source4supply-preview-desktop.png', false)
await shot('d2', { width: 1280, height: 800 }, false, 'source4supply-preview-desktop-apps.png', true)
await shot('m', { width: 390, height: 844 }, true, 'source4supply-preview-mobile.png', false)
await shot('m2', { width: 390, height: 844 }, true, 'source4supply-preview-mobile-apps.png', true)
await browser.close()
console.log('shots saved to ' + out)
