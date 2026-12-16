import {useEffect, useRef, useState} from 'react'
import {orderUrl} from '../data/index.js'
import {Arrow} from './Icons.jsx'

function useCurrentSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')]
    const header = document.querySelector('header')
    let observer
    function update() {
      const threshold = header.offsetHeight + 4
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const space = document.getElementById('space')
      const atSpace = location.hash === '#space' && space && space.getBoundingClientRect().top >= threshold - 8
      const current = sections.findLast(section => section.getBoundingClientRect().top <= threshold)
      setActive(!space ? 'home' : end ? (atSpace ? 'space' : 'visit') : current?.id)
    }
    function observe() {
      observer?.disconnect()
      observer = new IntersectionObserver(update, {rootMargin: '-' + (header.offsetHeight + 3) + 'px 0px 0px'})
      sections.forEach(section => observer.observe(section))
      update()
    }
    observe()
    window.addEventListener('resize', observe)
    window.addEventListener('hashchange', update)
    window.addEventListener('scroll', update, {passive:true})
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', observe)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('scroll', update)
    }
  }, [])
  return active
}

export function LanguageSwitch({t, change}) {
  return <div className="languages" role="group" aria-label={t.language}>
    {['lv','en','ru'].map(code => <button key={code} aria-pressed={t.lang === code} lang={code}
      aria-label={code === 'lv' ? 'LV · Latviski' : code === 'en' ? 'EN · English' : 'RU · Русский'} onClick={() => change(code)}>{code.toUpperCase()}</button>)}
  </div>
}

export function Header({t, change}) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const active = useCurrentSection()
  function close() {
    setOpen(false)
    trigger.current.focus()
  }
  useEffect(() => {
    const outside = e => { if (!e.target.closest('header')) setOpen(false) }
    const resize = () => { if (innerWidth >= 960) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    window.addEventListener('resize',resize)
    return () => {
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('focusin',outside)
      window.removeEventListener('resize',resize)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const escape = event => { if (event.key === 'Escape') close() }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open])
  return <header>
    <div className="wrap header-inner">
      <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="BITE ME"><span>BITE<br/>ME</span></a>

      <button ref={trigger} className="toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? t.close : t.toggle}<span aria-hidden="true"/>
      </button>
      <nav id="navigation" className={open ? 'open' : ''} aria-label={t.navigation}>
        {[['menu',t.navMenu], ['home',t.type], ['space',t.navSpace], ['visit',t.navVisit]].map(([id,label]) =>
          <a key={id} href={(location.pathname==='/prototype'?'/?lang='+t.lang:'')+'#'+id} aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}>{label}</a>)}
        <LanguageSwitch t={t} change={lang => {change(lang); if (open) close()}}/>
      </nav>
      <a className="button order" href={orderUrl(t.lang)}>{t.order}<Arrow direction="out"/></a>
    </div>
  </header>
}
