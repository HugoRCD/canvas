<script setup lang="ts">
const props = defineProps<{
  status: 'Disponível' | 'Em Breve'
}>()

const { t } = useI18n()

const label = computed(() => props.status === 'Disponível' ? t('hacking.available') : t('hacking.coming_soon'))
</script>

<template>
  <span
    class="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
    :class="status === 'Disponível'
      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
      : 'border-amber-400/30 bg-amber-400/10 text-amber-300'"
  >
    <span
      class="size-1.5 rounded-full"
      :class="status === 'Disponível' ? 'bg-emerald-400' : 'bg-amber-400'"
    />
    {{ label }}
  </span>
</template>
