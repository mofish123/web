# 企业官网前端开发统一接口与三人分工（V1.0）

**日期：2026-12-01｜基座：小华同学 AI 官网（freeleepm/xiahua-ai）｜交付：独立模块 ZIP**

适用对象：人员 A（总负责人）、人员 B（产品与工程应用）、人员 C（科技创新、团队与企业介绍），以及三人各自使用的 AI 编程工具。本文件是拟定的开发契约，不代表基础工程已经实现。A 必须先完成基础工程并验证，B/C 再以同一版本开始正式开发。

## 1. 总体目标与技术选型

建设中文工业科技企业宣传官网，参考[山东能源官网](https://www.shandong-energy.com/)的栏目组织、大幅宣传图和门户式布局，保留小华同学 AI 模板的 Vue 组件化与 Markdown 产品管理能力。首页负责概览和引流，专题负责完整内容。第一版不建设数据库、后台管理、登录、支付、在线咨询表单或业务 API。

- 基座：[freeleepm/xiahua-ai](https://github.com/freeleepm/xiahua-ai)，实际项目在仓库内第二层 `xiahua-ai/`。以 A 下载并记录的 commit SHA 为准，不让 B/C 分别下载不断变化的 main。
- 技术栈统一为 Vue 3、Vite、Vue Router、JavaScript ES Module、Tailwind CSS 及 Vue scoped CSS；保留必要的 Markdown 构建解析。已有 i18n 可暂保留兼容性，锁定 zh-CN 并隐藏语言切换；不新增 Astro、React、Nuxt 等框架。
- 最终为 Vue History 模式的静态资源部署（SPA），通过 `npm run build` 输出 `dist/`，Nginx 提供服务；运行时不依赖 Node 服务或第三方 API。SEO 预渲染作为可选增强，而不是并行开发的阻塞条件。
- 协作不用 GitHub：A 发布完整的 `CompanyWebsite_Base_V1.0.zip`，B/C 各自解压、独立预览、只修改本人的模块，最终提交模块 ZIP。A 可自行用 Git 管理版本。
- **授权门禁**：原仓库 README 声明 MIT，但本次检查根目录与内部工程的 `LICENSE` 原始地址均返回 404。A 必须在复制源码用于商业官网前确认作者授权、完整版权声明及第三方素材授权；未确认则仅参考设计，采用独立实现的 Vue 3/Vite 底座，仍遵守本文件的目标接口。不得自行伪造原作者许可证。原站图片、头像、商标、文案不得直接发布。

## 2. 原模板改造清单

以下基于本次可读的 README、App.vue、router/index.js、productService.js、vite.config.js、预渲染脚本与 package.json。目标目录是本项目拟定的新目录，不是上游原有目录。

| 对象 | 改造措施 | 负责人 |
|---|---|---|
| `src/App.vue`、布局组件 | 保留 Header + RouterView + Footer 的单一全局布局；统一页面容器、滚动与导航偏移；各专题禁止再创建独立页眉页脚 | A |
| `src/components/layout/TheHeader.vue`、`TheFooter.vue` | 改为白底门户导航、配置化一级/二级菜单、移动端菜单；页脚统一公司信息、快速导航及备案字段 | A |
| `src/router/index.js` | 固定全站路由、动态详情、404；删除非本项目路由；统一标题与元信息，清理原站域名 | A |
| `src/views/HomeView.vue` | 改为工业企业首页：全宽 Banner、公司简介、产品/方案、创新/团队概要与联系入口 | A |
| `src/style.css`、Tailwind 配置及 App 全局样式 | 统一色彩、字体、间距、卡片、按钮、响应式和可访问性；移除过重的 AI 科技粒子、渐变、浮动装饰 | A |
| `src/views/ProductsView.vue`、`ProductDetailView.vue`、`src/services/productService.js`、`src/content/products/` | 复用列表、筛选、详情、图片预览的实现思路；迁入 business 模块；更改产品数据模型，去除仅免费产品过滤和价格、评分、购买、评价等字段与 UI | B，A 负责初始迁移/契约 |
| 原 Projects 相关页面 | 改为科技创新入口与研究成果页面；不保留原作者开源项目清单 | C |
| 原 About 相关页面 | 拆为团队信息、关于我们；真实成员、研发环境、企业资料；不沿用原站人员及联系方式 | C |
| 新增解决方案专题 | 行业、系统、工程应用；可用公共图文组件和独立内容数据，不虚构案例 | B |
| 新增科技/团队专题 | 研究方向、核心技术、成果及团队；采用公共组件，内容独立 | C |
| `src/locales/`、`src/i18n/` | 全局导航与 UI 中文化；各模块自己的业务文案放入所属模块，禁止 B/C 共同编辑全局语言文件 | A |
| `vite.config.js`、`package.json`、`scripts/` | 保留 Markdown 构建插件，移除文章 SSR 中间件及后台相关入口。V1 将 build 简化为 `vite build`；若后续恢复预渲染，须统一新路径和数据，不保留原域名、免费过滤及原站文章管理输出 | A |
| `public/`、`index.html`、部署配置 | 清理原站 favicon、图片、外链、跟踪脚本、站点地图、robots、canonical、结构化数据、Netlify/服务端适配配置等；替换为真实公司资产 | A |

注意：上游 `productService.js` 的列表存在 `isFree` 筛选，预渲染脚本也存在同类筛选；必须确保二者均不影响新站产品。原预渲染脚本与最新路由存在原站品牌/域名硬编码，不能直接作为新站生产构建步骤。源码不同版本可能略有差异，以 A 固定的实际快照为准。

## 3. 栏目与统一页面布局

| 一级导航 | 二级内容/页面 | 路由 | 责任人 |
|---|---|---|---|
| 首页 | 企业主视觉、各专题概览 | `/` | A |
| 产品信息 | 产品总览、分类与详情 | `/products`、`/products/:id` | B |
| 解决方案 | 行业应用、系统方案、工程案例 | `/solutions`、`/solutions/:id` | B |
| 科技创新 | 研究方向、核心技术、成果 | `/innovation`、`/innovation/:id` | C |
| 团队信息 | 团队简介、核心成员、研发环境 | `/team` | C |
| 关于我们 | 公司简介、资质、联系方式 | `/about`、`/about#contact` | C |

默认一级导航采用以上六项；资料不足的解决方案可暂作为产品下拉项。未来可加入新闻、招聘等栏目，A 统一增加路由和配置。详情页无有效 id 时显示 NotFound 内容，不跳回错误的产品，也不保留演示内容。列表为空时显示真实空状态，不能出现运行异常。

### 3.1 首页（A）

1. 白底顶部导航：Logo、公司名、一级/二级菜单；手机端折叠菜单。
2. 全宽 Banner：1–3 张真实主视觉，简短企业定位及跳转按钮；没有足够素材时单图即可，不做空轮播。
3. 公司简介：简短图文，进入 `/about`。
4. 产品与解决方案：从 B 的数据接口选取 3–6 条首页推荐信息。
5. 科技创新：从 C 的接口读取技术方向摘要，展示 2–4 条。
6. 团队信息：真实团队图片与摘要，跳转 `/team`。
7. 统一页脚：公司信息、联系入口、备案信息（备案成功后填写真实号码）。

### 3.2 专题页（B/C）

全站 Header → 专题 Banner → 面包屑 → 专题内容区 → Footer。Banner、面包屑及全局布局由 A 提供，B/C 可灵活排版专题主体，如图文交替、产品网格、参数表、研发流程图、成员卡片。不要把所有文字塞进轮播图或图片，正文应可复制、可搜索、适配移动端。

## 4. 设计规范（所有人必须遵循）

暂定工业科技门户风格，白色和深蓝为主，参考山东能源的门户布局，而非其品牌素材。公司正式 VI 确定后由 A 调整主题变量；B/C 不得各自改变主题。

| 项目 | 统一值/要求 |
|---|---|
| 主色 / 强调色 | `#12395D` / `#1768A5` |
| 浅色底 / 正文 | `#EAF1F7` / `#252D36`，正文白底 |
| 内容宽度 | 最大 1280px，桌面左右 32px，移动 16px |
| Header | 桌面 80px，移动 64px；下拉可键盘操作、触屏可展开 |
| 首页 Banner | 桌面约 560px（范围 500–650），移动约 320px；图片适配，文字保留可读对比度 |
| 专题 Banner | 桌面约 280–320px，移动约 180–220px |
| 标题 | 首页主标题 40–48px，专题 36–40px，栏目 28–32px，移动适当缩小 |
| 正文 | 16px，行高 1.7；中文系统字体（微软雅黑/苹方等） |
| 区块间距 | 桌面 72px，移动 40px；卡片圆角 4px |
| 响应式 | 375 / 768 / 1440px 基准；网格 1/2/3 列，参数表可横向滚动 |
| 动效 | 轻量淡入/悬停；尊重 prefers-reduced-motion，禁止无意义全屏特效 |
| 图片 | 优先 WebP；Banner 建议 1920×800 左右，专题头图 1920×600，卡片 800×450，头像统一比例；按内容调整裁切 |

A 在 `src/style.css` 暴露如下 CSS 变量（名称冻结），并在 Tailwind theme 中映射同一颜色；组件局部样式优先 `<style scoped>`。不得在模块内覆盖 `:root`、`body`、`h1`、`.container-custom`、`.section` 等全站选择器。

```css
:root {
  --color-primary: #12395d;
  --color-accent: #1768a5;
  --color-surface: #eaf1f7;
  --color-background: #fff;
  --color-text: #252d36;
  --container-width: 1280px;
  --container-gutter: 32px;
  --header-height: 80px;
  --section-spacing: 72px;
  --card-radius: 4px;
}
@media (max-width: 767px) {
  :root {
    --container-gutter: 16px;
    --header-height: 64px;
    --section-spacing: 40px;
  }
}
```

## 5. 目标工程目录与文件所有权

```text
CompanyWebsite/                       # A 发布的完整工程
├── src/
│   ├── App.vue                       # A：全局布局
│   ├── main.js                       # A
│   ├── router/index.js               # A：路由注册
│   ├── config/
│   │   ├── navigation.js             # A：一级/二级菜单
│   │   ├── site.js                   # A：公司名、Logo、域名等
│   │   └── contracts.js              # A：JSDoc 数据契约/校验
│   ├── components/
│   │   ├── layout/                   # A：TheHeader、TheFooter
│   │   └── common/                   # A：公共组件
│   ├── views/HomeView.vue            # A：主页
│   ├── modules/
│   │   ├── business/                 # B：只替换整个此目录
│   │   │   ├── pages/
│   │   │   │   ├── ProductsView.vue
│   │   │   │   ├── ProductDetailView.vue
│   │   │   │   ├── SolutionsView.vue
│   │   │   │   └── SolutionDetailView.vue
│   │   │   ├── components/
│   │   │   ├── content/products/     # Markdown 产品
│   │   │   ├── content/solutions/    # Markdown 方案
│   │   │   ├── data/categories.js
│   │   │   ├── services/catalog.js
│   │   │   ├── summary.js            # 首页数据出口
│   │   │   └── README.md
│   │   └── research/                 # C：只替换整个此目录
│   │       ├── pages/
│   │       │   ├── InnovationView.vue
│   │       │   ├── InnovationDetailView.vue
│   │       │   ├── TeamView.vue
│   │       │   └── AboutView.vue
│   │       ├── components/
│   │       ├── content/innovation/   # Markdown 技术内容
│   │       ├── content/team.json
│   │       ├── content/about.md
│   │       ├── services/research.js
│   │       ├── summary.js
│   │       └── README.md
│   ├── locales/、i18n/                # A：保留必要兼容层
│   └── style.css                     # A：全局样式
├── public/
│   ├── media/common/                 # A
│   ├── media/home/                   # A
│   ├── media/business/               # B：网页版图片
│   └── media/research/               # C：网页版图片
├── scripts/                          # A：校验及打包
├── package.json、package-lock.json   # A：依赖锁定
├── vite.config.js                    # A：构建配置
├── BASE_VERSION.txt                  # A：版本、commit、Node/npm 版本
├── AGENTS.md                         # A：AI 编程约束
├── INTERFACE.md                      # 本文档
├── README.md
├── 首次安装.bat
└── 启动预览.bat
```

B/C 只能改自己的 `src/modules/<module>/` 和 `public/media/<module>/`。其他任何改动（包括路由、依赖、公共组件、全局语言包）都应向 A 提交变更建议，不随 ZIP 覆盖。A 不直接在 B/C 已发布的模块里改数据契约；必要变更发布 V1.1，协调迁移。

## 6. 冻结接口：路由、公共组件、导航

### 6.1 路由入口

A 在基础包中创建所有页面文件及默认空组件，确保首页未完成仍然能打开全部专题。路由名字与路径固定如下（示例为新增目标代码）：

```js
// A: src/router/index.js 中的 routes 核心部分
const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/products', name: 'products', component: () => import('@/modules/business/pages/ProductsView.vue') },
  { path: '/products/:id', name: 'product-detail', component: () => import('@/modules/business/pages/ProductDetailView.vue'), props: true },
  { path: '/solutions', name: 'solutions', component: () => import('@/modules/business/pages/SolutionsView.vue') },
  { path: '/solutions/:id', name: 'solution-detail', component: () => import('@/modules/business/pages/SolutionDetailView.vue'), props: true },
  { path: '/innovation', name: 'innovation', component: () => import('@/modules/research/pages/InnovationView.vue') },
  { path: '/innovation/:id', name: 'innovation-detail', component: () => import('@/modules/research/pages/InnovationDetailView.vue'), props: true },
  { path: '/team', name: 'team', component: () => import('@/modules/research/pages/TeamView.vue') },
  { path: '/about', name: 'about', component: () => import('@/modules/research/pages/AboutView.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
]
```

所有详情页声明 `id: String` prop，根据 id 响应式读取内容（同一详情路由换 id 时也要更新，不依赖首次 mounted）。`App.vue` 已挂载唯一全局布局；专题页面不得再次挂载 Header/Footer。列表详情链接使用 `RouterLink`，锚点导航考虑固定 Header 偏移。

### 6.2 导航配置

```js
// A: src/config/navigation.js
export const navigation = [
  { label: '首页', to: '/' },
  { label: '产品信息', to: '/products', children: [
    { label: '产品总览', to: '/products' },
    { label: '解决方案', to: '/solutions' }
  ] },
  { label: '解决方案', to: '/solutions' },
  { label: '科技创新', to: '/innovation' },
  { label: '团队信息', to: '/team' },
  { label: '关于我们', to: '/about', children: [
    { label: '公司介绍', to: '/about' },
    { label: '联系我们', to: '/about#contact' }
  ] }
]
```

示例同时显示方案一级和二级入口是为了说明扩展能力；正式版 A 根据栏目数量择一，避免重复导航。新增栏目需同时有可用路由和内容，不展示无效 `#` 链接。`site.js` 统一 `companyName, shortName, logo, siteUrl, address, phone, email, icpNumber, policeNumber, policeUrl` 字段；没有真实备案号时留空而不是编造，公开前完成配置检查。

### 6.3 公共组件（A 先实现，B/C 直接使用）

统一从 `@/components/common/组件名.vue` 导入。所有文本以普通字符串输入，内部使用 Vue 文本绑定；HTML 渲染仅限经处理的 Markdown。

| 文件名 | Props（*必填，其余可选） | Slot/行为 |
|---|---|---|
| `PageBanner.vue` | `title*`, `subtitle`, `image`, `imageAlt`, `description`，均 String | 专题头图；无图时使用品牌纯色背景；h1 |
| `Breadcrumb.vue` | `items*`: Array<{label,to?}> | 最后一项不链接 |
| `ContentContainer.vue` | 无 | default：统一内容宽度 |
| `SectionTitle.vue` | `title*`, `subtitle`, `description`: String；`align`: `left`/`center`（默认 left） | h2；可选 action slot |
| `ImageText.vue` | `title*`, `image`, `imageAlt`: String；`reverse`: Boolean | default：富文本/段落；移动端单列 |
| `ContentCard.vue` | `title*`, `description`, `image`, `imageAlt`, `to`: String | 可选 default；有 to 时为可访问的内部链接 |
| `SpecTable.vue` | `items*`: Array<{name,value}> | 无数据时隐藏或空状态；移动端可滚动 |
| `MarkdownBody.vue` | `html*`: String | 安全渲染；不得直接信任任意 HTML，A 建立统一的构建期或运行时消毒策略 |
| `EmptyState.vue` | `title`, `description`: String | 空数据、无权限公开等情况 |

业务组件可自行组合上述组件，局部复杂布局自行实现，不要求所有页面都长得一样。以下是任意专题的可运行样板（A 实际实现后才可用）：

```vue
<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import ContentContainer from '@/components/common/ContentContainer.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
</script>
<template>
  <PageBanner title="科技创新" subtitle="TECHNOLOGICAL INNOVATION" />
  <ContentContainer>
    <Breadcrumb :items="[{ label: '首页', to: '/' }, { label: '科技创新' }]" />
    <section class="topic-section">
      <SectionTitle title="核心技术" />
      <p>在此填入经审核的真实专题内容。</p>
    </section>
  </ContentContainer>
</template>
<style scoped>
.topic-section { padding-block: var(--section-spacing); }
</style>
```

## 7. 冻结接口：业务数据、首页摘要与图片

### 7.1 内容模型

保留原模板在构建期解析 Markdown 的思路，将原来的全站产品目录迁入各模块。统一使用 UTF-8 Markdown + YAML frontmatter；文件名与 id 一致，id 为小写英文、数字及短横线，模块内唯一。A 负责确保 Vite 的 Markdown 插件对两个模块的 `*.md?raw` 导入返回 `{ frontmatter, content, html }`，其中 html 已按统一策略消毒或由公共渲染组件消毒；禁止直接注入未消毒的 HTML、脚本、iframe 或未经批准的外链。解析异常应明确报错并指出文件，不能悄悄丢弃内容。B/C 分别维护模块内的解析及查询服务。

产品样例：`src/modules/business/content/products/example-product.md`（仅为格式示例，不可作为真实产品上线）。

```markdown
---
id: example-product
categoryId: equipment
title: "产品名称"
shortDescription: "用于首页和产品列表的简短介绍"
image: "/media/business/products/example-product/cover.webp"
imageAlt: "产品外观"
images:
  - "/media/business/products/example-product/cover.webp"
features:
  - "实际技术特点"
specifications:
  - name: "工作电压"
    value: "待核实"
useCases:
  - title: "应用场景"
    description: "实际应用描述"
featured: false
published: false
order: 10
---

## 产品概述

经审核的产品介绍。

## 技术特点

详细内容及必要的图文说明。
```

**字段约束：** id、categoryId（产品必填）、title、shortDescription、image、imageAlt、published 为必填；featured 默认 false，order 默认 100，其他数组默认 []。只有 `published: true` 的正式内容进入列表、首页和详情。发布状态不是保密机制：未公开的敏感文件、原图与数据不得放入发布工程，即使设置 published 为 false 也可能被打包。不得使用虚构规格、专利、客户、资质作为占位正式内容。

方案、科技创新沿用核心字段 id/title/shortDescription/image/imageAlt/featured/published/order，categoryId 可选；正文分别包含行业背景、系统组成、应用场景，或研究方向、技术架构、技术成果。B/C 可在自己的模块内增加可选字段，但不能改变公共字段语义。

人员数据：`src/modules/research/content/team.json`，为数组，每项包含 `{ id, name, role, image, imageAlt, bio, published, order }`；允许增加经本人及公司批准的研究方向等字段，不放私人电话、身份证、私人住址。团队概览、公司概览可另设模块内 JSON 或 Markdown；About 联系区必须提供 `id="contact"`，全局联系电话与邮箱优先从 `site.js` 获取，避免多份数据不一致。

### 7.2 模块内部数据服务

B 在 `services/catalog.js` 暴露同步函数：

- `getProducts()`、`getProductById(id)`、`getCategories()`；分类数组元素 `{ id, label }`，可由 UI 添加 all（不写入产品实际分类）。
- `getSolutions()`、`getSolutionById(id)`。
- 所有列表仅返回已发布内容，按 order 升序，再按 id 稳定排序；详情找不到时返回 `null`。
- 产品与方案详情对象由标准字段、可选业务字段及 `htmlContent` 构成；列表和详情共用同一数据源，不单独写一份假数据。

C 在 `services/research.js` 暴露 `getInnovations()`、`getInnovationById(id)`、`getTeamMembers()`、`getAbout()`，同样执行发布过滤和稳定排序。`getAbout()` 返回企业介绍对象或 null。方案和创新无素材时可以返回空数组并显示空状态。

以下仅为 Vite 导入方式示例（由 A 完成插件验证，B/C 不修改公共构建配置）：

```js
const files = import.meta.glob('../content/products/*.md', {
  query: '?raw', import: 'default', eager: true
})
// 每项为已解析的对象，不是直接 raw 字符串；
// 服务层读取 frontmatter 与 html，统一过滤、校验、排序。
```

### 7.3 首页唯一跨模块数据接口（最重要）

A 在 `src/config/contracts.js` 定义如下 JSDoc 类型及验证函数，A/B/C 共同遵守。首页不直接访问专题内部的页面、服务实现、内容目录或内部组件；只导入两个模块的 `summary.js`。B/C 不导入彼此的业务模块。

```js
/** @typedef {{
 * id: string,
 * title: string,
 * description: string,
 * image: string,
 * imageAlt: string,
 * to: string,
 * order: number
 * }} SummaryItem */
```

| 字段 | 约定 |
|---|---|
| id | 模块内稳定唯一标识，例如 product-example-product |
| title | 首页卡片名称，建议 6–24 个中文字符 |
| description | 建议 35–100 个中文字符，不使用 HTML |
| image | 网站根路径下的图片，如 `/media/business/products/example-product/cover.webp`，无图可为空串，由 A 统一回退 |
| imageAlt | 图片替代文字；无图可为空串 |
| to | 固定的站内有效路由，如 `/products/example-product`；禁止 `#`、localhost、文件路径和外部链接 |
| order | 数值，越小越靠前，默认 100；同值按 id 排序 |

B 的 `src/modules/business/summary.js` 固定命名导出：

```js
export function getBusinessSummary() {
  return {
    products: [],   // SummaryItem[]，由实际已发布且 featured 的产品映射
    solutions: []   // SummaryItem[]，由实际已发布且 featured 的方案映射
  }
}
```

C 的 `src/modules/research/summary.js` 固定命名导出：

```js
export function getResearchSummary() {
  return {
    innovations: [], // SummaryItem[]，由已发布且 featured 的创新内容映射
    team: null,      // SummaryItem | null，团队总体摘要，to 为 /team
    about: null      // SummaryItem | null，公司总体摘要，to 为 /about
  }
}
```

以上空值就是 A 初始包中的真实占位实现，B/C 开发时使用实际模块数据替换函数体，**保持函数名、返回对象键及类型不变**。首页控制展示数量和版式，专题不控制首页布局。例如首页的读取方式：

```js
import { getBusinessSummary } from '@/modules/business/summary.js'
import { getResearchSummary } from '@/modules/research/summary.js'
const business = getBusinessSummary()
const research = getResearchSummary()
const homeProducts = business.products.slice(0, 6)
const homeInnovations = research.innovations.slice(0, 4)
```

当数组为空或 team/about 为 null 时，首页采用经过审核的通用介绍或省略该区块，不产生错误或虚构内容。A 在基础包中提供契约校验和一个明确标记的本地测试夹具，测试后从生产素材移除。

### 7.4 图片及素材接口

- 网页使用的图片分别存放 `public/media/business/`、`public/media/research/`、`public/media/home/`；文件名为英文小写、数字和短横线，避免同名覆盖。采用网站根路径 `/media/...`，不写个人电脑 D:/、file:/// 或 localhost 路径。本方案假设网站部署在独立域名根目录，若未来改为子路径，A 统一调整资源解析。
- 建议 Banner 单张 ≤500 KB，普通展示图 ≤200 KB（质量允许时）；首屏图优先加载，其余图片 lazy loading，设置合适的宽高比。示意图/参数图保证可读性，不能为压缩牺牲文字质量。不要热链原站图片、使用公网图床作为正式依赖或自动引入第三方字体 CDN。
- 原始大图、Word 文案、设计源文件、素材清单随 ZIP 另交，不放 public，不进入 dist。素材清单字段：文件名、内容说明、来源、授权/公司批准情况、网页使用位置。禁止交付任何保密图纸、内部资料、证件、密钥或未经许可的团队照片。

## 8. 三人工作分工及交付边界

### A：你——总体框架、接口、首页、汇总（目标工作占比约 25%）

**先完成的工作（B/C 正式开发的前置门禁）：**

1. 审查授权与仓库版本，保留许可和来源记录；固定 Node/npm 版本与 package-lock，基线构建验证。
2. 清理原站非必要模块，保留 Vue/Vite、全局布局及 Markdown 解析；移除原站 SSR/后台、演示数据、外部接口、追踪和品牌配置。
3. 建立第 5 节目标目录，固定路由、全部占位页面、公共组件、主题 CSS、导航配置、站点配置和 summary 空值接口。
4. 对 B/C 提供各一个可运行的页面示例和 Markdown 样例；编写契约检查、README、AGENTS.md、安装/预览脚本。
5. 验证只有 B/C 模块文件夹及各自图片目录发生替换时仍能安装、预览、构建；将已验收完整工程打包给两人。

**并行阶段：**完成主页视觉、轮播、公共导航及页脚细节（不得破坏冻结接口）；读取 B/C 首页概要，不代替两人搜集和整理业务内容。

**集成阶段：**接收两个模块 ZIP，备份主工程，按目录整模块替换；统一验收、批准文案与图片、构建 dist、测试路由和移动端，再部署 ECS。域名、ICP备案、HTTPS 均由 A 统一负责或协调公司人员。

### B：产品信息与解决方案（目标占比约 35%）

- 调查、梳理公司现有产品与实际业务，形成产品分类；提供可公开的产品照片、设备图、介绍、特点、参数、使用场景及必要的方案架构图。
- 完成 `/products`：分类导航/筛选、列表、空状态、卡片布局；完成 `/products/:id`：图片、描述、特性、参数、应用与联系入口，可复用图片浏览功能。
- 完成 `/solutions` 和 `/solutions/:id`：行业需求、方案组成、图文说明、真实工程应用/案例；没有资料则留合法空状态，不编造。
- 在所属目录完成 Markdown 内容迁移、catalog 服务与 `getBusinessSummary()`，彻底去除价格、免费过滤、评分、评价、原 AI 工具字段及 UI。
- 输出 Business_V1.0.zip（代码、网页图、原始图、可独立编辑文案、素材清单、交付说明）。

**只允许修改** `src/modules/business/**` 与 `public/media/business/**`。B 不修改首页、全站导航、路由、依赖、公共 CSS、research 模块。需要新页面或公共组件先向 A 提案。

### C：科技创新、团队信息及关于我们（目标占比约 40%）

- 整理公司实际研发方向、核心技术、技术图示、可公开的科研成果/平台/资质；独立完成创新专题设计。
- 完成 `/innovation` 及 `/innovation/:id`：技术方向、核心能力、图文原理或流程、成果和应用，正文适合移动端阅读。
- 完成 `/team`：总体介绍、核心成员/团队照片、研发环境；信息须经本人及公司批准。
- 完成 `/about`：公司简介、发展情况（如有真实材料）、资质及联系方式，设置 `id="contact"`；全局联系方式来源 A 的 site.js。
- 完成研究 Markdown/JSON 数据、research 服务与 `getResearchSummary()`；不得沿用原站开源项目、人员、个人链接。
- 输出 Research_V1.0.zip（代码、网页图、原始图、可独立编辑文案、素材清单、交付说明）。

**只允许修改** `src/modules/research/**` 与 `public/media/research/**`。C 不修改首页、全站导航、路由、依赖、公共 CSS、business 模块。

工作占比为分工目标而非实际工时；具体产品数量和企业资料完整性尚未确定。B/C 的主要职责是完成真实内容与专题页面，不是只提供文字或图片。

## 9. 独立预览与工程发放（不要求 Git）

A 在授权确认后下载原项目；先在其真实项目目录验证依赖、Node 版本和锁文件。若上游没有 lockfile，由 A 首次 `npm install` 生成并固定，其他人员统一 `npm ci`，不得各自升级依赖。建议选仍受支持且经实测兼容的 Node LTS 版本，实际精确版本写入 BASE_VERSION.txt。

```powershell
# A 下载原仓库（也可在 GitHub 下载 ZIP）
git clone https://github.com/freeleepm/xiahua-ai.git
cd xiahua-ai/xiahua-ai
# 核查后执行；有有效 package-lock.json 时优先 npm ci
npm ci
npm run dev
```

A 交付的基础包应剔除 `.git`、`node_modules`、dist、密钥、环境变量私密配置及原站未授权素材；B/C 只需安装规定版本的 Node.js，解压完整基础工程，双击首次安装与启动预览脚本。没有 Git、GitHub 账号或云服务器权限也可以开发。Windows 路径示例 `D:\CompanyWebsite_B`，建议避免过长及特殊字符目录。

建议的批处理脚本（A 实际实现时增加版本核验、错误提示和文件编码测试）：

```bat
:: 首次安装.bat
@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install the specified Node.js version first. & pause & exit /b 1)
call npm ci
if errorlevel 1 (pause & exit /b 1)
pause
```

```bat
:: 启动预览.bat
@echo off
cd /d "%~dp0"
call npm run dev -- --host 127.0.0.1 --port 5173 --strictPort --open
pause
```

浏览器打开 `http://localhost:5173/products` 或 `http://localhost:5173/innovation` 等固定路径。即使首页只有占位内容，也能看见自己专题中的导航、页脚与实时修改。不要双击 Vue 文件直接用浏览器打开；不要将 Vite 开发服务暴露至公网。若 5173 被占用先关闭旧进程，或由 A 统一说明备用端口。

开发期间命令：`npm run dev` 预览、`npm run build` 生产构建、`npm run preview` 预览构建结果。后两步必须在提交 ZIP 前完成。A 提供的开发/构建脚本不能依赖外部服务、原网站账号或服务器。

## 10. 文件包交付及汇总规则

B/C 的交付结构必须保留相对路径，不能把完整工程重新打包交给 A：

```text
Business_V1.0.zip
├── src/modules/business/          # 整个模块（含固定入口及 summary.js）
├── public/media/business/         # 网页版图片
└── delivery/
    ├── BASE_VERSION.txt           # 复制基础包中的版本记录
    ├── CONTENT.md                 # 完整可编辑产品及方案文案
    ├── ASSETS.csv                 # 素材清单
    ├── originals/                 # 原始图片与设计源文件
    └── HANDOFF.md                 # 变更、已完成内容、待补资料、测试结果
```

C 同理，压缩包命名 Research_V1.0.zip，相对路径换为 `src/modules/research/` 与 `public/media/research/`。若没有原始素材，交付说明明确缺项。禁止放入 node_modules、dist、package-lock、全局文件或另一个人的模块；图片与文案由公司批准后才可放入正式站点。

A 的合并顺序：备份主工程 → 核对 BASE_VERSION → 检查 ZIP 中仅有授权路径且无异常路径 → 在副本内整目录替换对应模块及图片（先删除旧模块的演示文件，避免残留）→ 不把 delivery/originals 拷入 public → 安装并构建 → 验收后合并入正式工程。绝不能直接将 ZIP 全部覆盖在主工程根目录。

## 11. 验收标准与开发门禁

### G0：A 发布底座之前

- [ ] 已取得商业使用依据，或改为独立实现底座；已登记模板 commit 和依赖锁定版本。
- [ ] 新电脑解压后可以按 README 安装依赖、启动预览。
- [ ] 首页未完成时，所有专题路由都能打开；页面空值不报错；移动菜单可用。
- [ ] B/C 的固定入口及 summary 接口均存在；一个模块独立替换不影响另一个模块或首页。
- [ ] 原站后端/文章管理入口与原域名已清理；生产构建不依赖外部服务。
- [ ] Vue 构建成功，图片示例与 Markdown 示例能正常显示；统一样式和公共组件通过基本测试。

### G1：B/C 单模块交付之前

- [ ] 使用基础包约定版本；未修改所属范围以外的文件。
- [ ] 列表、分类、详情、返回链接、同一路由换 id、无效 id 均正常。
- [ ] summary 字段和链接可验证；空数据安全；没有未发布内容出现在首页/列表/详情。
- [ ] 375px 手机、768px 平板、1440px 桌面下无异常横向溢出；参数表局部可滚动；图片可读。
- [ ] `npm run build` 成功，生产预览无阻断性控制台错误，图片及链接无 404。
- [ ] 文字、图片、资质、人员信息有来源并经公开审核；不含演示商标、虚构产品参数或隐私。
- [ ] ZIP 代码、网页图、原始资料及说明齐全。

### G2：A 汇总与上线之前

- [ ] 逐一替换两模块并完成构建；首页摘要来自各自数据源，无重复手写内容或模块依赖冲突。
- [ ] 全站链接可访问，直接打开/刷新详情 URL 正常；无效路由显示 404 页面（纯 SPA fallback 时 HTTP 状态可能为 200）。
- [ ] 检查正式 dist 无原站域名、品牌、文章后台、旧静态页面、未授权素材和未公开资料；清理旧版本 dist 后再发布。
- [ ] 公司名称、Logo、联系方式、真实域名、页面 title/description/OG/canonical、备案号均核对；有真实域名和公开内容后生成正确 sitemap/robots，预览不公开索引。
- [ ] 检查首屏资源体积与实际服务器带宽下的加载；无不必要的视频自动播放或第三方资源阻塞。
- [ ] 备案完成、DNS 与 HTTPS 配置正确后正式对外发布；内部预览通过本地或受限 SSH 隧道进行。

生产部署示例（A 实际部署时结合 HTTPS 配置，以下仅展示 History 路由所需的回退；不用于备案期间对公网开放）：

```nginx
server {
    listen 80;
    server_name example.com www.example.com;
    root /var/www/company;
    index index.html;
    location /assets/ { try_files $uri =404; }
    location /media/ { try_files $uri =404; }
    location / { try_files $uri $uri/ /index.html; }
}
```

V1 选择简单 SPA 构建，并保留后续 SEO 增强能力。客户端更新 title/meta 不等同于真正的服务端渲染或静态 HTML 预渲染；如果百度等搜索引擎收录是关键目标，A 后续恢复/重写统一的预渲染脚本，基于同一发布数据和路由生成 HTML、站点地图并测试索引表现，不要求 B/C 改业务接口。

## 12. 可直接交给三人各自 AI 编程工具的任务指令

**A（第一次执行）：**

> 你是企业官网前端总架构师。先核查 freeleepm/xiahua-ai 的授权、实际 commit、依赖与构建流程；授权未明确时禁止直接用于商业项目，改为独立 Vue 3/Vite 实现。严格按 INTERFACE.md 完成 G0，建立固定模块入口、公共组件、全局样式、导航、summary 空值、样例及本地预览脚本。先不做正式首页和真实业务内容，不引入后台。保留并记录变更，验证 B/C 模块独立替换和构建，通过后输出可发给 B/C 的完整基础包和检查报告。未经批准不得修改冻结契约。

**B：**

> 你负责企业官网产品信息、解决方案专题。阅读 INTERFACE.md、AGENTS.md 和 BASE_VERSION.txt，仅在 src/modules/business 与 public/media/business 内工作。基于已提供的产品、方案素材完成列表、详情、分类、内容数据及 getBusinessSummary()；复用公共组件和主题变量。删除原模板的消费型营销元素；不要虚构内容、不修改首页、路由、依赖或其他模块。独立预览并完成 G1，交付 Business_V1.0.zip 与素材、文案及测试说明。

**C：**

> 你负责科技创新、团队及企业介绍专题。阅读 INTERFACE.md、AGENTS.md 和 BASE_VERSION.txt，仅在 src/modules/research 与 public/media/research 内工作。基于经审核的资料完成创新列表和详情、团队、关于我们页面及 getResearchSummary()；复用公共组件和主题变量，保留 contact 锚点，不虚构企业资质或成果、不修改公共文件和 B 的模块。独立预览并完成 G1，交付 Research_V1.0.zip 与素材、文案及测试说明。

## 13. 核查来源及未完成事项

- [模板仓库及 README](https://github.com/freeleepm/xiahua-ai)；README 对原始功能、技术栈、内容管理及 MIT 声明的说明。
- [原 package.json](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/package.json)、[App.vue](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/src/App.vue)、[router/index.js](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/src/router/index.js)。
- [productService.js](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/src/services/productService.js)、[vite.config.js](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/vite.config.js)、[prerender-site.mjs](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/scripts/prerender-site.mjs)：产品过滤、Markdown 转换与原站构建逻辑。
- [根目录 LICENSE](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/LICENSE)、[内部工程 LICENSE](https://raw.githubusercontent.com/freeleepm/xiahua-ai/main/xiahua-ai/LICENSE)：本次在线访问均返回 404，必须补充授权核验。

本次仅通过公开 README 和可访问的核心源文件完成接口设计；尚未实际克隆完整仓库、锁定 commit、安装依赖、运行或编译模板，也未核查全部第三方资源许可证。目标目录、公共组件、校验脚本和数据模型均为本文件提出的改造设计，而非原仓库已有能力。公司正式名称、Logo、VI、产品与团队资料尚未提供；颜色、栏目层级、人员工作量比例属于暂定方案。所有人员先等待 A 发布通过 G0 的统一基础包，而不是各自重新初始化工程；资料搜集可提前并行。
