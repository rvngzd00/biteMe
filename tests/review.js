import {chromium} from 'playwright'
const browser = await chromium.launch()
const page=await browser.newPage({reducedMotion:'reduce'})
const capture=async (name,fullPage=false)=>page.screenshot({path:'reports/screenshots/'+name+'.jpg',quality:90,fullPage})
for(const [width,height,lang] of [[1440,900,'lv'],[1920,1080,'en'],[390,844,'ru'],[320,700,'lv'],[768,1024,'en'],[390,844,'lv'],[1024,768,'ru']]){
  const id=width+'-'+lang
  await page.setViewportSize({width,height})
  await page.goto('http://127.0.0.1:4197/?lang='+lang)
  await page.evaluate(async()=>{
    for(const img of document.images)img.loading='eager'
    await Promise.all([document.fonts.ready,...Array.from(document.images,img=>img.decode())])
  })
  await capture(id)
  await capture(id+'-page',true)
  await page.click('.reveal')
  await capture(id+'-detail')
  await page.click('.switcher button:last-child')
  await page.click('.reveal')
  await page.evaluate(async()=>Promise.all(Array.from(document.images,img=>img.decode())))
  await capture(id+'-beef')
  for(const section of ['menu','space','visit']){
    await page.locator('#'+section).evaluate(el=>el.scrollIntoView())
    await capture(id+'-'+section)
    if(section==='space'){
      for(const i of [1,2]){
        await page.locator('.angles button').nth(i).click()
        await page.locator('.view img').evaluate(img=>img.decode())
        await capture(id+'-view'+i)
      }
    }
  }
}
await browser.close()
