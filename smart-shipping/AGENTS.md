# Agent 开发约束

- `INTERFACE.md` 是冻结契约；需要改变路由、组件签名、摘要字段、全局主题或依赖时，先由底座维护者发布版本变更并迁移。
- business 模块只维护 `src/modules/business/` 与 `public/media/business/`；research 模块只维护 `src/modules/research/` 与 `public/media/research/`。
- 不改路由、依赖、首页、公共组件、全局样式、导航和另一个业务模块。
- 不虚构产品参数、客户案例、科研成果、人员身份、联系方式、资质或备案号。正式内容设为 `published: true` 前需要取得公开审核。
- Markdown 使用 UTF-8 与 YAML frontmatter。禁止原始 HTML；图片只使用已批准的 `/media/...` 站内资源，不热链、无脚本、iframe 或私人文件路径。
- 首页摘要必须通过模块 `summary.js`，字段遵循 `src/config/contracts.js`；不要从另一模块导入业务服务或内容。
- 公共组件只在确有必要时使用，文本使用普通字符串绑定。变更后运行 `npm run check:contracts` 与 `npm run build`。
- 不提交 `.env`、凭据、原始素材、`node_modules/`、`dist/` 或未批准内容。
