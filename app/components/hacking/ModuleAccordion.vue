<script setup lang="ts">
import type { HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  modules: HackingItem['modules']
}>()

const items = computed(() =>
  props.modules.map((module, index) => ({
    label: `${String(index + 1).padStart(2, '0')} · ${module.title}`,
    content: module.summary,
    hours: module.hours,
  })),
)
</script>

<template>
  <UAccordion
    :unmount-on-hide="false"
    trailing-icon="lucide:plus"
    :items="items"
    :ui="{
      item: 'mb-2 group px-4 transform-gpu rounded-xl border border-white/10 bg-white/5 transition duration-500 will-change-transform hover:bg-white/[0.075]',
      trailingIcon: 'group-data-[state=closed]:rotate-0 group-data-[state=open]:rotate-135',
    }"
  >
    <template #body="{ item }">
      <div class="flex flex-col gap-2 pb-3 sm:flex-row sm:items-baseline sm:gap-4">
        <span class="font-mono text-xs text-white/70">{{ (item as { hours: string }).hours }}</span>
        <p class="text-sm leading-relaxed text-muted">
          {{ item.content }}
        </p>
      </div>
    </template>
  </UAccordion>
</template>
