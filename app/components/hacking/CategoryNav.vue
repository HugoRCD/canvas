<script setup lang="ts">
import { toHackingCategoryRoute, type HackingCategory } from '~/composables/useHackingCatalog'

const props = defineProps<{
  categories: HackingCategory[]
}>()

const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()

const links = computed(() => [
  { name: t('hacking.catalog'), to: localePath('/hacking') },
  ...props.categories.map(category => ({
    name: category.title,
    to: localePath(toHackingCategoryRoute(category.slug)),
  })),
])
</script>

<template>
  <nav
    class="flex flex-wrap items-center gap-2"
    aria-label="Hackarandu"
  >
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300"
      :class="route.path === link.to
        ? 'border-white/25 bg-white/10 text-white'
        : 'border-white/10 bg-white/[0.02] text-muted hover:border-white/20 hover:text-white'"
    >
      {{ link.name }}
    </NuxtLink>
  </nav>
</template>
