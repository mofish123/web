import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
const required = [
  'src/App.vue','src/main.js','src/router/index.js','src/config/navigation.js','src/config/site.js','src/config/contracts.js','src/style.css',
  'src/modules/business/pages/ProductsView.vue','src/modules/business/pages/ProductDetailView.vue','src/modules/business/pages/SolutionsView.vue','src/modules/business/pages/SolutionDetailView.vue','src/modules/business/services/catalog.js','src/modules/business/summary.js',
  'src/modules/research/pages/InnovationView.vue','src/modules/research/pages/InnovationDetailView.vue','src/modules/research/pages/TeamView.vue','src/modules/research/pages/AboutView.vue','src/modules/research/services/research.js','src/modules/research/summary.js'
]
const components=['PageBanner','Breadcrumb','ContentContainer','SectionTitle','ImageText','ContentCard','SpecTable','MarkdownBody','EmptyState']
for(const component of components) required.push(`src/components/common/${component}.vue`)
const missing=required.filter(file=>!fs.existsSync(file))
if(missing.length){console.error(`Missing contract files:\n${missing.join('\n')}`);process.exit(1)}
const router=fs.readFileSync('src/router/index.js','utf8')
for(const route of ['/','/products','/products/:id','/solutions','/solutions/:id','/innovation','/innovation/:id','/team','/about','/:pathMatch(.*)*']) if(!router.includes(`'${route}'`)) {console.error(`Missing route ${route}`);process.exit(1)}
for(const module of ['business','research']){
  const summary=fs.readFileSync(`src/modules/${module}/summary.js`,'utf8')
  const exportName=module==='business'?'getBusinessSummary':'getResearchSummary'
  if(!summary.includes(`export function ${exportName}`)){console.error(`Missing ${exportName}`);process.exit(1)}
}
for(const folder of ['business','research']) if(!fs.existsSync(`src/modules/${folder}/README.md`)){console.error(`Missing module README ${folder}`);process.exit(1)}
// 模块边界：首页只用 summary.js；两个业务模块互不导入。
const sourceFiles=dir=>fs.readdirSync(dir,{recursive:true}).map(String).filter(file=>/\.(vue|js)$/.test(file)).map(file=>path.join(dir,file))
const fail=message=>{console.error(message);process.exit(1)}
for(const file of sourceFiles('src/modules/business'))if(/modules\/research/.test(fs.readFileSync(file,'utf8')))fail(`${file} imports the research module`)
for(const file of sourceFiles('src/modules/research'))if(/modules\/business/.test(fs.readFileSync(file,'utf8')))fail(`${file} imports the business module`)
for(const match of fs.readFileSync('src/views/HomeView.vue','utf8').matchAll(/from '([^']*modules\/[^']*)'/g))if(!/modules\/(business|research)\/summary\.js$/.test(match[1]))fail(`HomeView imports ${match[1]}; only module summary.js is allowed`)
const style=fs.readFileSync('src/style.css','utf8')
for(const name of ['primary','accent','surface','background','text'])if(!style.includes(`--color-${name}:`))fail(`Missing CSS variable --color-${name}`)
for(const name of ['container-width','container-gutter','header-height','section-spacing','card-radius'])if(!style.includes(`--${name}:`))fail(`Missing CSS variable --${name}`)

// 实际执行两个 summary 与数据服务，按 contracts.js 校验返回值。
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false,watch:null},appType:'custom',logLevel:'error',optimizeDeps:{noDiscovery:true}})
try{
  const load=file=>server.ssrLoadModule(file)
  const {validateSummary}=await load('/src/config/contracts.js')
  const errors=[
    ...validateSummary((await load('/src/modules/business/summary.js')).getBusinessSummary(),['products','solutions']),
    ...validateSummary((await load('/src/modules/research/summary.js')).getResearchSummary(),['innovations','team','about']),
  ]
  const item={id:'a',title:'a',description:'a',image:'',imageAlt:'',to:'/team',order:1}
  if(validateSummary({team:item,about:null},['team','about']).length)errors.push('validator rejects a valid team summary')
  if(!validateSummary({products:null},['products']).length)errors.push('validator accepts a missing products list')
  const catalog=await load('/src/modules/business/services/catalog.js')
  for(const name of ['getProducts','getProductById','getCategories','getSolutions','getSolutionById'])if(typeof catalog[name]!=='function')errors.push(`catalog.${name} is missing`)
  const research=await load('/src/modules/research/services/research.js')
  for(const name of ['getInnovations','getInnovationById','getTeamMembers','getAbout'])if(typeof research[name]!=='function')errors.push(`research.${name} is missing`)
  if(catalog.getProductById('no-such-id')!==null||catalog.getSolutionById('no-such-id')!==null||research.getInnovationById('no-such-id')!==null)errors.push('detail lookup must return null when absent')
  const categoryIds=new Set(catalog.getCategories().map(category=>category.id))
  for(const product of catalog.getProducts())if(!categoryIds.has(product.categoryId))errors.push(`product ${product.id} uses unknown categoryId ${product.categoryId}`)
  if(errors.length)fail(`Contract errors:\n${errors.join('\n')}`)
}finally{await server.close()}
console.log(`Contract check passed: ${required.length} required files, 10 routes, 9 common components, module boundaries, theme variables, summaries and data services.`)
