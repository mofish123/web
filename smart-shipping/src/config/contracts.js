/** @typedef {{id:string,title:string,description:string,image:string,imageAlt:string,to:string,order:number}} SummaryItem */
export function validateSummaryItem(item) {
  const errors = []
  if (!item || typeof item !== 'object') return ['summary item must be an object']
  for (const key of ['id', 'title', 'description', 'image', 'imageAlt', 'to']) if (typeof item[key] !== 'string') errors.push(`${key} must be a string`)
  if (!Number.isFinite(item.order)) errors.push('order must be a finite number')
  if (item.to && (!item.to.startsWith('/') || item.to.startsWith('//') || item.to.includes('#'))) errors.push('to must be an internal route without hash')
  return errors
}
export function validateSummary(summary, keys) {
  const errors = []
  for (const key of keys) {
    const value = summary?.[key]
    if (Array.isArray(value)) value.forEach((item, index) => validateSummaryItem(item).forEach(error => errors.push(`${key}[${index}]: ${error}`)))
    else if (value !== null) errors.push(`${key} must be an array or null`)
  }
  return errors
}
