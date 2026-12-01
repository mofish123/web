const shipImage = '/media/business/product-card.webp'
const shipImageAlt = '从货船甲板看向海面，示意图片'
const demoNote = '此卡片仅用于本地开发预览，内容待填写。'

export const exampleProducts = [
  {
    id: 'example-product-a', categoryId: 'smart-navigation',
    title: '示例产品 A', shortDescription: demoNote,
    image: shipImage, imageAlt: '货船与海面示意图片', images: [shipImage, '/media/business/product-card-2.webp', '/media/business/solution-card.webp'], featured: true, published: true, order: 1,
    previewNotice: '此详情页仅供本地开发预览，内容待填写。', featuresHeading: '产品要点',
    features: ['特点一 / 待填写', '特点二 / 待填写'],
    specifications: [{ name: '参数名', value: '待填写' }],
    useCases: [{ title: '应用场景', description: '待填写' }],
    htmlContent: '<h2>产品介绍 / 待填写</h2><p>产品内容待填写。</p>',
  },
  {
    id: 'example-product-b', categoryId: 'smart-engine-energy',
    title: '示例产品 B', shortDescription: demoNote,
    image: '/media/business/product-card-2.webp', imageAlt: '俯视货船示意图片', featured: true, published: true, order: 2,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
  {
    id: 'example-product-c', categoryId: 'smart-hull',
    title: '示例产品 C', shortDescription: demoNote,
    image: shipImage, imageAlt: shipImageAlt, featured: false, published: true, order: 3,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
  {
    id: 'example-product-d', categoryId: 'ship-shore',
    title: '示例产品 D', shortDescription: demoNote,
    image: '/media/business/product-card-2.webp', imageAlt: '俯视货船示意图片', featured: false, published: true, order: 4,
    features: ['特点 / 待填写'], specifications: [{ name: '参数名', value: '待填写' }], useCases: [],
  },
]

export const exampleSolutions = [
  {
    id: 'example-solution-a', categoryId: 'ship-shore', title: '示例方案 A',
    shortDescription: demoNote,
    previewNotice: '此详情页仅供本地开发预览，方案资料待填写。',
    image: '/media/business/solution-card.webp', imageAlt: '集装箱船航行示意图片',
    featured: true, published: true, order: 1,
    previewSections: [
      { title: '行业背景', text: '行业背景 / 待填写。' },
      { title: '系统组成图位', text: '系统组成说明 / 待填写。', diagram: true, diagramNodes: ['组成部分 A', '组成部分 B', '组成部分 C'] },
      { title: '应用场景', text: '应用场景 / 待填写。' },
    ],
  },
  {
    id: 'example-solution-b', categoryId: 'smart-navigation', title: '示例方案 B',
    shortDescription: demoNote,
    previewNotice: '此详情页仅供本地开发预览，方案资料待填写。',
    image: '/media/business/solution-card.webp', imageAlt: '集装箱船航行示意图片',
    featured: false, published: true, order: 2,
    previewSections: [
      { title: '行业背景', text: '行业背景 / 待填写。' },
      { title: '系统组成图位', text: '系统组成说明 / 待填写。', diagram: true, diagramNodes: ['组成部分 A', '组成部分 B'] },
      { title: '应用场景', text: '应用场景 / 待填写。' },
    ],
  },
]
