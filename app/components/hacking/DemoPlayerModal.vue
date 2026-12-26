<script setup lang="ts">
import type { HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  demo: HackingItem['demo']
  status: HackingItem['status']
}>()

const emit = defineEmits<{
  notify: []
}>()

const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()

onKeyStroke('Escape', () => {
  open.value = false
})

function requestAccess() {
  open.value = false
  emit('notify')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      :aria-label="t('hacking.demo')"
      @click.self="open = false"
    >
      <div class="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl shadow-black/60">
        <div class="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/70">
              <UIcon
                name="lucide:play-circle"
                class="size-4 text-emerald-400"
              />
              {{ t('hacking.demo') }}
            </span>
            <span class="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-muted">
              {{ props.demo.duration }}
            </span>
          </div>
          <button
            type="button"
            class="rounded-md p-1 text-muted transition hover:text-white"
            :aria-label="'Fechar'"
            @click="open = false"
          >
            <UIcon
              name="lucide:x"
              class="size-5"
            />
          </button>
        </div>

        <div class="relative flex aspect-video flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_60%)] px-6 text-center">
          <div class="flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/5">
            <UIcon
              name="lucide:play"
              class="size-6 text-white"
            />
          </div>
          <div class="space-y-1">
            <p class="font-mono text-xs uppercase tracking-widest text-muted">
              Hackarandu · Aula aberta
            </p>
            <h3 class="font-newsreader text-2xl italic text-white-shadow sm:text-3xl">
              {{ props.demo.title }}
            </h3>
          </div>
        </div>

        <div class="space-y-5 p-6">
          <p class="text-sm leading-relaxed text-white/80">
            {{ props.demo.summary }}
          </p>

          <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p class="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              {{ t('hacking.demo_lab') }}
            </p>
            <p class="text-sm leading-relaxed text-muted">
              {{ props.demo.lab }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <ULink
              :to="props.demo.repo"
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

            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
              @click="requestAccess"
            >
              <UIcon
                name="lucide:arrow-right"
                class="size-4"
              />
              {{ props.status === 'Disponível' ? t('hacking.request_access') : t('hacking.notify_me') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
