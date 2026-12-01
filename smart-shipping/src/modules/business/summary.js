import { getProducts, getSolutions } from './services/catalog.js'
export function getBusinessSummary() {
  const map = (items,prefix,path) => items.filter(item => item.featured).map(item => ({id:`${prefix}-${item.id}`,title:item.title,description:item.shortDescription,image:item.image || '',imageAlt:item.imageAlt || '',to:`${path}/${item.id}`,order:item.order ?? 100})).sort((a,b) => a.order-b.order || a.id.localeCompare(b.id))
  return {products:map(getProducts(),'product','/products'),solutions:map(getSolutions(),'solution','/solutions')}
}
