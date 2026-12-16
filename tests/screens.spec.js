import {test, expect, ready, fits} from './browser.js'
const matrix = [[320,700],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080],[2560,1080]]

for (const [width,height] of matrix) {
  test(width+'x'+height+' poster and page',async ({page,browserName})=>{
    const capture = (state,fullPage=false) => page.screenshot({
      path:`reports/screenshots/${browserName}/${width}x${height}-${state}.png`,fullPage,
    })
    await page.setViewportSize({width,height})
    await ready(page)
    await fits(page)
    for(const selector of ['.brand:first-child','.order','.explore','.reveal','.switcher']) {
      await expect(page.locator(selector).first()).toBeInViewport({ratio:.99})
    }
    await capture('hero')
    await page.evaluate(async () => {
      for (const img of document.images) img.loading='eager'
      await Promise.all([...document.images].map(img=>img.decode()))
    })
    await capture('full',true)
    if (![320,390,1440].includes(width)) return
    const stage = page.locator('.stage')
    const bounds = await stage.boundingBox()
    const reveal = page.locator('.reveal')
    await reveal.focus()
    await capture('focus')
    await page.keyboard.press('Enter')
    await page.locator('.ingredients').evaluate(el=>{
      const animation = el.getAnimations().find(a => a.transitionProperty === 'clip-path')
      if (!animation) throw new Error('Missing opening transition')
      document.getAnimations().forEach(a=>{
        a.pause()
        a.currentTime=340
      })
    })
    await capture('opening')
    await page.evaluate(()=>document.getAnimations().forEach(animation=>animation.play()))
    await expect(stage).toHaveAttribute('data-phase','inside')
    await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished)))
    await capture('inside')
    expect(await stage.boundingBox()).toEqual(bounds)
    await reveal.click()
    await expect(stage).toHaveAttribute('data-phase','closing')
    await capture('closing')
    const next = page.locator('.switcher button').last()
    await next.click()
    await next.click()
    await expect(stage).toHaveAttribute('data-phase','switching')
    await capture('interrupted')
    await expect(stage).toHaveAttribute('data-phase','whole')
    await expect(stage).toHaveAttribute('data-product','egg-ham')
    await page.locator('.toast img').first().evaluate(img=>img.decode())
    await capture('new-whole')
    await page.emulateMedia({reducedMotion:'reduce'})
    await next.click()
    await capture('middle')
    for(let i=0;i<3;i++) await next.click()
    await capture('last')
    await page.locator('.switcher button').first().click()
    await next.click()
    await next.click()
    await next.click()
    await reveal.click()
    await capture('reduced-beef')
    if(width<960) {
      await page.locator('.toggle').click()
      await capture('drawer')
      await page.keyboard.press('Escape')
    }
    await page.locator('.explore').click()
    for(const [i,group] of ['all','sandwiches','meals','sides','drinks'].entries()) {
      await page.locator('.filters button').nth(i).click()
      await capture('menu-'+group)
    }
    await page.locator('#space').evaluate(el=>el.scrollIntoView())
    await page.locator('.view img').evaluate(img=>img.decode())
    await capture('space')
    await page.locator('footer').evaluate(el=>el.scrollIntoView())
    await capture('visit')
    await ready(page,'/?lang=en')
    await fits(page)
    await capture('en')
    await ready(page,'/?lang=ru')
    await fits(page)
    await capture('ru')
    await page.locator('.reveal').click()
    await capture('ru-open')
    await ready(page,'/prototype?asset=error')
    await capture('missing')
  })
}
test('200 percent effective layout and landscape',async ({page,browserName})=>{
  for (const [name,width,height,scale] of [['zoom-200',720,450,2],['landscape',844,390,1]]) {
    const context = await page.context().browser().newContext({viewport:{width,height},deviceScaleFactor:scale})
    const tab = await context.newPage()
    await ready(tab,'http://127.0.0.1:4197/')
    await fits(tab)
    await tab.screenshot({fullPage:true,path:`reports/screenshots/${browserName}/${width}x${height}-${name}.png`})
    await context.close()
  }
})
