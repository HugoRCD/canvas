<script setup lang="ts">
import { toHackingItemRoute, type HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  item: HackingItem
  showCategory?: boolean
}>()

const emit = defineEmits<{
  notify: [item: HackingItem]
}>()

const localePath = useLocalePath()
const { t } = useI18n()

const detailTo = computed(() => localePath(toHackingItemRoute(props.item.category, props.item.slug)))
const visibleStack = computed(() => props.item.stack.slice(0, 4))
const extraStack = computed(() => Math.max(0, props.item.stack.length - visibleStack.value.length))
</script>

<template>
  <SpotlightCard
    as="article"
    from="rgba(255,255,255,0.07)"
    :size="320"
    class="group rounded-2xl border border-slate-800 bg-zinc-950/80 transition-colors duration-300 hover:border-white/20"
  >
    <div class="relative flex h-full flex-col gap-5 p-6 sm:p-7">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span v-if="showCategory">{{ item.category.replace('hacking-', '') }} ·</span>
          <span>{{ item.level }}</span>
        </div>
        <HackingStatusBadge :status="item.status" />
      </div>

      <div class="space-y-3">
        <h3 class="font-newsreader text-2xl italic leading-tight text-white-shadow sm:text-3xl">
          {{ item.title }}
        </h3>
        <p class="text-sm leading-relaxed text-muted">
          {{ item.tagline }}
        </p>
      </div>

      <div class="flex flex-wrap gap-1.5">
        <HackingTechStackBadge
          v-for="tech in visibleStack"
          :key="tech"
          :label="tech"
        />
        <span
          v-if="extraStack"
          class="inline-flex items-center rounded-md border border-white/5 px-2.5 py-1 font-mono text-[11px] text-muted"
        >
          +{{ extraStack }}
        </span>
      </div>

      <div class="mt-auto flex flex-col gap-4 border-t border-white/5 pt-4">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
          <span class="inline-flex items-center gap-1.5">
            <UIcon
              name="lucide:clock"
              class="size-3.5"
            />
            {{ item.duration }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <UIcon
              name="lucide:calendar-days"
              class="size-3.5"
            />
            {{ item.pace }}
          </span>
          <span class="inline-flex items-center gap-1.5 text-white/70">
            <UIcon
              name="lucide:play-circle"
              class="size-3.5"
            />
            {{ item.demo.duration }}
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <NuxtLink
            :to="detailTo"
            class="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
          >
            {{ t('hacking.view_details') }}
            <UIcon
              name="lucide:arrow-right"
              class="size-4"
            />
          </NuxtLink>

          <button
            v-if="item.status === 'Em Breve'"
            type="button"
            class="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted transition hover:text-white"
            @click="emit('notify', item)"
          >
            <UIcon
              name="lucide:bell"
              class="size-4"
            />
            {{ t('hacking.notify_me') }}
          </button>
        </div>
      </div>
    </div>
  </SpotlightCard>
</template>
