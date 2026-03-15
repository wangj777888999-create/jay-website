import { useHead, useRuntimeConfig } from '#imports'

type MetaOptions = {
  title: string
  description: string
}

export const useSiteMeta = (options: MetaOptions) => {
  const config = useRuntimeConfig()

  useHead({
    title: options.title,
    meta: [
      {
        name: 'description',
        content: options.description
      },
      {
        property: 'og:title',
        content: `${options.title} · ${config.public.siteName}`
      },
      {
        property: 'og:description',
        content: options.description
      }
    ]
  })
}

