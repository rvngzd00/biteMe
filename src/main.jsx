import {StrictMode, useLayoutEffect, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Header} from './components/Header.jsx'
import {Hero} from './components/Hero.jsx'
import {MenuSection} from './components/MenuSection.jsx'
import {SpaceSection, VisitSection, Footer} from './components/Venue.jsx'
import {copy} from './data/copy.js'
import {useBiteMotion} from './experience/useBiteMotion.js'
import '@fontsource/anton/400.css'
import '@fontsource/oswald/cyrillic-700.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource-variable/golos-text'
import '@fontsource-variable/caveat'
import './styles/site.css'

const params = new URLSearchParams(location.search)
const prototype = location.pathname === '/prototype'

function initialLocale() {
  let lang = params.get('lang')
  try { lang ??= localStorage.getItem('language') } catch { /* Storage is optional. */ }
  return ['ru','en'].includes(lang) ? lang : 'lv'
}

function AppShell() {
  const [lang, setLang] = useState(initialLocale)
  const t = copy[lang]
  const motion = useBiteMotion()
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.title = 'BITE ME · ' + t.city + ' — ' + t.demoShort
    document.querySelector('meta[name=description]').content = t.subtitle+' '+t.demo
    document.querySelector('meta[property="og:title"]').content = document.title
  }, [lang, t])
  function change(code) {
    setLang(code)
    const url = new URL(location.href)
    url.searchParams.set('lang',code)
    history.replaceState(null,'',url)
    try { localStorage.setItem('language',code) } catch { /* Session-only locale. */ }
  }
  function select(event, id) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (location.hash !== '#home') history.pushState(null, '', '#home')
    document.getElementById('home').scrollIntoView()
    motion.send({type:'select', id})
    document.getElementById('selection').focus({preventScroll:true})
  }
  // Controlled decode failure, no request for a nonexistent file.
  const photo = prototype && params.get('asset') === 'error' ? 'data:image/png;base64,AA==' : undefined
  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <Header t={t} change={change}/>
    <main id="main">
      <Hero t={t} motion={motion} photo={photo}/>
      {!prototype && <>
        <MenuSection t={t} select={select}/>
        <SpaceSection t={t}/>
        <VisitSection t={t}/>
      </>}
    </main>
    {!prototype && <Footer t={t} change={change}/>}
  </>
}

createRoot(document.getElementById('root')).render(<StrictMode><AppShell/></StrictMode>)
