import {test} from 'node:test'
import assert from 'node:assert/strict'
import data from '../src/data/snapshot.json' with {type:'json'}
import {validate, price, getBusiness, getProduct, filterItems, sandwiches, getMenu, getOrderChannels} from '../src/data/index.js'
import {initial, transition} from '../src/experience/machine.js'

test('valid listing, price source, locale and unknowns', () => {
  validate(data)
  assert.equal(getProduct('cheese').priceEUR,7)
  assert.equal(price(getProduct('mayo'),'en'),'€1.50')
  assert.match(price(getProduct('water'),'lv'),/2,50\s€/)
  assert.equal(getBusiness().deliveryHours.mon,null)
  assert.equal(getOrderChannels().length,1)
  assert.equal(getMenu().items.length,16)
  assert.equal(sandwiches.length,7)
  assert.deepEqual(['sandwiches','meals','sides','drinks','missing'].map(c => filterItems(c).length),[7,2,3,4,0])
})
test('invalid data rejected', () => {
  for (const change of [{id:'cheese'}, {priceType:'venue'}, {priceEUR:0}, {categoryId:'test'}, {orderUrl:''}, {ingredients:[]}]) {
    const bad = structuredClone(data)
    Object.assign(bad.products[0],change)
    assert.throws(() => validate(bad))
  }
  assert.throws(() => validate({...data, menu:{...data.menu, currency:'USD'}}))
})
const finish = state => transition(state, {type:'finish',request:state.request})
const toggle = {type:'toggle'}
const next = {type:'step',delta:1}
test('reveal, reverse and ignore stale completion', () => {
  const opening = transition(initial,toggle)
  const closing = transition(opening,toggle)
  assert.equal(finish(opening).phase,'inside')
  assert.equal(finish(closing).phase,'whole')
  assert.equal(transition(closing,{type:'finish',request:opening.request}),closing)
})
test('last intent wins before midpoint and after commit', () => {
  const first = transition(initial,next)
  const second = transition(first,next)
  assert.equal(first.selectedProductId,'cheese')
  assert.equal(finish(second).selectedProductId,'egg-ham')
  assert.equal(finish(finish(second)).phase,'whole')
  const interrupt = transition(finish(second),toggle)
  assert.equal(finish(interrupt).phase,'inside')
  assert.equal(transition(first,{...next,delta:-1}).phase,'whole')
  assert.equal(transition(first,{type:'select',id:'fries'}),first)
})
test('reduced motion is synchronous and wraps', () => {
  let s = transition(initial,{...toggle,instant:true})
  assert.equal(s.phase,'inside')
  for(let i=0;i<20;i++) s=transition(s,{...next,instant:true})
  assert.equal(s.phase,'whole')
  assert.equal(s.selectedProductId,'slow-chicken')
})

import {copy} from '../src/data/copy.js'
test('all UI keys, arrays and menu fields exist in LV, EN and RU',()=>{
  const keys=Object.keys(copy.lv).sort()
  for (const [lang,strings] of Object.entries(copy)) {
    assert.deepEqual(Object.keys(strings).sort(),keys)
    for (const key of keys) {
      const values=[strings[key]].flat()
      assert.equal(values.length,[copy.lv[key]].flat().length)
      assert.ok(values.every(value=>typeof value==='string' && value.trim()),lang+' '+key)
    }
    assert.ok(getMenu().priceNotice[lang])
    assert.ok(getOrderChannels()[0].label[lang])
  }
  validate(data)
})
