<script setup lang="ts">
import type { HackingCategory } from '~/composables/useHackingCatalog'

defineProps<{
  kicker: string
  title: string
  subtitle: string
  description?: string
  icon?: string
  stats?: HackingCategory['stats']
}>()
</script>

<template>
  <section class="relative overflow-hidden border-b border-white/5 px-4 pb-12 pt-14 sm:pb-16 sm:pt-20">
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,255,255,0.12),transparent_60%)]" />

    <div class="relative mx-auto max-w-5xl space-y-6 text-center">
      <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-muted">
        <UIcon
          v-if="icon"
          :name="icon"
          class="size-3.5 text-white/70"
        />
        {{ kicker }}
      </div>

      <h1 class="font-newsreader text-4xl italic leading-[1.1] text-white-shadow sm:text-6xl">
        {{ title }}
      </h1>

      <p class="mx-auto max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
        {{ subtitle }}
      </p>

      <p
        v-if="description"
        class="mx-auto max-w-3xl text-sm leading-relaxed text-muted"
      >
        {{ description }}
      </p>

      <div
        v-if="stats?.length"
        class="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3 pt-2"
      >
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left"
        >
          <p class="font-mono text-sm font-medium text-white">
            {{ stat.value }}
          </p>
          <p class="font-mono text-[10px] uppercase tracking-wider text-muted">
            {{ stat.label }}
          </p>
        </div>
      </div>

      <div
        v-if="$slots.actions"
        class="flex flex-wrap items-center justify-center gap-3 pt-2"
      >
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>
