// 一级与二级菜单的唯一配置。children 可省略；有 children 时页眉自动提供下拉（桌面）和展开（手机）。
// 「解决方案」按接口文档 6.2「择一」保留为一级入口，不再重复放进「产品信息」下拉。
export const navigation = [
  { label: '首页', to: '/' },
  { label: '产品信息', to: '/products' },
  { label: '解决方案', to: '/solutions' },
  { label: '科技创新', to: '/innovation' },
  { label: '团队信息', to: '/team' },
  { label: '关于我们', to: '/about', children: [
    { label: '公司介绍', to: '/about' },
    { label: '联系我们', to: '/about#contact' },
  ] },
]
