import { defineCollection } from '@nuxt/content'
import { asSeoCollection } from '@nuxtjs/seo/content'
import { z } from 'zod'

const commonContentSchema = z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty(),
  date: z.string().nonempty(),
})

const commonArticleSchema = z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty(),
  date: z.string().nonempty(),
  image: z.string().url(),
  readingTime: z.string().nonempty(),
  tags: z.array(z.string().nonempty()),
})

const commonProjectSchema = z.object({
  name: z.string().nonempty(),
  image: z.string().url(),
  link: z.string().url(),
  release: z.string().nonempty(),
  date: z.string().nonempty(),
  featured: z.boolean().optional(),
})

const hackingCategorySlugs = ['hacking-tracks', 'hacking-career', 'hacking-camp', 'hacking-f1'] as const

const commonHackingItemSchema = z.object({
  slug: z.string().nonempty(),
  category: z.enum(hackingCategorySlugs),
  title: z.string().nonempty(),
  tagline: z.string().nonempty(),
  description: z.string().nonempty(),
  level: z.string().nonempty(),
  duration: z.string().nonempty(),
  pace: z.string().nonempty(),
  format: z.string().nonempty(),
  status: z.enum(['Disponível', 'Em Breve']),
  stack: z.array(z.string().nonempty()),
  prerequisites: z.array(z.string().nonempty()),
  outcomes: z.array(z.string().nonempty()),
  modules: z.array(
    z.object({
      title: z.string().nonempty(),
      hours: z.string().nonempty(),
      summary: z.string().nonempty(),
    }),
  ),
  demo: z.object({
    title: z.string().nonempty(),
    duration: z.string().nonempty(),
    summary: z.string().nonempty(),
    lab: z.string().nonempty(),
    repo: z.string().url(),
  }),
  access: z.object({
    plans: z.array(z.enum(['B2C', 'B2B', 'B2G'])),
    note: z.string().nonempty(),
    kitInex: z.boolean().optional(),
  }),
  featured: z.boolean().optional(),
})

const commonHackingSchema = z.object({
  slug: z.enum(hackingCategorySlugs),
  title: z.string().nonempty(),
  kicker: z.string().nonempty(),
  subtitle: z.string().nonempty(),
  description: z.string().nonempty(),
  icon: z.string().nonempty(),
  stats: z.array(
    z.object({
      label: z.string().nonempty(),
      value: z.string().nonempty(),
    }),
  ),
  items: z.array(commonHackingItemSchema),
})

const commonFaqSchema = z.object({
  title: z.string().nonempty(),
  subtitle: z.string().nonempty(),
  faqQuestions: z.array(
    z.object({
      title: z.string().nonempty(),
      questions: z.array(
        z.object({
          label: z.string().nonempty(),
          content: z.string().nonempty(),
        }),
      ),
    }),
  ),
})

export const collections = {
  content_en: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'en/**/*.md',
        exclude: ['en/articles/*.md'],
        prefix: '/en',
      },
      schema: commonContentSchema,
    }),
  ),
  content_fr: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'fr/**/*.md',
        exclude: ['fr/articles/*.md'],
        prefix: '/fr',
      },
      schema: commonContentSchema,
    }),
  ),
  content_pt_br: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'pt-br/**/*.md',
        exclude: ['pt-br/articles/*.md'],
        prefix: '',
      },
      schema: commonContentSchema,
    }),
  ),
  articles_en: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'en/articles/*.md',
        prefix: '/en/articles',
      },
      schema: commonArticleSchema,
    }),
  ),
  articles_fr: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'fr/articles/*.md',
        prefix: '/fr/articles',
      },
      schema: commonArticleSchema,
    }),
  ),
  articles_pt_br: defineCollection(
    asSeoCollection({
      type: 'page',
      source: {
        include: 'pt-br/articles/*.md',
        prefix: '/articles',
      },
      schema: commonArticleSchema,
    }),
  ),
  projects_en: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'en/projects/*.json',
      schema: commonProjectSchema,
    }),
  ),
  projects_fr: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'fr/projects/*.json',
      schema: commonProjectSchema,
    }),
  ),
  projects_pt_br: defineCollection(
    asSeoCollection({
      type: 'data',
      source: 'pt-br/projects/*.json',
      schema: commonProjectSchema,
    }),
  ),
  stack: defineCollection({
    type: 'data',
    source: 'stack.json',
    schema: z.object({
      items: z.array(
        z.object({
          name: z.string().nonempty(),
          link: z.string().url(),
          icon: z.string().nonempty(),
        }),
      ),
    }),
  }),
  faq_en: defineCollection({
    type: 'data',
    source: 'en/faq.json',
    schema: commonFaqSchema,
  }),
  faq_fr: defineCollection({
    type: 'data',
    source: 'fr/faq.json',
    schema: commonFaqSchema,
  }),
  faq_pt_br: defineCollection({
    type: 'data',
    source: 'pt-br/faq.json',
    schema: commonFaqSchema,
  }),
  hacking_catalog: defineCollection({
    type: 'data',
    source: 'hacking/*.json',
    schema: commonHackingSchema,
  }),
}
