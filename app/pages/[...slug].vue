<script setup lang="ts">
import type { Collections } from '@nuxt/content'
import { withLeadingSlash } from 'ufo'

const route = useRoute()
const { locale, localeProperties, t } = useI18n()

const path = computed(() => withLeadingSlash(route.path))
const collection = computed(() => `content_${locale.value.replace('-', '_')}` as keyof Collections)

const { data: page } = await useAsyncData(() => path.value, async () =>
  await queryCollection(collection.value).path(path.value).first() as Collections['content_en'] | Collections['content_fr'] | Collections['content_pt_br'],
)

if (!page.value)
  throw createError({ statusCode: 404, statusMessage: t('global.page_not_found') })

const { profile } = useAppConfig()

const { copy } = useClipboard()

defineShortcuts({
  meta_o: {
    usingInput: true,
    handler: () => {
      copy(profile.email!)
      toast.success(t('global.email_copied'))
    },
  },
})
</script>

<template>
  <div v-if="page">
    <FolioMeta
      :page
      :is-writing="route.path.includes('/articles/')"
    />
    <ContentRenderer
      :dir="localeProperties?.dir ?? 'ltr'"
      :value="page"
    />
  </div>
</template>
