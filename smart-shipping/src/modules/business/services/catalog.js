import { exampleProducts, exampleSolutions } from '../data/preview.js'
const productFiles = import.meta.glob(['../content/products/*.md', '!../content/products/example-*.md'], { query: '?raw', import: 'default', eager: true })
const solutionFiles = import.meta.glob(['../content/solutions/*.md', '!../content/solutions/example-*.md'], { query: '?raw', import: 'default', eager: true })
function read(files, kind) {
  return Object.entries(files).map(([file, parsed]) => {
    const f = parsed.frontmatter ?? {}, id = f.id ?? file.split('/').at(-1).replace('.md', '')
    const required = ['id','title','shortDescription','image','imageAlt','published',...(kind === 'product' ? ['categoryId'] : [])]
    const missing = required.filter(key => f[key] === undefined)
    if (missing.length) throw new Error(`${file}: missing required frontmatter ${missing.join(', ')}`)
    return {...f,id,featured:f.featured ?? false,order:f.order ?? 100,features:f.features ?? [],specifications:f.specifications ?? [],useCases:f.useCases ?? [],htmlContent:parsed.html}
  }).filter(item => item.published === true).sort((a,b) => a.order - b.order || a.id.localeCompare(b.id))
}
export const getProducts = () => import.meta.env.DEV ? [...read(productFiles,'product'), ...exampleProducts] : read(productFiles,'product')
export const getProductById = id => getProducts().find(item => item.id === id) ?? null
export const getCategories = () => [...new Map(getProducts().map(item => [item.categoryId,{id:item.categoryId,label:item.categoryLabel ?? item.categoryId}])).values()]
export const getSolutions = () => import.meta.env.DEV ? [...read(solutionFiles,'solution'), ...exampleSolutions] : read(solutionFiles,'solution')
export const getSolutionById = id => getSolutions().find(item => item.id === id) ?? null

