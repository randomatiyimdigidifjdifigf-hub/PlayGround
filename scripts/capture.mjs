import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Captures desktop + mobile screenshots of an already-running deployment.
// Exit 75 => temporary navigation/browser infrastructure failure (safe to retry).
// Exit  1 => script or rendering defect.

const startedAt = performance.now()
let previousAt = startedAt
function mark(step, detail = '') {
  const now = performance.now()
  const total = ((now - startedAt) / 1000).toFixed(2)
  const delta = ((now - previousAt) / 1000).toFixed(2)
  previousAt = now
  console.log(`[capture +${total}s (${delta}s)] ${step}${detail ? ': ' + detail : ''}`)
}

const url = process.env.CAPTURE_URL
const captureDir = process.env.CAPTURE_DIR
if (!url || !captureDir) {
  console.error('capture: CAPTURE_URL and CAPTURE_DIR must both be set')
  process.exit(1)
}
const outputDir = resolve(captureDir)
mkdirSync(outputDir, { recursive: true })

const transient = (error, label) => {
  const wrapped = new Error(`${label}: ${error?.message || error}`)
  wrapped.exitCode = 75
  return wrapped
}

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

const targets = [
  { name: 'desktop', width: 1440, height: 900, isMobile: false, hasTouch: false, deviceScaleFactor: 1 },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
]

const origin = new URL(url).origin
let browser
let exitCode = 0

try {
  mark('launching browser')
  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 })
    .catch(error => { throw transient(error, 'browser launch failed') })
  mark('browser launched')

  for (const target of targets) {
    const page = await browser.newPage({
      viewport: { width: target.width, height: target.height },
      isMobile: target.isMobile,
      hasTouch: target.hasTouch,
      deviceScaleFactor: target.deviceScaleFactor,
    }).catch(error => { throw transient(error, `could not open ${target.name} page`) })
    page.setDefaultTimeout(45000)

    const renderErrors = []
    page.on('pageerror', error => {
      renderErrors.push(error.message)
      console.error(`[${target.name}] pageerror: ${error.message}`)
    })
    page.on('response', response => {
      try {
        if (new URL(response.url()).origin === origin && response.status() >= 500) renderErrors.push(`HTTP ${response.status()} ${response.url()}`)
      } catch { /* ignore malformed URLs */ }
    })

    mark(`[${target.name}] navigating`, url)
    const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 })
      .catch(error => { throw transient(error, `[${target.name}] navigation failed`) })
    if (!response) throw transient(new Error('no response object'), `[${target.name}] navigation failed`)
    if (!response.ok()) {
      const status = response.status()
      if ([408, 425, 429, 500, 502, 503, 504].includes(status)) throw transient(new Error(`HTTP ${status}`), `[${target.name}] preview not ready`)
      throw Object.assign(new Error(`[${target.name}] HTTP ${status} loading ${url}`), { exitCode: 1 })
    }
    mark(`[${target.name}] loaded`, `HTTP ${response.status()}`)

    await page.locator('body').waitFor({ state: 'visible', timeout: 20000 })
      .catch(error => { throw transient(error, `[${target.name}] body did not render`) })
    await page.waitForFunction(() => (document.fonts ? document.fonts.status === 'loaded' : true), null, { timeout: 20000 })
      .catch(() => { /* fonts are cosmetic */ })

    const shell = await page.waitForFunction(
      () => !!document.querySelector('canvas, #startScreen, .screen'),
      null,
      { timeout: 20000 },
    ).then(() => true).catch(() => false)
    if (!shell) throw Object.assign(new Error(`[${target.name}] app shell did not render`), { exitCode: 1 })
    mark(`[${target.name}] app shell ready`)

    // Start gameplay. Playwright's actionability checks do not settle on this
    // software-rendered WebGL scene, so invoke the app API or dispatch a DOM click.
    mark(`[${target.name}] starting gameplay`)
    const startMode = await page.evaluate(() => {
      try {
        if (window.game && typeof window.game.startNewGame === 'function') {
          window.game.startNewGame()
          return 'api'
        }
      } catch (error) {
        return 'api-error: ' + error.message
      }
      const button = document.querySelector('#btnNewGame, button[aria-label="Start"]')
      if (button) { button.click(); return 'click' }
      return 'none'
    }).catch(error => { throw transient(error, `[${target.name}] could not start gameplay`) })
    mark(`[${target.name}] start request`, startMode)

    const playing = await page.waitForFunction(() => {
      const state = window.game && window.game.state
      return state === 'playing' || state === 'paused' || state === 'dialogue'
    }, null, { timeout: 30000 }).then(() => true).catch(() => false)
    mark(`[${target.name}] gameplay`, playing ? 'ready' : 'slow, capturing current frame')

    // Present a couple of frames so the WebGL canvas is not blank.
    await page.evaluate(() => new Promise(resolve => {
      let frames = 0
      const timer = setTimeout(resolve, 4000)
      const step = () => {
        frames += 1
        if (frames >= 2) { clearTimeout(timer); resolve() }
        else requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })).catch(() => {})

    const file = join(outputDir, `final-${target.name}.png`)
    mark(`[${target.name}] screenshot`, file)
    await page.screenshot({ path: file, timeout: 30000 })
      .catch(error => { throw transient(error, `[${target.name}] screenshot failed`) })
    let size = 0
    try { size = statSync(file).size } catch { size = 0 }
    if (size < 24) throw Object.assign(new Error(`[${target.name}] screenshot is empty`), { exitCode: 1 })
    mark(`[${target.name}] saved`, `${size} bytes`)

    if (renderErrors.length) {
      console.error(`[${target.name}] page reported ${renderErrors.length} error(s): ${renderErrors.slice(0, 5).join('; ')}`)
    }
    await page.close().catch(() => {})
  }
} catch (error) {
  console.error(`capture: ${error.message}`)
  exitCode = error.exitCode === 75 ? 75 : 1
} finally {
  mark('closing browser')
  await browser?.close().catch(() => {})
}

mark('done', `exit ${exitCode}`)
process.exit(exitCode)
