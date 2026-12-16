import {test as base, expect} from '@playwright/test'
export const test = base.extend({
  page:async ({page}, provide) => {
    const problems = []
    page.on('pageerror',error => problems.push(error.message))
    page.on('console',message => {if (message.type()==='error') problems.push(message.text())})
    page.on('response',resp => {if (resp.status() >= 400) problems.push(resp.url())})
    page.on('requestfailed',req => problems.push(req.url()+' '+req.failure()?.errorText))
    page.on('request',req => {if (/^https?:/.test(req.url()) && !req.url().startsWith('http://127.0.0.1:4197/')) problems.push(req.url())})
    await provide(page)
    expect(problems).toEqual([])
  },
})
export {expect}
export async function ready(page,path='/') {
  await page.goto(path)
  await expect(page.locator('.stage')).toBeVisible()
  await page.evaluate(()=>document.fonts.ready)
  if (!path.includes('asset=error')) await page.locator('.toast img').first().evaluate(img=>img.decode())
}
export async function fits(page) {
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(await page.locator('a,button').evaluateAll(elements => elements.filter(el => {
    const r = el.getBoundingClientRect()
    return !el.matches('.skip') && r.width && (r.height<43.9 || r.width<43.9 || r.x<-.5 || r.right>innerWidth+.5)
  }).map(e=>e.outerHTML.slice(0,100)))).toEqual([])
}
