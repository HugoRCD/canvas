<script setup lang="ts">
import { Toaster } from 'vue-sonner'
import { en, fr, pt_br } from '@nuxt/ui/locale'

const { locale, localeProperties } = useI18n()

const uiLocales: Record<string, typeof en> = {
  en,
  fr,
  'pt-br': pt_br,
}

const uiLocale = computed(() => uiLocales[locale.value] ?? en)
</script>

<template>
  <Html
    :lang="localeProperties?.language ?? locale"
    class="font-geist text-[var(--ui-text)] transition-colors duration-300 selection:bg-white/60 selection:text-zinc-800"
  >
    <Body>
      <LayoutScrollToTop />
      <NuxtLayout>
        <UApp :locale="uiLocale">
          <NuxtPage />
        </UApp>
      </NuxtLayout>
      <Toaster close-button />
      <DotPattern class="absolute inset-0 -z-10 size-full fill-white/5 [mask-image:radial-gradient(white,transparent_85%)]" />
    </Body>
  </Html>
</template>
