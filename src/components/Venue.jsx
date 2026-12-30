import {useState} from 'react'
import {getBusiness,orderUrl} from '../data/index.js'
import {Arrow,Pin,Poster} from './Icons.jsx'
import {LanguageSwitch} from './Header.jsx'

const {architectureStudio, architectureYear, deliveryHours, mapsUrl, phone, address, instagram} = getBusiness()
const views = ['bar','bench','light']

function Perspective({id,t,index}) {
  const [zoom,setZoom]=useState(false)
  const [failed,setFailed]=useState(false)
  return <figure className="perspective">
    {failed ? <span className="error">{t.missing}</span> :
      <button className="view" aria-label={zoom?t.zoomOut:t.zoomIn} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>
        <img src={'/images/'+id+'-1536.webp'} loading="lazy" onError={()=>setFailed(true)}
          srcSet={'/images/'+id+'-768.webp 768w, /images/'+id+'-1536.webp 1536w'}
          sizes="(max-width: 760px) 100vw, 65vw" alt={t.views[index]}/>
        <span aria-hidden="true">{zoom?'−':'+'}</span>
      </button>}
  </figure>
}

export function SpaceSection({t}) {
  const [index,setIndex] = useState(0)
  return <section id="space" className="space" aria-labelledby="space-title">
    <div className="wrap section">
      <div className="space-title">
        <h2 id="space-title">{t.spaceTitle}</h2>
        <span>{t.design} · {architectureStudio} / {architectureYear}</span>
      </div>
      <div className="gallery">
        <Perspective key={index} id={views[index]} t={t} index={index}/>
        <div className="angles" role="group" aria-label={t.navSpace}>
          {views.map((view,i)=><div key={view}>
            <button aria-pressed={index===i} onClick={()=>setIndex(i)}>
              <small>0{i+1}</small>{t.views[i]}<Arrow/>
            </button>
            {i===index && <p aria-live="polite">{t.descriptions[i]}</p>}
          </div>)}
        </div>
      </div>
    </div>
  </section>
}

export function VisitSection({t}) {
  return <section id="visit" className="visit wrap section" aria-labelledby="visit-title">
    <div>
      <h2 id="visit-title"><Pin/>{t.visit}</h2>
      <address><p>{address.split(' krastmala')[0]}<br/>krastmala 9, {t.city}</p>
        <a href={'tel:'+phone}>{phone.replace(/(\+371)(\d{2})(\d{3})(\d{3})/, '$1 $2 $3 $4')}</a>
      </address>
      <a className="button" href={mapsUrl}>{t.map}<Arrow direction="out"/></a>
    </div>
    <div className="hours">
      <h3>{t.hours}</h3>
      <dl>{['mon','tue','fri','sun'].map((day,i) =>
        <div key={day}><dt>{t.days[i]}</dt><dd>{deliveryHours[day] ?? t.unknown}</dd></div>)}</dl>
      <p>{t.venueHours}</p>
      <a className="button" href={orderUrl(t.lang)}>{t.order}<Arrow direction="out"/></a>
    </div>
  </section>
}

export function Footer({t,change}) {
  return <footer><div className="wrap">
    <div className="links">
      <a href="#menu">{t.navMenu}</a>
      <a href="#space">{t.navSpace}</a>
      <a href="#visit">{t.navVisit}</a>
      <a href={instagram}>Instagram<Arrow direction="out"/></a>
      <LanguageSwitch t={t} change={change}/>
      <a href="#home">{t.top}<Arrow direction="up"/></a>
    </div>
    <Poster/>
    <div className="fine"><strong className="site-signature"><a className="creator-link" href="https://rvngzd.com/" target="_blank" rel="noopener noreferrer">CRAFTED BY RVNGZD ©</a></strong></div>
  </div></footer>
}
