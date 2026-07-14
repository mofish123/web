import { createI18n } from 'vue-i18n'

// 导入翻译文件
import enMessages from '../locales/en/index.js'
import zhCNMessages from '../locales/zh-CN/index.js'

export const supportedLocales = ['zh-CN', 'en']

export const normalizeLocale = (language) => {
  if (!language || typeof language !== 'string') return null
  if (supportedLocales.includes(language)) return language

  const normalized = language.toLowerCase()
  if (normalized.startsWith('zh')) return 'zh-CN'
  if (normalized.startsWith('en')) return 'en'
  return null
}

// 获取用户偏好语言
const getUserLanguage = () => {
  // 优先使用用户保存的语言偏好
  let savedLanguage = null
  if (typeof window !== 'undefined') {
    try {
      savedLanguage = window.localStorage.getItem('language')
    } catch {
      // 某些隐私模式会禁止访问 localStorage，继续使用浏览器语言即可
    }
  }
  const savedLocale = normalizeLocale(savedLanguage)
  if (savedLocale) return savedLocale
  
  // 其次检查浏览器语言
  const browserLang = typeof navigator !== 'undefined'
    ? (navigator.language || navigator.userLanguage)
    : null
  const browserLocale = normalizeLocale(browserLang)
  if (browserLocale) return browserLocale
  
  // 默认返回英文
  return 'en'
}

// 创建i18n实例
const i18n = createI18n({
  legacy: false, // 使用组合式API模式
  locale: getUserLanguage(), // 默认语言
  fallbackLocale: 'en', // 回退语言改为英文
  messages: {
    'en': enMessages,
    'zh-CN': zhCNMessages
  },
  missingWarn: false,
  fallbackWarn: false
})

export default i18n
