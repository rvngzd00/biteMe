import {chromium} from 'playwright'
const browser=await chromium.launch()
const page=await browser.newPage({viewport:{width:1200,height:710},reducedMotion:'reduce'})
await page.goto('http://127.0.0.1:4197/')
await page.addStyleTag({content:'.panel{display:none}.reveal{display:none}.stamp{top:73%;left:85%}.scene{bottom:1%}.credit{margin:12px auto;font-size:16px}'})
await page.evaluate(()=>{
  document.querySelector('.credit').textContent='Privāts koncepts · MI ilustrācija'
  return document.fonts.ready
})
await page.locator('.toast img').first().evaluate(img=>img.decode())
await page.screenshot({path:'public/images/preview.jpg',quality:90,clip:{x:0,y:80,width:1200,height:630}})
await browser.close()
