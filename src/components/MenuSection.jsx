import {useState} from 'react'
import {filterItems, getMenu, price, orderUrl} from '../data/index.js'
import {Arrow,Rays} from './Icons.jsx'

const {categories, priceNotice} = getMenu()

function MenuFilter({t, active, onChange}) {
  return <div role="group" aria-label={t.categories} className="filters">
    {[{id:'all',name:{[t.lang]:t.all}},...categories].map(({id,name}) =>
      <button key={id} aria-pressed={id === active} onClick={() => onChange(id)}>
        {name[t.lang]}<sup>{filterItems(id).length}</sup><Arrow/>
      </button>)}
  </div>
}

function MenuItem({item,t,select}) {
  const name = item.name[t.lang]
  const sandwich = item.categoryId === 'sandwiches'
  const [failed,setFailed] = useState(false)
  return <li className={'row'+(sandwich?' grilled':'')}>
    {sandwich && !failed && <img alt="" loading="lazy" src={'/images/'+item.id+'-256.webp'} onError={()=>setFailed(true)} width="256" height="171"/>}
    <div><h3>{sandwich ? <a href="#home" aria-label={t.preview + ' · ' + name} onClick={event => select(event, item.id)}>
      {name}<Arrow direction="up"/></a> : name}</h3>
      {item.ingredients.length > 0 && <p>{item.ingredients.map(i => i[t.lang]).join(' · ')}</p>}
    </div>
    <strong>{price(item,t.lang)}</strong>
  </li>
}

export function MenuSection({t, select}) {
  const [active,setActive] = useState('all')
  const items = filterItems(active)
  const choose = id=>{
    setActive(id)
    document.getElementById('menu').scrollIntoView()
  }
  return <section className="menu wrap section" id="menu" aria-labelledby="menu-title">
    <div className="section-head">
      <h2 id="menu-title">{t.menuTitle}<Rays/></h2>
      <MenuFilter t={t} active={active} onChange={choose}/>
      <p className="source">{priceNotice[t.lang]} {t.illustration}.</p>
      <a className="button" href={orderUrl(t.lang)}>{t.order}<Arrow direction="out"/></a>
    </div>
    <div>
      <div className="sr-only" role="status">{t.results} · {items.length}</div>
      {categories.map(group=>{
        const rows=items.filter(item=>item.categoryId===group.id)
        return rows.length>0 && <div className="menu-group" key={group.id}>
          <h3>{group.name[t.lang]}</h3>
          <ul className="list">{rows.map(item => <MenuItem key={item.id} item={item} t={t} select={select}/>)}</ul>
        </div>
      })}
      {!items.length && <p>{t.noMatches} <button className="button" onClick={() => choose('all')}>{t.all}</button></p>}
      <p className="note">{t.incomplete} {t.unknownAllergens}</p>
    </div>
  </section>
}
