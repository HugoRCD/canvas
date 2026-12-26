import type { Collections } from '@nuxt/content'

export type HackingCategorySlug = 'hacking-tracks' | 'hacking-career' | 'hacking-camp' | 'hacking-f1'
export type HackingCategory = Collections['hacking_catalog']
export type HackingItem = HackingCategory['items'][number]

const categoryOrder: HackingCategorySlug[] = ['hacking-tracks', 'hacking-career', 'hacking-camp', 'hacking-f1']

export function toHackingCategoryRoute(slug: string) {
  return `/hacking/${slug.replace(/^hacking-/, '')}`
}

export function toHackingItemRoute(category: string, slug: string) {
  return `${toHackingCategoryRoute(category)}/${slug}`
}

export async function useHackingCatalog() {
  const { data: rawCategories } = await useAsyncData('hacking-catalog', () =>
    queryCollection('hacking_catalog').all() as Promise<HackingCategory[]>,
  )

  const categories = computed(() =>
    [...(rawCategories.value ?? [])].sort(
      (a, b) => categoryOrder.indexOf(a.slug) - categoryOrder.indexOf(b.slug),
    ),
  )

  const items = computed(() => categories.value.flatMap(category => category.items))
  const featuredItems = computed(() => items.value.filter(item => item.featured))

  const getCategory = (slug: string) => categories.value.find(category => category.slug === slug)
  const getItem = (category: string, slug: string) => getCategory(category)?.items.find(item => item.slug === slug)

  return {
    categories,
    items,
    featuredItems,
    getCategory,
    getItem,
  }
}
