<script setup lang="ts">
import { useHackingCatalog, type HackingCategory, type HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  category: HackingCategory
}>()

const { t } = useI18n()
const { categories } = await useHackingCatalog()

const demoItem = ref<HackingItem | null>(null)
const demoOpen = ref(false)
const notifyItem = ref<HackingItem | null>(null)
const notifyOpen = ref(false)

function openDemo(item: HackingItem) {
  demoItem.value = item
  demoOpen.value = true
}

function openNotify(item: HackingItem) {
  notifyItem.value = item
  notifyOpen.value = true
}
</script>

<template>
  <div class="pb-16">
    <HackingCategoryHero
      :kicker="props.category.kicker"
      :title="props.category.title"
      :subtitle="props.category.subtitle"
      :description="props.category.description"
      :icon="props.category.icon"
      :stats="props.category.stats"
    />

    <div class="mx-auto max-w-7xl space-y-14 px-4 pt-10">
      <HackingCategoryNav :categories="categories" />

      <section class="space-y-6">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.catalog') }}
          </h2>
          <span class="font-mono text-xs text-muted">{{ props.category.items.length }} formações</span>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <HackingCourseCard
            v-for="item in props.category.items"
            :key="item.slug"
            :item="item"
            @notify="openNotify"
          />
        </div>
      </section>

      <section class="space-y-5">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.demo') }}
          </h2>
          <p class="font-mono text-xs text-muted">
            {{ t('hacking.watch_demo') }}
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <button
            v-for="item in props.category.items"
            :key="item.slug"
            type="button"
            class="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition hover:border-white/25 hover:bg-white/[0.06]"
            @click="openDemo(item)"
          >
            <span class="flex items-center gap-3">
              <UIcon
                name="lucide:play-circle"
                class="size-5 shrink-0 text-emerald-400"
              />
              <span class="space-y-0.5">
                <span class="block text-sm font-medium text-white/90">{{ item.demo.title }}</span>
                <span class="block font-mono text-[11px] text-muted">{{ item.title }}</span>
              </span>
            </span>
            <span class="shrink-0 font-mono text-xs text-muted">{{ item.demo.duration }}</span>
          </button>
        </div>
      </section>

      <section class="space-y-5">
        <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
          {{ t('hacking.plans_title') }}
        </h2>
        <div class="grid gap-4 md:grid-cols-3">
          <HackingPricingCard plan="B2C" />
          <HackingPricingCard plan="B2B" />
          <HackingPricingCard plan="B2G" />
        </div>
      </section>
    </div>

    <HackingDemoPlayerModal
      v-if="demoItem"
      v-model:open="demoOpen"
      :demo="demoItem.demo"
      :status="demoItem.status"
      @notify="openNotify(demoItem)"
    />
    <HackingNotifyModal
      v-model:open="notifyOpen"
      :item="notifyItem"
    />
  </div>
</template>
