<script setup lang="ts">
import { toHackingCategoryRoute, useHackingCatalog, type HackingItem } from '~/composables/useHackingCatalog'

const { t } = useI18n()
const localePath = useLocalePath()
const { categories, featuredItems } = await useHackingCatalog()

useSeoMeta({
  title: 'Hackarandu EdTech · Formações Práticas em Open Source e Software Livre',
  description: 'Trilhas, carreiras, imersões e cursos ultra rápidos em Open Source e Software Livre para profissionais sêniores. Aulas de demonstração e planos B2C, B2B e B2G.',
})

const demoItem = ref<HackingItem | null>(null)
const demoOpen = ref(false)
const notifyItem = ref<HackingItem | null>(null)
const notifyOpen = ref(false)

function openDemo(item: HackingItem) {
  demoItem.value = item
  demoOpen.value = true
}

function openNotify(item: HackingItem | null) {
  notifyItem.value = item
  notifyOpen.value = true
}
</script>

<template>
  <div class="pb-16">
    <HackingCategoryHero
      :kicker="t('hacking.hub_kicker')"
      :title="t('hacking.hub_title')"
      :subtitle="t('hacking.hub_subtitle')"
    >
      <template #actions>
        <NuxtLink
          :to="localePath('/hacking/tracks')"
          class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
        >
          {{ t('hacking.explore_tracks') }}
          <UIcon
            name="lucide:arrow-right"
            class="size-4"
          />
        </NuxtLink>
        <button
          v-if="featuredItems.length"
          type="button"
          class="inline-flex items-center gap-2 rounded-md border border-white/10 px-6 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:text-white"
          @click="openDemo(featuredItems[0])"
        >
          <UIcon
            name="lucide:play-circle"
            class="size-4"
          />
          {{ t('hacking.watch_demo') }}
        </button>
      </template>
    </HackingCategoryHero>

    <div class="mx-auto max-w-7xl space-y-16 px-4 pt-10">
      <HackingCategoryNav :categories="categories" />

      <section class="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-6 py-7 text-center">
        <p class="font-mono text-[11px] uppercase tracking-widest text-muted">
          {{ t('hacking.proof_title') }}
        </p>
        <p class="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
          {{ t('hacking.proof_subtitle') }}
        </p>
      </section>

      <section class="space-y-6">
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.categories') }}
          </h2>
          <span class="font-mono text-xs text-muted">04</span>
        </div>

        <div class="grid gap-5 md:grid-cols-2">
          <SpotlightCard
            v-for="category in categories"
            :key="category.slug"
            as="article"
            from="rgba(255,255,255,0.07)"
            :size="320"
            class="rounded-2xl border border-slate-800 bg-zinc-950/80 transition-colors duration-300 hover:border-white/20"
          >
            <NuxtLink
              :to="localePath(toHackingCategoryRoute(category.slug))"
              class="relative flex h-full flex-col gap-4 p-6 sm:p-7"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                  <UIcon
                    :name="category.icon"
                    class="size-4 text-white/70"
                  />
                  {{ category.kicker }}
                </span>
                <span class="font-mono text-xs text-muted">{{ category.items.length }} formações</span>
              </div>

              <div class="space-y-2">
                <h3 class="font-newsreader text-3xl italic text-white-shadow">
                  {{ category.title }}
                </h3>
                <p class="text-sm leading-relaxed text-white/75">
                  {{ category.subtitle }}
                </p>
              </div>

              <div class="mt-auto flex flex-wrap gap-2 pt-2">
                <span
                  v-for="stat in category.stats"
                  :key="stat.label"
                  class="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {{ stat.value }} · {{ stat.label }}
                </span>
              </div>

              <span class="inline-flex items-center gap-2 pt-1 text-sm font-medium text-white/90">
                {{ t('hacking.view_details') }}
                <UIcon
                  name="lucide:arrow-up-right"
                  class="size-4"
                />
              </span>
            </NuxtLink>
          </SpotlightCard>
        </div>
      </section>

      <section
        v-if="featuredItems.length"
        class="space-y-6"
      >
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            Em destaque
          </h2>
          <NuxtLink
            :to="localePath('/hacking/tracks')"
            class="font-mono text-xs text-muted transition hover:text-white"
          >
            {{ t('hacking.catalog') }} →
          </NuxtLink>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <HackingCourseCard
            v-for="item in featuredItems"
            :key="item.slug"
            :item="item"
            show-category
            @notify="openNotify"
          />
        </div>
      </section>

      <section class="space-y-6">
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
