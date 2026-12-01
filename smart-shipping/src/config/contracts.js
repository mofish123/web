/** @typedef {{id:string,title:string,description:string,image:string,imageAlt:string,to:string,order:number}} SummaryItem */
export function validateSummaryItem(item) {
  const errors = []
  if (!item || typeof item !== 'object') return ['summary item must be an object']
  for (const key of ['id', 'title', 'description', 'image', 'imageAlt', 'to']) if (typeof item[key] !== 'string') errors.push(`${key} must be a string`)
  if (!Number.isFinite(item.order)) errors.push('order must be a finite number')
  if (item.image && !String(item.image).startsWith('/media/')) errors.push('image must be a site path under /media/')
  if (!item.to || !String(item.to).startsWith('/') || String(item.to).startsWith('//') || String(item.to).includes('#')) errors.push('to must be an internal route without hash')
  return errors
}
/** team、about 为单个 SummaryItem 或 null；其余字段为 SummaryItem 数组。 */
export function validateSummary(summary, keys) {
  const errors = []
  for (const key of keys) {
    const value = summary?.[key]
    if (key === 'team' || key === 'about') {
      if (value === undefined) errors.push(`${key} must be a SummaryItem or null`)
      else if (value !== null) validateSummaryItem(value).forEach(error => errors.push(`${key}: ${error}`))
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => validateSummaryItem(item).forEach(error => errors.push(`${key}[${index}]: ${error}`)))
      const ids = value.map(item => item?.id)
      if (new Set(ids).size !== ids.length) errors.push(`${key} contains duplicate ids`)
    } else errors.push(`${key} must be an array`)
  }
  return errors
}
