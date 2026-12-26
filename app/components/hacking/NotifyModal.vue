<script setup lang="ts">
import type { HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  item: HackingItem | null
}>()

const open = defineModel<boolean>('open', { default: false })
const { t } = useI18n()

const name = ref('')
const email = ref('')
const emailError = ref('')

onKeyStroke('Escape', () => {
  open.value = false
})

watch(() => props.item, (item) => {
  if (item) {
    name.value = ''
    email.value = ''
    emailError.value = ''
  }
})

function submit() {
  if (!email.value.includes('@')) {
    emailError.value = t('contact.validation.email_invalid')
    return
  }

  emailError.value = ''
  toast.success(t('hacking.notify_success'))
  open.value = false
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && item"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      :aria-label="t('hacking.notify_title')"
      @click.self="open = false"
    >
      <div class="relative w-full max-w-md rounded-2xl border border-white/15 bg-zinc-950 p-6 shadow-2xl shadow-black/60">
        <div class="mb-5 flex items-start justify-between gap-4">
          <div class="space-y-2">
            <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              <UIcon
                name="lucide:bell"
                class="size-3.5"
              />
              Hackarandu
            </span>
            <h3 class="font-newsreader text-2xl italic text-white-shadow">
              {{ t('hacking.notify_title') }}
            </h3>
            <p class="text-sm text-white/80">
              {{ item.title }}
            </p>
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

        <p class="mb-5 text-sm leading-relaxed text-muted">
          {{ t('hacking.notify_description') }}
        </p>

        <form
          class="space-y-4"
          @submit.prevent="submit"
        >
          <label class="block space-y-1.5">
            <span class="font-mono text-xs text-muted">{{ t('hacking.notify_name') }}</span>
            <input
              v-model="name"
              type="text"
              required
              :placeholder="t('hacking.notify_name')"
              class="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-muted/60 focus:border-white/30"
            >
          </label>

          <label class="block space-y-1.5">
            <span class="font-mono text-xs text-muted">{{ t('hacking.notify_email') }}</span>
            <input
              v-model="email"
              type="email"
              required
              :placeholder="t('hacking.notify_email')"
              class="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-muted/60 focus:border-white/30"
            >
            <span
              v-if="emailError"
              class="text-xs text-red-400"
            >{{ emailError }}</span>
          </label>

          <button
            type="submit"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
          >
            <UIcon
              name="lucide:send"
              class="size-4"
            />
            {{ t('hacking.notify_submit') }}
          </button>
        </form>
      </div>
    </div>
  </Teleport>
</template>
