<script setup lang="ts">
import { useHackingCatalog } from '~/composables/useHackingCatalog'

const { getCategory } = await useHackingCatalog()
const category = getCategory('hacking-career')!

useSeoMeta({
  title: `${category.title} · Hackarandu EdTech`,
  description: category.subtitle,
})
</script>

<template>
  <HackingCategoryView :category="category" />
</template>
