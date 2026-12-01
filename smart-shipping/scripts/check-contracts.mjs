import fs from 'node:fs'
import path from 'node:path'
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
console.log(`Contract check passed: ${required.length} required files, 10 routes, 9 common components and both module interfaces.`)
