<script setup lang="ts">
import type { Collections } from '@nuxt/content'

useScriptPlausibleAnalytics({
  domain: 'canvas.hrcd.fr',
  scriptInput: {
    src: 'https://analytics.hrcd.fr/js/script.js',
  },
})

const { page, isWriting } = defineProps<{
  page: Collections['content_en'] | Collections['content_fr'] | Collections['content_pt_br']
  isWriting: boolean
}>()

const route = useRoute()
const { t } = useI18n()
const { link, seo, profile } = useAppConfig()

const siteTitle = computed(() => t('global.seo_title'))
const siteDescription = computed(() => t('global.app_description'))

const pageSEO = computed(() => ({
  title: isWriting ? page?.title : page?.title || siteTitle.value,
  description: isWriting ? page?.description : page?.description || siteDescription.value,
}))

const getTitleTemplate = (title: string | undefined) => {
  if (['/', '/en', '/fr'].includes(route.path)) return title || `${siteTitle.value}`
  if (isWriting) return title
  return `${title} | ${siteTitle.value}`
}

useSeoMeta({
  ogSiteName: siteTitle.value,
  ogTitle: pageSEO.value.title,
  ogDescription: pageSEO.value.description,
  ogType: isWriting ? 'article' : 'website',
  ogUrl: seo.url,
  author: profile.name,
  title: pageSEO.value.title,
  description: pageSEO.value.description,
  twitterTitle: pageSEO.value.title,
  twitterDescription: pageSEO.value.description,
  twitterCard: 'summary_large_image',
})

useHead({
  title: pageSEO.value.title,
  titleTemplate: getTitleTemplate,
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { name: 'charset', content: 'utf-8' },
    { name: 'robots', content: 'index, follow' },
    { name: 'color-scheme', content: 'light dark' },
  ],
  link,
})

defineOgImage({ url: 'https://canvas.hrcd.fr/og.png', width: 1200, height: 630, alt: 'Home image' })
</script>

<template>
  <slot />
</template>
