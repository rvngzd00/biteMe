import {chromium,webkit} from 'playwright'
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {createServer} from 'vite'

const details = {}
const dev = await createServer({server:{port:5198,open:false}})
await dev.listen()
try {
  for (const engine of [chromium,webkit]) {
    const browser = await engine.launch()
    try {
      const page = await browser.newPage()
      await page.goto('http://127.0.0.1:5198/prototype')
      await page.waitForSelector('.reveal')
      const result = await page.evaluate(async ()=>(await import('/tests/mount.js')).checkCleanup())
      details[engine.name()] = result
      assert.deepEqual(result,[[1,0],[1,0],[1,0]])
    } finally { await browser.close() }
  }
} finally { await dev.close() }

const profile = mkdtempSync(tmpdir()+'/bite-zoom-')
mkdirSync(profile+'/Default')
const zoom=Math.log(2)/Math.log(1.2)
writeFileSync(profile+'/Default/Preferences',JSON.stringify({partition:{default_zoom_level:{x:zoom}},browser:{default_zoom_level:zoom}}))
const ctx = await chromium.launchPersistentContext(profile,{channel:'chromium',headless:true,viewport:null,args:['--window-size=1440,900']})
try {
  const page=await ctx.newPage()
  await page.goto('http://127.0.0.1:4197/')
  await page.waitForSelector('.reveal')
  await page.evaluate(()=>document.fonts.ready)
  details.zoom = await page.evaluate(()=>({width:innerWidth,height:innerHeight,dpr:devicePixelRatio,scrollWidth:document.documentElement.scrollWidth}))
  assert.equal(details.zoom.dpr,2)
  assert.equal(details.zoom.width,details.zoom.scrollWidth)
  const client=await ctx.newCDPSession(page)
  // Chrome's capture clip uses device-independent pixels at browser zoom.
  async function capture(selector,file) {
    const clip = await page.locator(selector).evaluate(el=>{
      const r=el.getBoundingClientRect()
      const unit=devicePixelRatio
      return {x:r.x*unit,y:r.y*unit,width:r.width*unit,height:r.height*unit,scale:1}
    })
    const {data}=await client.send('Page.captureScreenshot',{clip,captureBeyondViewport:true,format:'png'})
    writeFileSync('reports/screenshots/chromium/'+file+'.png',Buffer.from(data,'base64'))
  }
  await capture('body','browser-zoom-200')
  const palette = await page.evaluate(()=>{
    const styles = getComputedStyle(document.documentElement)
    return Object.fromEntries(['ink','purple','paper','yellow'].map(k=>[k,styles.getPropertyValue('--'+k).trim()]))
  })
  const luminance = color => color.slice(1).match(/../g).reduce((sum,byte,i)=>{
    const x = parseInt(byte,16)/255
    return sum + [0.2126,0.7152,0.0722][i]*(x<=0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4)
  },0)
  details.contrast = {}
  for (const [dark,color] of Object.entries({ink:palette.ink,purple:palette.purple})) {
    for (const [light,bg] of Object.entries({paper:palette.paper,yellow:palette.yellow,white:'#ffffff'})) {
      const ratio=(luminance(bg)+.05)/(luminance(color)+.05)
      assert.ok(ratio>=4.5)
      details.contrast[dark+' / '+light] = Number(ratio.toFixed(2))
    }
  }
  await page.evaluate(async()=>{
    const div=document.createElement('div')
    div.id='specimen'
    div.style='font:50px/1.5 Anton'
    div.textContent='ĀČĒĢĪĶĻŅŠŪŽ āčēģīķļņšūž'
    document.body.appendChild(div)
    await document.fonts.ready
  })
  await client.send('DOM.enable')
  await client.send('CSS.enable')
  const {root}=await client.send('DOM.getDocument')
  const {nodeId}=await client.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#specimen'})
  details.glyphs = (await client.send('CSS.getPlatformFontsForNode',{nodeId})).fonts
  assert.deepEqual(details.glyphs.map(f=>f.familyName),['Anton'])
  await capture('#specimen','lv-glyphs')
  await page.evaluate(async()=>{
    const div=document.querySelector('#specimen')
    div.style.font='700 36px/1.5 Oswald'
    div.textContent='СЭНДВИЧ С СЫРОМ Ёё Щщ Ыы Жж'
    await document.fonts.load('700 36px Oswald',div.textContent)
  })
  details.cyrillic = (await client.send('CSS.getPlatformFontsForNode',{nodeId})).fonts
  assert.deepEqual(details.cyrillic.map(f=>f.familyName),['Oswald'])
  await capture('#specimen','ru-glyphs')
} finally {
  await ctx.close()
  rmSync(profile,{recursive:true})
}
writeFileSync('reports/detail-checks.json',JSON.stringify(details,null,2))
console.log(details)
