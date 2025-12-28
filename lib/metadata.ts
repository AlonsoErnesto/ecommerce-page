import type { Metadata } from 'next'

type MetadataParams = {
  title: string
  description?: string
  path?: string
  image?: string
}

export function createMetadata({ title, description, path = '', image = '/og.png' }: MetadataParams): Metadata {
  const url = `http://localhost:3000/${path}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image }],
    },
  }
}
