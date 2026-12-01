import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/**
 * 分类筛选状态放在地址参数 ?category= 中，刷新、返回和外部链接都能保留。
 * 参数可以是分类 id，也可以是分类名称；无法识别时显示全部。
 */
export function useCategoryFilter(items, categories) {
  const route = useRoute()
  const router = useRouter()
  const selected = computed(() => {
    const value = String(route.query.category ?? '')
    return categories.find(item => item.id === value || item.label === value)?.id ?? 'all'
  })
  const visible = computed(() => selected.value === 'all' ? items : items.filter(item => item.categoryId === selected.value))
  const select = id => router.replace({ query: id === 'all' ? {} : { category: id } })
  return { selected, visible, select }
}
