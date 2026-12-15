// Draws the Android icon, the splash screen and the Google Play images from the logo (apps/web/public/favicon.svg)
// and takes the store screenshots from the app. Run from the repository root:
//   node docs/play-store/make-images.mjs            icons, splash and feature graphic
//   node docs/play-store/make-images.mjs screens    screenshots; first start `npx vite --mode native --port 5174`
//                                                   in apps/web (the content comes from the production API)
import { mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(fileURLToPath(import.meta.url), '../../..')
const out = path.join(root, 'docs/play-store')
const res = path.join(root, 'apps/web/android/app/src/main/res')
const require = createRequire(path.join(root, 'apps/web/package.json'))
const { chromium } = require('playwright')

const NAVY = '#1B2A43'
const logo = readFileSync(path.join(root, 'apps/web/public/favicon.svg'), 'utf8')
const mark = logo.match(/<path [^>]*\/>/g).join('')

const browser = await chromium.launch()

async function draw(html, width, height, file, transparent = false) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(`<style>html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}</style>${html}`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: file, omitBackground: transparent })
  await page.close()
}

/** The box around the white mark, in the logo's own units. */
async function markBox() {
  const page = await browser.newPage()
  await page.setContent(`<svg xmlns="http://www.w3.org/2000/svg">${mark}</svg>`)
  const box = await page.evaluate(() => {
    const { x, y, width, height } = document.querySelector('svg').getBBox()
    return { x, y, width, height }
  })
  await page.close()
  return box
}

const box = await markBox()

/** The mark alone, centred, `share` of the shorter side wide, over an optional shape. */
function icon(width, height, share, shape = '') {
  const size = Math.min(width, height) * share
  const scale = size / Math.max(box.width, box.height)
  const x = width / 2 - (box.x + box.width / 2) * scale
  const y = height / 2 - (box.y + box.height / 2) * scale
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${shape}<g transform="translate(${x} ${y}) scale(${scale})">${mark}</g></svg>`
}

async function icons() {
  for (const [density, unit] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    const dir = path.join(res, `mipmap-${density}`)
    const full = 48 * unit
    const pad = full / 16
    const side = full - 2 * pad
    const square = `<rect x="${pad}" y="${pad}" width="${side}" height="${side}" rx="${side * 0.2}" fill="${NAVY}"/>`
    const round = `<circle cx="${full / 2}" cy="${full / 2}" r="${side / 2}" fill="${NAVY}"/>`
    await draw(icon(full, full, 0.62, square), full, full, path.join(dir, 'ic_launcher.png'), true)
    await draw(icon(full, full, 0.55, round), full, full, path.join(dir, 'ic_launcher_round.png'), true)
    // Adaptive icon: 108 units, of which only the middle 66 are sure to show under any mask.
    const layer = 108 * unit
    await draw(icon(layer, layer, 0.5), layer, layer, path.join(dir, 'ic_launcher_foreground.png'), true)
  }

  for (const dir of readdirSync(res).filter((name) => name.startsWith('drawable'))) {
    const file = path.join(res, dir, 'splash.png')
    let png
    try {
      png = readFileSync(file)
    } catch {
      continue
    }
    const [width, height] = [png.readUInt32BE(16), png.readUInt32BE(20)]
    const background = `<rect width="${width}" height="${height}" fill="${NAVY}"/>`
    await draw(icon(width, height, 0.36, background), width, height, file)
  }

  mkdirSync(out, { recursive: true })
  const background = `<rect width="512" height="512" fill="${NAVY}"/>`
  await draw(icon(512, 512, 0.66, background), 512, 512, path.join(out, 'icon-512.png'))

  const font = (family, name) => {
    const data = readFileSync(
      path.join(root, `apps/web/node_modules/@fontsource-variable/${family}/files/${family}-latin-wght-normal.woff2`),
    ).toString('base64')
    return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${data}) format('woff2');font-weight:200 800}`
  }
  await draw(
    `<style>${font('bricolage-grotesque', 'Display')}${font('inter', 'Text')}
      body{background:${NAVY};color:#fff;display:flex;align-items:center;gap:52px;padding:0 90px;box-sizing:border-box}
      h1{font:800 120px/1 Display;margin:0}p{font:300 36px/1.35 Text;margin:18px 0 0;opacity:.92}</style>
     ${icon(230, 230, 1)}<div><h1>Kayé</h1><p>Descobre o teu<br>caminho profissional</p></div>`,
    1024,
    500,
    path.join(out, 'feature-1024x500.png'),
  )
}

// A made-up person: no real data ever goes to the store.
const PERSON = {
  version: 1,
  interestAreas: [],
  // A Kurso half-way, so that Hoje shows what comes next.
  kursos: { 'ingles-a1': { done: ['u1/l1'], scores: {}, position: 'u1/l2', seconds: 900, exam: [] } },
  profile: { name: 'Joana', birthYear: 2003, province: 'Luanda', education: 'medio_tecnico', guardianInformed: false },
}

const SCREENS = [
  ['1-hoje', '/'],
  ['2-praticar', '/praticar'],
  ['3-explorar', '/explorar'],
  ['4-carreira', '/carreiras/engenheiro-civil'],
  ['5-licao', '/kursos/ingles-a1/u1/l1'],
  ['6-cv', '/cv'],
]

async function screens(base) {
  const context = await browser.newContext({
    viewport: { width: 360, height: 640 },
    deviceScaleFactor: 3,
    locale: 'pt-PT',
    isMobile: true,
    hasTouch: true,
  })
  // The production API answers only to the app's own origin: read it from here and let the dev server use it.
  await context.route('https://kayeangola.com/**', async (route) => {
    // A network blip must not end the whole run.
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await route.fetch()
        await route.fulfill({ response, headers: { ...response.headers(), 'access-control-allow-origin': '*' } })
        return
      } catch (error) {
        if (attempt === 6) throw error
        await new Promise((done) => setTimeout(done, 3000))
      }
    }
  })
  await context.addInitScript((person) => {
    localStorage.setItem('kaye.user.v1', person)
    localStorage.setItem('kaye.tour.done', '1')
    localStorage.setItem('kaye.whatsNew.seen', '9999-12-31')
  }, JSON.stringify(PERSON))
  const page = await context.newPage()
  mkdirSync(path.join(out, 'screens'), { recursive: true })
  for (const [name, route] of SCREENS) {
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle', timeout: 120_000 })
    await page.waitForTimeout(2500)
    await page.screenshot({ path: path.join(out, 'screens', `${name}.png`) })
    console.log('saved', name)
  }
}

await (process.argv[2] === 'screens' ? screens(process.argv[3] ?? 'http://localhost:5174') : icons())
await browser.close()
