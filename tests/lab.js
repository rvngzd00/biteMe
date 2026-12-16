import {writeFileSync} from 'node:fs'
import {launch} from 'chrome-launcher'
import lighthouse from 'lighthouse'
import desktop from 'lighthouse/core/config/desktop-config.js'
import {chromium,webkit} from 'playwright'

const url = 'http://127.0.0.1:4197/'
const report = {}
const save = () => writeFileSync('reports/performance.json', JSON.stringify(report,null,2))
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch()
  report[engine.name()] = browser.version()
  if (engine === chromium) {
    const page = await browser.newPage({viewport:{width:390,height:844}})
    const session = await page.context().newCDPSession(page)
    await session.send('Performance.enable')
    await page.goto(url)
    await page.waitForSelector('.reveal')
    await page.evaluate(()=>document.fonts.ready)
    const metrics = async () => Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
    const sample = async (label,fn) => {
      const start = await metrics()
      await fn()
      const end = await metrics()
      report[label] = Object.fromEntries(['Timestamp','TaskDuration','ScriptDuration','LayoutDuration'].map(key=>[key+'Ms',Math.round((end[key]-start[key])*10000)/10]))
    }
    await sample('open',async()=>{
      await page.locator('.reveal').click()
      await page.waitForSelector('[data-phase=inside]')
    })
    await sample('switch',async()=>{
      await page.locator('.switcher button').last().click()
      await page.waitForSelector('[data-phase=whole]')
    })
    await sample('idle',async()=>page.waitForTimeout(1000))
    report.idleAnimations = await page.evaluate(()=>document.getAnimations().length)
  }
  await browser.close()
}
save()
const chrome = await launch({chromeFlags:['--headless','--disable-extensions','--no-first-run']})
try {
  for (const [mode,config] of [['mobile',undefined],['desktop',desktop]]) {
    const {lhr} = await lighthouse(url,{port:chrome.port,onlyCategories:['performance'],logLevel:'error',throttlingMethod:'simulate'},config)
    if (lhr.runtimeError) throw Error(lhr.runtimeError.message)
    const metrics = ['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','total-byte-weight','mainthread-work-breakdown']
    report[mode] = {
      lighthouse:lhr.lighthouseVersion, userAgent:lhr.environment.hostUserAgent,
      throttling:lhr.configSettings.throttling, score:lhr.categories.performance.score,
      ...Object.fromEntries(metrics.map(key=>[key,lhr.audits[key].numericValue])),
      warnings:lhr.runWarnings,
    }
    save()
    console.log(report[mode])
  }
} finally { await chrome.kill() }
