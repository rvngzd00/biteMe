import {createElement} from 'react'
import {createRoot} from 'react-dom/client'
import {useBiteMotion} from '../src/experience/useBiteMotion.js'

// Loaded only by the Vite development QA page.
export async function checkCleanup() {
  const host = document.createElement('div')
  document.body.append(host)
  const set = window.setTimeout
  const clear = window.clearTimeout
  const pending = new Set()
  const frame = () => new Promise(resolve=>requestAnimationFrame(resolve))
  window.setTimeout = (fn, delay, ...args) => {
    const id = set(fn, delay, ...args)
    if (delay === 640) pending.add(id)
    return id
  }
  window.clearTimeout = id => { pending.delete(id); clear(id) }
  function Probe() {
    const {send} = useBiteMotion()
    return createElement('button', {onClick:()=>send({type:'toggle'})}, 'open')
  }
  const results = []
  try {
    for(let i=0;i<3;i++) {
      const root = createRoot(host)
      root.render(createElement(Probe))
      await frame()
      await frame()
      host.firstChild.click()
      await frame()
      const before = pending.size
      root.unmount()
      results.push([before,pending.size])
    }
    return results
  } finally {
    host.remove()
    window.setTimeout=set
    window.clearTimeout=clear
  }
}
