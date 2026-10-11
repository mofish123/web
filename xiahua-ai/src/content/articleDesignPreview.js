// Development-only typography fixture. Never written to Supabase or public article indexes.
const text = value => ({ type: 'text', text: value })
const paragraph = value => ({ type: 'paragraph', content: [text(value)] })
const heading = value => ({ type: 'heading', attrs: { level: 2 }, content: [text(value)] })
export default {
  title: '从一个想法开始，让 AI 真正走进日常工作', slug: 'design-preview', author_name: '小华同学',
  summary: '工具的价值，最终要回到真实的使用场景。从小问题出发，在一次次实践中，找到技术与日常生活的连接点。',
  category: 'AI 实践', tags: ['AI 实践', '产品思考', '开源'], published_at: null, cover_url: '',
  content: { type: 'doc', content: [
    paragraph('这是用于检查文章详情排版的示例内容，没有保存到数据库，也不会发布到网站。它展示标题、正文、引用、列表与代码在同一阅读页面中的呈现方式。'),
    heading('从真实的问题出发'),
    paragraph('一个好的工具，往往不是从复杂的技术方案开始，而是从一个简单的问题开始：有哪些事情，我们每天都在重复做？先把问题看清楚，再选择合适的技术。'),
    { type: 'blockquote', content: [paragraph('让复杂技术变得简单易用，让每一次尝试都能带来一点真实的改变。')] },
    heading('把想法变成可以使用的产品'),
    paragraph('第一步不必追求完整。先完成一个清晰的小流程，让使用者能从起点走到终点，然后观察哪里顺畅、哪里停顿。每一次反馈，都应该成为下一次改进的依据。'),
    { type: 'bulletList', content: ['明确使用场景，找到最值得解决的问题。', '缩小第一版的范围，把核心体验做完整。', '持续记录结果，用真实反馈推动迭代。'].map(value => ({ type: 'listItem', content: [paragraph(value)] })) },
    heading('保留清晰，也保留探索空间'),
    paragraph('文章、代码和产品都是思考的载体。清晰的结构帮助我们回看过去的选择，也帮助其他人理解、复用和继续探索。'),
    { type: 'codeBlock', content: [text('const idea = {\n  problem: "一个真实的小问题",\n  nextStep: "做出可以使用的第一版"\n}') ] },
    heading('写在最后'),
    paragraph('保持好奇，持续实践。比起一次性完成一个庞大的计划，持续做出有用的小改变，同样值得认真记录。')
  ] }
}
