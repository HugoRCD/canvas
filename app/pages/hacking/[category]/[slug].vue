<script setup lang="ts">
import { toHackingCategoryRoute, useHackingCatalog } from '~/composables/useHackingCatalog'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { getCategory, getItem } = await useHackingCatalog()

const categorySlug = `hacking-${String(route.params.category)}`
const category = getCategory(categorySlug)

if (!category)
  throw createError({ statusCode: 404, statusMessage: t('hacking.not_found') })

const item = getItem(categorySlug, String(route.params.slug))

if (!item)
  throw createError({ statusCode: 404, statusMessage: t('hacking.not_found') })

useSeoMeta({
  title: `${item.title} · Hackarandu EdTech`,
  description: item.tagline,
})

const backTo = computed(() => localePath(toHackingCategoryRoute(category.slug)))
const demoOpen = ref(false)
const notifyOpen = ref(false)

function openNotify() {
  notifyOpen.value = true
}
</script>

<template>
  <div class="pb-16">
    <section class="relative overflow-hidden border-b border-white/5 px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,255,255,0.12),transparent_60%)]" />

      <div class="relative mx-auto max-w-5xl space-y-6">
        <NuxtLink
          :to="backTo"
          class="inline-flex items-center gap-2 font-mono text-xs text-muted transition hover:text-white"
        >
          <UIcon
            name="lucide:arrow-left"
            class="size-3.5"
          />
          {{ category.title }} · {{ t('hacking.back_to_hacking') }}
        </NuxtLink>

        <div class="flex flex-wrap items-center gap-3">
          <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            <UIcon
              :name="category.icon"
              class="size-4 text-white/70"
            />
            {{ category.kicker }}
          </span>
          <HackingStatusBadge :status="item.status" />
        </div>

        <h1 class="font-newsreader text-4xl italic leading-[1.1] text-white-shadow sm:text-6xl">
          {{ item.title }}
        </h1>

        <p class="max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
          {{ item.tagline }}
        </p>

        <p class="max-w-3xl text-sm leading-relaxed text-muted">
          {{ item.description }}
        </p>

        <div class="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
            @click="demoOpen = true"
          >
            <UIcon
              name="lucide:play-circle"
              class="size-4"
            />
            {{ t('hacking.watch_demo') }} · {{ item.demo.duration }}
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-md border border-white/10 px-6 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:text-white"
            @click="openNotify"
          >
            <UIcon
              name="lucide:bell"
              class="size-4"
            />
            {{ item.status === 'Disponível' ? t('hacking.request_access') : t('hacking.notify_me') }}
          </button>
        </div>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-10 px-4 pt-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <main class="space-y-12">
        <section class="grid gap-3 sm:grid-cols-2">
          <div
            v-for="meta in [
              { label: t('hacking.level'), value: item.level },
              { label: t('hacking.duration'), value: item.duration },
              { label: t('hacking.pace'), value: item.pace },
              { label: t('hacking.format'), value: item.format },
            ]"
            :key="meta.label"
            class="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <p class="font-mono text-[10px] uppercase tracking-widest text-muted">
              {{ meta.label }}
            </p>
            <p class="mt-1.5 text-sm font-medium text-white/90">
              {{ meta.value }}
            </p>
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.outcomes') }}
          </h2>
          <ul class="space-y-3">
            <li
              v-for="outcome in item.outcomes"
              :key="outcome"
              class="flex items-start gap-3 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:check"
                class="mt-0.5 size-4 shrink-0 text-emerald-400"
              />
              {{ outcome }}
            </li>
          </ul>
        </section>

        <section class="space-y-4">
          <div class="flex flex-wrap items-baseline justify-between gap-3">
            <h2 class="font-newsreader text-3xl italic text-white-shadow">
              {{ t('hacking.modules') }}
            </h2>
            <span class="font-mono text-xs text-muted">{{ item.duration }}</span>
          </div>
          <HackingModuleAccordion :modules="item.modules" />
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.prerequisites') }}
          </h2>
          <ul class="space-y-2.5">
            <li
              v-for="prerequisite in item.prerequisites"
              :key="prerequisite"
              class="flex items-start gap-3 text-sm leading-relaxed text-muted"
            >
              <UIcon
                name="lucide:chevron-right"
                class="mt-0.5 size-4 shrink-0 text-white/50"
              />
              {{ prerequisite }}
            </li>
          </ul>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.stack') }}
          </h2>
          <div class="flex flex-wrap gap-2">
            <HackingTechStackBadge
              v-for="tech in item.stack"
              :key="tech"
              :label="tech"
            />
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.demo') }}
          </h2>
          <SpotlightCard
            from="rgba(255,255,255,0.08)"
            :size="300"
            class="rounded-2xl border border-slate-800 bg-zinc-950/80"
          >
            <div class="relative space-y-4 p-6">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-300">
                  <UIcon
                    name="lucide:play-circle"
                    class="size-4"
                  />
                  {{ item.demo.duration }}
                </span>
                <HackingStatusBadge :status="item.status" />
              </div>

              <h3 class="font-newsreader text-2xl italic text-white-shadow">
                {{ item.demo.title }}
              </h3>
              <p class="text-sm leading-relaxed text-white/80">
                {{ item.demo.summary }}
              </p>

              <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p class="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {{ t('hacking.demo_lab') }}
                </p>
                <p class="text-sm leading-relaxed text-muted">
                  {{ item.demo.lab }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                  @click="demoOpen = true"
                >
                  <UIcon
                    name="lucide:play"
                    class="size-4"
                  />
                  {{ t('hacking.watch_demo') }}
                </button>
                <ULink
                  :to="item.demo.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 font-mono text-xs text-white/70 transition hover:text-white"
                >
                  <UIcon
                    name="lucide:github"
                    class="size-4"
                  />
                  {{ t('hacking.demo_repo') }}
                  <UIcon
                    name="lucide:external-link"
                    class="size-3.5"
                  />
                </ULink>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>

      <aside class="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div class="rounded-2xl border border-white/10 bg-zinc-950/90 p-6">
          <p class="font-mono text-[11px] uppercase tracking-widest text-muted">
            {{ t('hacking.subscription') }}
          </p>
          <h2 class="mt-2 font-newsreader text-2xl italic text-white-shadow">
            {{ t('hacking.plans') }}
          </h2>

          <p class="mt-3 text-sm leading-relaxed text-muted">
            {{ item.access.note }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="plan in item.access.plans"
              :key="plan"
              class="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/80"
            >
              {{ plan }}
            </span>
          </div>

          <p
            v-if="item.access.kitInex"
            class="mt-4 inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300"
          >
            <UIcon
              name="lucide:landmark"
              class="size-3.5"
            />
            {{ t('hacking.kit_inex') }}
          </p>

          <button
            type="button"
            class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            @click="openNotify"
          >
            <UIcon
              name="lucide:arrow-right"
              class="size-4"
            />
            {{ item.status === 'Disponível' ? t('hacking.request_access') : t('hacking.notify_me') }}
          </button>
        </div>

        <NuxtLink
          :to="localePath('/contact')"
          class="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white/80 transition hover:border-white/20 hover:text-white"
        >
          Falar com a equipe Hackarandu
          <UIcon
            name="lucide:arrow-up-right"
            class="size-4"
          />
        </NuxtLink>
      </aside>
    </div>

    <HackingDemoPlayerModal
      v-model:open="demoOpen"
      :demo="item.demo"
      :status="item.status"
      @notify="openNotify"
    />
    <HackingNotifyModal
      v-model:open="notifyOpen"
      :item="item"
    />
  </div>
</template>
