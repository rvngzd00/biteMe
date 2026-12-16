// The pack is the source of truth. Only copy display fields to the client.
import { readFileSync, writeFileSync } from 'node:fs'
import {categoriesRu,productsRu,ingredientsRu} from '../src/data/ru.js'
const read = name => JSON.parse(readFileSync('BITE_ME_Development_Pack/data/' + name + '.json', 'utf8'))
const {name, address, phone, instagram, deliveryHours, architectureStudio, architectureYear} = read('business')
const {channels, mapsUrl} = read('ordering-config')
const products = read('products').map(({id, name, categoryId, ingredients, priceEUR, priceType, orderUrl, sourceId, verifiedAt, assetId}) =>
  ({id, name, categoryId, ingredients, priceEUR, priceType, orderUrl, sourceId, verifiedAt, assetId}))
const categories = read('categories')
const menu = read('menu')
menu.priceNotice.ru='Цены на доставку Wolt от 15.12.2026. Цены в ресторане могут отличаться.'
channels[0].label.ru='Заказать в Wolt'
categories.forEach(c=>{ c.name.ru=categoriesRu[c.id] })
products.forEach(p=>{
  p.name.ru=productsRu[p.id]
  p.ingredients.forEach(i=>{ i.ru=ingredientsRu[i.en] })
})
writeFileSync('src/data/snapshot.json', JSON.stringify({
  business: {name, address, phone, instagram, deliveryHours, architectureStudio, architectureYear, mapsUrl},
  channels, products, menu, categories,
  labels: {lv: read('localization-lv'), en: read('localization-en')},
}))
