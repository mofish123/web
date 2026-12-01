# 智能船舶企业官网 V1.1

基于 Vue 3 和 Vite 的中文官网初版，包含首页、产品、解决方案、科技创新、团队和关于我们六个栏目。产品、方案和创新均有详情页，栏目和详情页顶部使用本地航运照片。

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

- `npm run build` 执行接口及 Markdown 检查，生成生产静态文件 `dist/`。
- `npm run preview` 在本机查看生产构建。开发示例只在开发模式中展示。
- `npm run check:modules` 分别替换产品、研究模块并重新构建，检查两个模块能独立交付。

将 `dist/` 部署到独立域名根目录时，静态服务器需为前端页面路由配置回退到 `index.html`。

## 协作入口

- [接口约定](INTERFACE.md)规定路由、公共组件和首页摘要格式。
- [产品与解决方案](src/modules/business/) 和 [研究、团队与企业介绍](src/modules/research/) 分目录维护，网页图片分别位于 `public/media/business/` 和 `public/media/research/`。
- `src/config/site.js` 管理公司名称、地址、联系方式与备案信息。
- [摄影来源与许可](delivery/PHOTO_SOURCES.md)和[素材清单](delivery/ASSETS.csv)记录了各幅头图的来源、署名和使用位置。
- [页面截图](delivery/preview/)包含六个栏目的桌面预览，以及首页的手机和平板预览。
