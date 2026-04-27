import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const client = createClient({
  projectId: projectId || 'placeholder',
  dataset,
  apiVersion: '2024-01-01',
  // Use the CDN for reads; set to false if you need fresh data on every request
  useCdn: process.env.NODE_ENV === 'production',
})

const builder = imageUrlBuilder(client)

/**
 * Convenience wrapper for Sanity image URL building.
 * Usage: urlFor(image).width(800).url()
 */
export function urlFor(source) {
  return builder.image(source)
}

/**
 * Returns false when the Sanity project ID hasn't been configured.
 * Queries short-circuit and return null/[] when this is false so the
 * build succeeds without credentials set.
 */
export function isSanityConfigured() {
  return Boolean(projectId)
}
