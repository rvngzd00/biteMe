import {useRef, useState} from 'react'
import {getProduct, orderUrl, price, sandwiches} from '../data/index.js'
import {Arrow, Pin, Poster, Stamp} from '../components/Icons.jsx'
import {source,sources,sizes} from './assets.js'
import {showsInside} from './machine.js'

const digits = n => String(n).padStart(2, '0')

const clamp = (n,min,max) => Math.min(max,Math.max(min,n))

function Product({product,t,photo,open,send,inside}) {
  const [failed,setFailed] = useState(false)
  const drag = useRef(null)
  const lens = useRef(null)
  const position = (node,x,y)=>{
    node.style.setProperty('--x',x+'%')
    node.style.setProperty('--y',y+'%')
    lens.current.setAttribute('aria-valuenow',Math.round(x))
  }
  const id = product.id
  function move(e) {
    const node=e.currentTarget
    const box=node.getBoundingClientRect()
    const x=(e.clientX-box.left)/box.width, y=(e.clientY-box.top)/box.height
    if(open) {
      position(node,clamp(x,.23,.77)*100,clamp(y,.35,.65)*100)
    } else if (e.pointerType==='mouse') {
      node.style.setProperty('--tilt',(x-.5)*8+'deg')
      node.style.setProperty('--lean',(.5-y)*5+'deg')
    }
  }
  function release(e) {
    if(!drag.current) return
    const dx=e.clientX-drag.current.x, dy=e.clientY-drag.current.y
    drag.current=null
    if(open) return
    if (Math.abs(dx)>Math.max(45,Math.abs(dy)*1.6)) send({type:'step',delta:dx<0?1:-1})
    else if(Math.hypot(dx,dy)<10) send({type:'toggle'})
  }
  const image = {
    src:photo ?? source(id,768),
    srcSet:photo ? undefined : sources(id,'webp'),
    sizes,
    draggable:false
  }
  return <div className="product" onPointerDown={e=>{
    drag.current={x:e.clientX,y:e.clientY}
    e.currentTarget.setPointerCapture(e.pointerId)
    move(e)
  }} onPointerMove={move} onPointerUp={release} onPointerCancel={()=>{drag.current=null}}
  onPointerLeave={e=>{e.currentTarget.style.removeProperty('--tilt');e.currentTarget.style.removeProperty('--lean')}}>
    {failed ? <span className="error">{t.missing}</span> : <>
      <div className="shadow"/>
      <div className="toast">
        <picture>
          {!photo && <source type="image/avif" srcSet={sources(id,'avif')} sizes={sizes}/>}
          <img {...image} alt={product.name[t.lang]+' · '+t.illustration} fetchPriority="high" onError={()=>setFailed(true)}/>
        </picture>
        <div className="glass" ref={lens} role="slider" aria-hidden={!open}
          tabIndex={open?0:-1} aria-label={t.inspect} aria-valuenow={56} aria-valuemin={23} aria-valuemax={77}
          onKeyDown={e=>{
            const x=Number(e.currentTarget.getAttribute('aria-valuenow'))
            const keys={ArrowLeft:x-5,ArrowRight:x+5,ArrowUp:x+5,ArrowDown:x-5,Home:23,End:77}
            if (!Object.hasOwn(keys,e.key)) return
            e.preventDefault()
            e.stopPropagation()
            position(e.currentTarget.closest('.product'),clamp(keys[e.key],23,77),45)
          }}>
          <picture>
            {!photo && <source type="image/avif" srcSet={sources(id,'avif')} sizes={inside?'120vw':sizes}/>}
            <img {...image} sizes={inside?'120vw':sizes} alt=""/>
          </picture>
        </div>
      </div>
    </>}
  </div>
}

function ProductSwitcher({send,number,t}) {
  return <div className="switcher">
    <span>{number} / {digits(sandwiches.length)}</span>
    {[-1,1].map(delta => <button key={delta} aria-label={delta < 0 ? t.previous : t.next}
      onClick={() => send({type:'step',delta})}><Arrow direction={delta < 0 ? 'left' : 'right'}/></button>)}
  </div>
}

export function BiteStage({motion, t, photo}) {
  const {state, send} = motion
  const product = getProduct(state.selectedProductId)
  const number = digits(sandwiches.indexOf(product) + 1)
  const name = product.name[t.lang]
  const open = showsInside(state)
  return <div className="stage" data-phase={state.phase} data-product={product.id} data-open={open}
    role="group" aria-label={t.type} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        send({type: 'step', delta: event.key === 'ArrowLeft' ? -1 : 1})
      }
    }}>
    <div className="aperture">
      <h1 id="poster" aria-label={'BITE ME · '+t.subtitle}><Poster/></h1>
      <Stamp t={t}/>
      <div className="scene">
        <Product inside={state.phase==='inside'} key={product.id} {...{product,t,photo,open,send}}/>
      </div>
      <div id="ingredients" className="ingredients" aria-hidden={!open}>
        <h3>{t.ingredients}</h3>
        <ul>{product.ingredients.map(item => <li key={item.lv}>{item[t.lang]}</li>)}</ul>
        <p>{t.inspect}</p>
      </div>
      <button className="reveal" aria-controls="ingredients" aria-pressed={open} onClick={()=>send({type:'toggle'})}>
        <span>{open ? t.back : t.inside}</span>
        <i aria-hidden="true"/>
        <svg aria-hidden="true" viewBox="0 0 120 63" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M114 3Q84 54 6 39M24 24L4 39L25 56"/>
        </svg>
      </button>
    </div>
    <div className="panel wrap">
      <a href={location.pathname==='/prototype'?'/?lang='+t.lang+'#visit':'#visit'} className="location"><Pin/>11. novembra krastmala 9, {t.city}</a>
      <div className="controls">
        <div className="selection" aria-live="polite" aria-atomic="true">
          <h2 tabIndex="-1" id="selection">{name}</h2>
          <a className="price" href={orderUrl(t.lang, product)} title={t.delivery}>
            {price(product,t.lang)}<span className="sr-only"> · {t.order} · {name} · {t.source}</span>
          </a>
        </div>
        <ProductSwitcher send={send} number={number} t={t}/>
      </div>
      <a className="explore" href={location.pathname==='/prototype'?'/#menu':'#menu'}>{t.navMenu}<Arrow direction="down"/></a>
    </div>
    <small className="credit">{t.illustration} · {t.delivery}</small>
  </div>
}
