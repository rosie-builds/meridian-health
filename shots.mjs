import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const BASE = process.env.BASE || 'https://meridian-health-delta.vercel.app'
const OUT = '/workspace/meridian/shots'
fs.mkdirSync(OUT, { recursive: true })

const targets = JSON.parse(process.argv[2] || '[]')

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
  headless: 'new',
})

for (const t of targets) {
  const page = await browser.newPage()
  await page.setViewport({ width: t.w, height: t.h || 900, deviceScaleFactor: t.dpr || 1 })
  const qs = []
  if (t.theme) qs.push('theme=' + t.theme)
  if (t.lang) qs.push('lang=' + t.lang)
  const url = BASE + '/' + (qs.length ? '?' + qs.join('&') : '') + '#/' + (t.path || '')
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise((r) => setTimeout(r, 800))
  if (t.full) {
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.7)
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 90))
      }
      window.scrollTo(0, 0)
      await new Promise((r) => setTimeout(r, 300))
    })
  }
  if (t.click) {
    for (const sel of t.click) {
      try { await page.click(sel) } catch (e) { console.log('click failed', sel) }
      await new Promise((r) => setTimeout(r, 500))
    }
  }
  if (t.scrollY) {
    await page.evaluate((y) => window.scrollTo(0, y), t.scrollY)
    await new Promise((r) => setTimeout(r, 700))
  }
  await new Promise((r) => setTimeout(r, 500))
  await page.screenshot({ path: OUT + '/' + t.name + '.png', fullPage: !!t.full })
  const h = await page.evaluate(() => document.body.scrollHeight)
  console.log(t.name, 'height', h)
  await page.close()
}

await browser.close()
