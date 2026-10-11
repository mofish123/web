export function loginErrorMessage(error, locale = 'zh-CN') {
  const en = locale === 'en'
  const code = error?.code
  if (code === 'invalid_credentials' || /invalid login credentials/i.test(error?.message || '')) return en
    ? 'Email or password is incorrect, or this project has no matching account. Use the account created in Supabase Authentication → Users, not your Supabase dashboard or database password.'
    : '邮箱或密码不正确，或当前项目尚未创建此账号。请使用 Supabase「Authentication → Users」中的用户账号，不是 Supabase 官网账号或数据库密码。'
  if (code === 'email_not_confirmed') return en ? 'Your email is not confirmed. Confirm it before signing in.' : '该账号尚未确认邮箱，请完成邮箱确认后再登录。'
  if (error?.status === 429 || ['over_request_rate_limit', 'over_email_send_rate_limit'].includes(code)) return en ? 'Too many attempts. Please wait before trying again.' : '尝试次数过多，请稍后再试，不要连续提交。'
  if (code === 'email_provider_disabled') return en ? 'Email sign-in is disabled for this project. Contact the administrator.' : '当前项目未启用邮箱登录，请联系管理员检查登录方式设置。'
  if (error?.name === 'AuthRetryableFetchError' || /fetch|network|timeout/i.test(error?.message || '')) return en ? 'Unable to reach the sign-in service. Check your connection and try again.' : '暂时无法连接登录服务，请检查网络后重试。'
  return en ? 'Sign-in could not be completed. Please retry or contact the administrator.' : '登录暂时无法完成，请重试或联系管理员检查认证服务。'
}

export async function signInArticleEditor(client, email, password) {
  if (!client) throw new Error('Authentication is not configured')
  // Only normalize the email. Spaces and all other characters in passwords are significant.
  const result = await client.auth.signInWithPassword({ email: email.trim(), password })
  if (result.error) throw result.error
  if (!result.data?.session) throw new Error('Authentication returned no session')
  return result.data.session
}
