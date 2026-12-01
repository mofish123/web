export const exampleInnovations = [
  {
    id: 'example-research-a', title: '示例研究方向 A',
    shortDescription: '研究内容 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: true, published: true, order: 1,
    previewSections: [
      { title: '研究方向', text: '研究方向说明 / 待填写。' },
      { title: '技术架构图位', text: '技术架构说明 / 待填写。', diagram: true, diagramNodes: ['技术环节 A', '技术环节 B', '技术环节 C'] },
      { title: '成果与应用', text: '成果与应用信息 / 待填写。' },
    ],
  },
  {
    id: 'example-research-b', title: '示例研究方向 B',
    shortDescription: '研究内容 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: false, published: true, order: 2,
    previewSections: [
      { title: '研究方向', text: '研究方向说明 / 待填写。' },
      { title: '技术架构图位', text: '技术架构说明 / 待填写。', diagram: true, diagramNodes: ['技术环节 A', '技术环节 B', '技术环节 C'] },
      { title: '成果与应用', text: '成果与应用信息 / 待填写。' },
    ],
  },
  {
    id: 'example-technology-a', section: 'technology', title: '示例核心技术 A',
    shortDescription: '技术原理 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: false, published: true, order: 3,
  },
  {
    id: 'example-technology-b', section: 'technology', title: '示例核心技术 B',
    shortDescription: '技术原理 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: false, published: true, order: 4,
  },
  {
    id: 'example-achievement-a', section: 'achievement', title: '示例成果 A',
    shortDescription: '成果说明 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: false, published: true, order: 5,
  },
  {
    id: 'example-achievement-b', section: 'achievement', title: '示例成果 B',
    shortDescription: '成果说明 / 待填写。',
    image: '/media/research/innovation-card.webp', imageAlt: '船尾航迹示意图片',
    previewNotice: '此详情页仅供本地开发预览，研究资料待填写。',
    featured: false, published: true, order: 6,
  },
]

export const exampleTeamMembers = [
  { id: 'example-member-a', name: '示例成员 A', role: '职务 / 待填写', image: '', imageAlt: '', bio: '成员简介 / 待填写。', photoPlaceholder: '人物照片 / 待填写', teamIntroduction: '团队简介 / 待填写。', environmentLabel: '研发环境图位', environmentDescription: '图片 / 待填写。', environmentAlt: '研发环境示意内容待填写', published: true, order: 1 },
  { id: 'example-member-b', name: '示例成员 B', role: '职务 / 待填写', image: '', imageAlt: '', bio: '成员简介 / 待填写。', photoPlaceholder: '人物照片 / 待填写', published: true, order: 2 },
]

export const exampleAbout = {
  id: 'example-about', title: '企业概览', shortDescription: '企业资料 / 待填写。', previewBadge: '示例', introPlaceholder: '企业介绍 / 待填写。',
  image: '/media/research/about-card.webp', imageAlt: '海平线上的船舶剪影，示意图片',
  engineeringTitle: '工程理念', engineeringSubtitle: 'ENGINEERING PRINCIPLES', engineeringDescription: '工程原则由企业确认后填写。',
  engineeringPrinciples: [
    { title: '原则名称 / 待确认', description: '原则说明 / 待填写。' },
    { title: '原则名称 / 待确认', description: '原则说明 / 待填写。' },
    { title: '原则名称 / 待确认', description: '原则说明 / 待填写。' },
  ],
  credentialsTitle: '资质信息', credentialsSubtitle: 'QUALIFICATIONS', credentialsDescription: '仅展示经核实、获准公开的资质资料。', credentialsPlaceholder: '资质图片图位', credentialsCaption: '资料 / 待填写。', credentialsAlt: '资质图片图位，待填写',
}
