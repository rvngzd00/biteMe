import snapshot from './snapshot.json' with {type: 'json'}

const translated = value => ['en','lv','ru'].every(key => value?.[key]?.trim())
export function validate({products, menu, categories, channels}) {
  const ids = new Set(products.map(product => product.id))
  const groups = new Set(categories.map(group => group.id))
  const url = channels.find(channel => channel.id === 'wolt')?.url
  if (menu.currency !== 'EUR' || !url?.startsWith('https://wolt.com/en/') ||
      ids.size !== 16 || products.length !== 16 || !ids.has('cheese') ||
      menu.productIds.length !== ids.size || groups.size !== 4 ||
      !categories.every(group => translated(group.name) && products.some(p => p.categoryId === group.id)) ||
      products.filter(p => p.categoryId === 'sandwiches').length !== 7) {
    throw new Error('Invalid menu snapshot')
  }
  products.forEach((p,i) => {
    if (!p.id || p.id !== menu.productIds[i] || !groups.has(p.categoryId) ||
        !Number.isFinite(p.priceEUR) || p.priceEUR <= 0 || p.priceType !== 'wolt_delivery_snapshot' ||
        p.verifiedAt !== menu.snapshotDate || p.sourceId !== menu.sourceId || p.orderUrl !== url ||
        !translated(p.name) || !p.ingredients.every(translated) ||
        (p.categoryId === 'sandwiches' && !p.ingredients.length)) {
      throw new Error('Invalid listing ' + p.id)
    }
  })
}
validate(snapshot)
const {business, products, menu, channels, categories, labels} = snapshot
export const getProduct = id => products.find(product => product.id === id)
const items = [getProduct('cheese'), ...products.filter(p => p.id !== 'cheese')]
export const getMenu = () => ({...menu, categories, items})
export const getBusiness = () => business
export const getOrderChannels = () => channels
export const sandwiches = items.filter(p => p.categoryId === 'sandwiches')
export const filterItems = category => category === 'all' ? items : items.filter(p => p.categoryId === category)
export const orderUrl = (lang, product) => (product?.orderUrl ?? channels[0].url).replace('/en/', '/' + (lang === 'ru' ? 'en' : lang) + '/')
export const price = (p,lang) => new Intl.NumberFormat(lang === 'lv' ? 'lv-LV' : lang === 'ru' ? 'ru-RU' : 'en-IE', {
  currency: 'EUR', style: 'currency', minimumFractionDigits: Number.isInteger(p.priceEUR) ? 0 : 2,
}).format(p.priceEUR)
export {labels}
