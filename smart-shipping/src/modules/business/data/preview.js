const shipImage = '/media/business/product-vessel.webp'
const shipImageAlt = '船舶航行示意图片'
const demoNote = '此卡片仅用于本地开发预览，内容待填写。'

export const exampleProducts = [
  {
    id: 'example-product-a', categoryId: 'category-a', categoryLabel: '分类 A',
    title: '示例产品 A', shortDescription: demoNote,
    image: shipImage, imageAlt: shipImageAlt, featured: true, published: true, order: 1,
    previewNotice: '此详情页仅供本地开发预览，内容待填写。', featuresHeading: '产品要点',
    features: ['特点一 / 待填写', '特点二 / 待填写'],
    specifications: [{ name: '参数名', value: '待填写' }],
    useCases: [{ title: '应用场景', description: '待填写' }],
    htmlContent: '<h2>产品介绍 / 待填写</h2><p>产品内容待填写。</p>',
  },
  {
    id: 'example-product-b', categoryId: 'category-b', categoryLabel: '分类 B',
    title: '示例产品 B', shortDescription: demoNote,
    image: shipImage, imageAlt: shipImageAlt, featured: true, published: true, order: 2,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
  {
    id: 'example-product-c', categoryId: 'category-c', categoryLabel: '分类 C',
    title: '示例产品 C', shortDescription: demoNote,
    image: shipImage, imageAlt: shipImageAlt, featured: false, published: true, order: 3,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
  {
    id: 'example-product-d', categoryId: 'category-d', categoryLabel: '分类 D',
    title: '示例产品 D', shortDescription: demoNote,
    image: shipImage, imageAlt: shipImageAlt, featured: false, published: true, order: 4,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
]

export const exampleSolutions = [
  {
    id: 'example-solution-a', title: '示例方案 A',
    shortDescription: demoNote,
    previewNotice: '此详情页仅供本地开发预览，方案资料待填写。',
    image: '/media/business/solution-port.webp', imageAlt: '港口水域与装卸设施示意图片',
    featured: true, published: true, order: 1,
    previewSections: [
      { title: '行业背景', text: '行业背景 / 待填写。' },
      { title: '系统组成图位', text: '系统组成说明 / 待填写。', diagram: true, diagramNodes: ['组成部分 A', '组成部分 B', '组成部分 C'] },
      { title: '应用场景', text: '应用场景 / 待填写。' },
    ],
  },
  {
    id: 'example-solution-b', title: '示例方案 B',
    shortDescription: demoNote,
    previewNotice: '此详情页仅供本地开发预览，方案资料待填写。',
    image: '/media/business/solution-port.webp', imageAlt: '港口水域与装卸设施示意图片',
    featured: false, published: true, order: 2,
    previewSections: [
      { title: '行业背景', text: '行业背景 / 待填写。' },
      { title: '系统组成图位', text: '系统组成说明 / 待填写。', diagram: true },
      { title: '应用场景', text: '应用场景 / 待填写。' },
    ],
  },
]
