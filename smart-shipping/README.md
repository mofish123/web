# 智能船舶企业官网 V1.2

基于 Vue 3 和 Vite 的中文官网，包含首页、产品、解决方案、科技创新、团队和关于我们六个栏目。产品、方案和创新均有详情页，栏目和详情页顶部使用本地航运照片。

**版本：V1.2（2026-12-01）。V1.2 合并后，B、C 从 V1.2 开始修改**，已在 V1.1 上做的模块先对齐到 V1.2 再交付。本版按接口文档、使用说明书和模板逐条修正，路由、公共组件属性、CSS 变量、数据服务和首页摘要接口都没有变，明细见[核对表](delivery/AUDIT_V1.2.md)。

## 本地运行

使用 Node.js 24.14.0 和 npm 11.9.0。从此仓库根目录进入前端目录后运行：

```sh
cd smart-shipping
npm ci
npm run dev
```

浏览器打开终端显示的本机地址，默认是 http://127.0.0.1:5173/ 。Windows 也可以在本目录依次双击 `首次安装.bat` 和 `启动预览.bat`。如果从独立 ZIP 解压，请直接在包含 `package.json` 的目录运行 npm 命令。

## 预览与构建

开发预览包含标记为「示例」的卡片，可从列表进入详情查看版式。正式产品、公司资料与联系方式由各模块维护者审核后录入。网站摄影用于行业示意。

- `npm run build` 执行接口、模块边界、摘要数据和 Markdown 检查，再生成生产静态文件 `dist/`。
- `npm run preview` 在本机查看生产构建。开发示例只在开发模式中展示。
- `npm run check:modules` 分别替换产品、研究模块并重新构建，检查两个模块能独立交付。

将 `dist/` 部署到独立域名根目录时，静态服务器需为前端页面路由配置回退到 `index.html`。

## 协作入口

- [接口约定](INTERFACE.md)规定路由、公共组件和首页摘要格式。
- [产品与解决方案](src/modules/business/) 和 [研究、团队与企业介绍](src/modules/research/) 分目录维护，网页图片分别位于 `public/media/business/` 和 `public/media/research/`。
- `src/config/site.js` 管理公司名称、地址、联系方式与备案信息。
- [摄影来源与许可](delivery/PHOTO_SOURCES.md)和[素材清单](delivery/ASSETS.csv)记录了各幅头图的来源、署名和使用位置。
- [页面截图](delivery/preview/)包含六个栏目和详情页的桌面、手机预览，以及首页平板预览、发布版首页、菜单和图片浏览。

## 给 B、C 的变化说明

- 分类在 `business/data/categories.js` 维护。首页四个业务方向用 `?category=分类名称` 打开列表，所以改分类名称时要告知 A；名称对不上时列表显示全部。
- 产品的 `images` 会显示为缩略图和全屏浏览；方案可加可选字段 `categoryId` 参与筛选。
- 创新内容可加可选字段 `section: technology` 或 `section: achievement`，归入核心技术或成果列表，默认是研究方向。
- 内容 Markdown 在构建时校验，`id` 与文件名不一致、缺少必填字段、图片不是 `/media/` 路径都会中断构建并指出文件。
- 详情页用 `@/config/pageMeta.js` 的 `setPageMeta({ title, description })` 设置标题和描述。

## 上线前

`index.html` 中的 `robots` 现为 `noindex`。取得正式域名、公司资料和备案号后，填写 `src/config/site.js`，删除该行，再生成 `sitemap.xml` 与 `robots.txt`。
