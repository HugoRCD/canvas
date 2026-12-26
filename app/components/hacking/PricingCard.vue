<script setup lang="ts">
const props = defineProps<{
  plan: 'B2C' | 'B2B' | 'B2G'
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const key = computed(() => props.plan.toLowerCase())
</script>

<template>
  <div class="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-zinc-950/80 p-6">
    <div class="flex items-center justify-between gap-3">
      <span class="font-mono text-xs uppercase tracking-widest text-white/80">
        {{ t(`hacking.plans_${key}`) }}
      </span>
      <span
        v-if="plan === 'B2G'"
        class="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
      >
        {{ t('hacking.kit_inex') }}
      </span>
    </div>

    <p class="text-sm leading-relaxed text-muted">
      {{ t(`hacking.plans_${key}_desc`) }}
    </p>

    <NuxtLink
      :to="localePath('/contact')"
      class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-white/90 transition hover:text-white"
    >
      {{ t('hacking.request_access') }}
      <UIcon
        name="lucide:arrow-up-right"
        class="size-4"
      />
    </NuxtLink>
  </div>
</template>
