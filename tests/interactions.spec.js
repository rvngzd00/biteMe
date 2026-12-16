import {test,expect,ready,fits} from './browser.js'
import AxeBuilder from '@axe-core/playwright'
import {sandwiches,price} from '../src/data/index.js'
import {writeFileSync} from 'node:fs'

test('private metadata, delivery snapshot and link destinations', async ({page}) => {
  const response = await page.goto('/')
  expect(response.headers()['x-robots-tag']).toContain('noindex')
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/)
  await expect(page.locator('footer')).toContainText('Ravan Aghazada')
  await expect(page.locator('.source')).toContainText('15.12.2026')
  await expect(page.locator('.hours')).toContainText('Wolt piegādes laiki')
  await expect(page.locator('.hours dd')).toHaveText(['Slēgts','11:00–19:00','11:00–22:00','11:00–19:00'])
  await expect(page.locator('address a')).toHaveAttribute('href','tel:+37161112100')
  await expect(page.locator('.visit>div:first-child .button')).toHaveAttribute('href','https://www.google.com/maps/search/?api=1&query=11.%20novembra%20krastmala%209%2C%20Riga')
  await expect(page.locator('.order')).toHaveAttribute('href','https://wolt.com/lv/lva/riga/restaurant/bite-me-artilerijas')
  await page.locator('[lang=en]').last().click()
  await expect(page.locator('.order')).toHaveAttribute('href','https://wolt.com/en/lva/riga/restaurant/bite-me-artilerijas')
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang','en')
})

test('filters reset, product jump, section links and active location',async ({page}) => {
  await ready(page)
  for(const id of ['menu','space','visit','menu']) {
    await page.locator('nav [href="#'+id+'"]').click()
    await expect(page.locator('nav [aria-current]')).toHaveAttribute('href','#'+id)
    const top = await page.locator('#'+id).evaluate(el=>el.getBoundingClientRect().top)
    expect(top).toBeGreaterThanOrEqual(79)
  }
  for(const [index,count] of [[1,7],[2,2],[3,3],[4,4],[0,16]]) {
    await page.locator('.filters button').nth(index).click()
    await expect(page.locator('.row')).toHaveCount(count)
    await expect(page.locator('.filters button').nth(index)).toHaveAttribute('aria-pressed','true')
  }
  await page.locator('.row a').nth(3).click()
  await expect(page.locator('.stage')).toHaveAttribute('data-product','onion-marmalade')
  await expect(page.locator('.reveal')).toBeInViewport()
  await expect(page.locator('#selection')).toBeFocused()
  await expect(page.locator('nav [aria-current]')).toHaveAttribute('href','#home')
  await page.evaluate(()=>document.querySelector('#menu').scrollIntoView())
  await expect(page.locator('nav [aria-current]')).toHaveAttribute('href','#menu')
})

test('keyboard, Escape, locale, orientation and swipe', async ({page,browserName}) => {
  await page.setViewportSize({width:390,height:844})
  await ready(page)
  const key = k => page.keyboard.press(browserName === 'webkit' && k === 'Tab' ? 'Alt+Tab' : k)
  await key('Tab')
  await expect(page.locator('.skip')).toBeFocused()
  await page.locator('.toggle').focus()
  await key('Enter')
  await key('Tab')
  await expect(page.locator('nav a').first()).toBeFocused()
  await key('Escape')
  await expect(page.locator('.toggle')).toBeFocused()
  await key('Space')
  await page.locator('header').getByRole('button',{name:'English'}).click()
  await expect(page.locator('html')).toHaveAttribute('lang','en')
  await page.locator('.reveal').focus()
  await key('Space')
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','inside')
  await key('Enter')
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','whole')
  await key('ArrowLeft')
  await expect(page.locator('.stage')).toHaveAttribute('data-product','slow-chicken')
  await page.mouse.move(280,400)
  await page.mouse.down()
  await page.mouse.move(90,400)
  await page.mouse.up()
  await expect(page.locator('.stage')).toHaveAttribute('data-product','cheese')
  await page.setViewportSize({width:844,height:390})
  await fits(page)
  await page.locator('.toggle').click()
  await page.locator('nav a').first().click()
  await expect(page.locator('.toggle')).toHaveAttribute('aria-expanded','false')
  await expect(page.locator('#menu-title')).toBeInViewport()
})

test('rapid taps, interrupted reveal, midpoint and cleanup', async ({page}) => {
  await ready(page)
  const stage = page.locator('.stage')
  const burst = async alternate => page.evaluate(async alternate=>{
    const buttons = document.querySelectorAll('.switcher button')
    for(let i=0;i<20;i++) {
      buttons[alternate ? i%2 : 1].click()
      await new Promise(resolve=>setTimeout(resolve,12))
    }
  },alternate)
  await page.locator('.reveal').click()
  await burst(true)
  await expect(stage).toHaveAttribute('data-product','cheese')
  await burst(false)
  await expect(stage).toHaveAttribute('data-phase','switching')
  await expect(stage).toHaveAttribute('data-product','cheese')
  await expect(stage).toHaveAttribute('data-phase','whole')
  await expect(stage).toHaveAttribute('data-product','slow-chicken')
  await expect(page.locator('.switcher span')).toHaveText('07 / 07')
  await page.locator('.reveal').click()
  await page.locator('.reveal').click()
  await expect(stage).toHaveAttribute('data-phase','whole')
  expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0)
  await page.locator('.reveal').click()
  await page.reload()
  await expect(stage).toHaveAttribute('data-product','cheese')
})

test('reduced motion, all titles, price links and ingredient bounds',async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.setViewportSize({width:320,height:700})
  for(const lang of ['lv','en','ru']) {
    await ready(page,'/?lang='+lang)
    const stage = page.locator('.stage')
    const bounds = await stage.boundingBox()
    for(const [index,item] of sandwiches.entries()) {
      await expect(stage).toHaveAttribute('data-product',item.id)
      await expect(stage.locator('h2')).toHaveText(item.name[lang])
      await expect(stage.locator('.price')).toContainText(price(item,lang))
      await expect(stage.locator('.price')).toHaveAccessibleName(new RegExp(item.name[lang]))
      await expect(stage.locator('.switcher span')).toContainText('0'+(index+1))
      await stage.locator('.reveal').click()
      expect(await stage.getAttribute('data-phase')).toBe('inside')
      expect(await stage.boundingBox()).toEqual(bounds)
      await expect(stage.locator('li')).toHaveText(item.ingredients.map(i=>i[lang]))
      expect(await page.evaluate(()=>{
        const rect = s=>document.querySelector(s).getBoundingClientRect()
        return rect('.selection h2').right < rect('.price').left && rect('.ingredients ul').bottom < rect('.panel').top &&
          rect('.ingredients h3').top > rect('.aperture').top && !document.getAnimations().length
      })).toBe(true)
      await fits(page)
      await stage.locator('.switcher button').last().click()
      expect(await stage.getAttribute('data-phase')).toBe('whole')
    }
  }
})

test('decode failure still offers ingredients', async ({page}) => {
  await ready(page,'/prototype?asset=error')
  await expect(page.locator('.error')).toHaveText('Foto nav pieejams')
  await page.locator('.reveal').click()
  await expect(page.locator('.ingredients')).toHaveAttribute('aria-hidden','false')
})

test('accessibility and local request ledger', async ({page,browserName})=>{
  await ready(page)
  const resources = await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>[e.name.split('/').pop(),e.encodedBodySize]))
  const scans = {}
  for(const state of ['default','inside','drawer']) {
    if(state==='inside') await page.locator('.reveal').click()
    if(state==='drawer') {
      await page.setViewportSize({width:390,height:844})
      await page.locator('.toggle').click()
    }
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    scans[state] = {passed:result.passes.length, incomplete:result.incomplete.map(i=>i.id), violations:result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])}
  }
  writeFileSync('reports/'+browserName+'-audit.json',JSON.stringify({resources,scans},null,2))
  for (const scan of Object.values(scans)) expect(scan.violations).toEqual([])
})

test('drawer release and reduced-motion change during reveal', async ({page})=>{
  await page.setViewportSize({width:390,height:844})
  await ready(page)
  await page.locator('.toggle').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('.toggle')).toHaveAttribute('aria-expanded','false')
  await page.locator('.reveal').click()
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','opening')
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','inside')
  await page.locator('.switcher button').first().click()
  await expect(page.locator('.stage')).toHaveAttribute('data-product','slow-chicken')
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','whole')
})

test.describe('touch device',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:844}})
  test('tap controls and language',async ({page})=>{
    await ready(page)
    await page.locator('.toggle').tap()
    await page.locator('header').getByRole('button',{name:/English/}).tap()
    await page.locator('.reveal').tap()
    await expect(page.locator('.reveal')).toHaveAttribute('aria-pressed','true')
    await page.locator('.switcher button').last().tap()
    await expect(page.locator('#selection')).toHaveText('Beef smash')
    await expect(page.locator('.reveal')).toHaveAttribute('aria-pressed','false')
  })
})

test('drag and keyboard move the magnifier without changing products', async ({page})=>{
  await ready(page)
  await page.locator('.reveal').click()
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','inside')
  const lens=page.getByRole('slider')
  const box=await page.locator('.product').boundingBox()
  await page.mouse.move(box.x+box.width*.3,box.y+box.height*.45)
  await expect(lens).toHaveAttribute('aria-valuenow','30')
  await page.mouse.down()
  await page.mouse.move(box.x+box.width*.7,box.y+box.height*.63)
  await page.mouse.up()
  await expect(lens).toHaveAttribute('aria-valuenow','70')
  await lens.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(lens).toHaveAttribute('aria-valuenow','65')
  await expect(page.locator('.stage')).toHaveAttribute('data-product','cheese')
  await page.locator('.glass img').evaluate(img=>img.decode())
  await page.locator('.reveal').click()
  await expect(page.locator('.stage')).toHaveAttribute('data-phase','whole')
})

test('RU persists, Wolt destination and venue selection, image zoom, footer links',async ({page})=>{
  await ready(page)
  await page.locator('header [lang=ru]').click()
  await expect(page.locator('#selection')).toHaveText('Сэндвич с сыром')
  await page.evaluate(()=>document.fonts.ready)
  await ready(page)
  await expect(page.locator('html')).toHaveAttribute('lang','ru')
  await expect(page.locator('.order')).toHaveAttribute('href','https://wolt.com/en/lva/riga/restaurant/bite-me-artilerijas')
  await expect(page.locator('footer a[href*=instagram]')).toHaveAttribute('href','https://www.instagram.com/biteme.riga/')
  await page.locator('nav [href="#space"]').click()
  for (const [i,id] of ['bar','bench','light'].entries()){
    const btn=page.locator('.angles button').nth(i)
    await btn.click()
    await expect(btn).toHaveAttribute('aria-pressed','true')
    await expect(page.locator('.angles p')).toContainText(/[а-я]/)
    await expect(page.locator('.view img')).toHaveAttribute('src',new RegExp(id+'-'))
    await page.locator('.view img').evaluate(img=>img.decode())
    await page.locator('.view').click()
    await expect(page.locator('.view')).toHaveAttribute('aria-pressed','true')
    await expect.poll(()=>page.locator('.view img').evaluate(img=>img.getBoundingClientRect().width/img.clientWidth)).toBeGreaterThan(1.6)
    await page.locator('.view').click()
    await expect(page.locator('.view')).toHaveAttribute('aria-pressed','false')
  }
  await page.locator('footer [lang=lv]').click()
  await expect(page.locator('html')).toHaveAttribute('lang','lv')
})
