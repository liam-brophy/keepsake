import { client, isSanityConfigured } from './client'
import { siteSettings as fixtureSiteSettings } from '../fixtures/siteSettings'
import { products as fixtureProducts } from '../fixtures/products'
import { portfolioPieces as fixturePortfolioPieces } from '../fixtures/portfolioPieces'

// ─── Site Settings ────────────────────────────────────────────────────────

export async function getSiteSettings() {
  if (!isSanityConfigured()) return fixtureSiteSettings
  return client.fetch(
    `*[_type == "siteSettings"][0]{
      siteTitle,
      tagline,
      heroText,
      introText,
      contactEmail,
      socialLinks[]{ label, url }
    }`,
    {},
    { next: { tags: ['siteSettings'] } }
  )
}

// ─── Products ─────────────────────────────────────────────────────────────

export async function getAllProducts() {
  if (!isSanityConfigured()) return fixtureProducts
  return client.fetch(
    `*[_type == "product"] | order(_createdAt desc) {
      _id,
      title,
      slug,
      price,
      inStock,
      category,
      "images": images[]{ asset, alt }
    }`,
    {},
    { next: { tags: ['product'] } }
  )
}

export async function getFeaturedProducts(limit = 6) {
  if (!isSanityConfigured()) {
    return fixtureProducts.filter((p) => p.inStock).slice(0, limit)
  }
  return client.fetch(
    `*[_type == "product" && inStock == true] | order(_createdAt desc) [0...$limit] {
      _id,
      title,
      slug,
      price,
      inStock,
      "images": images[]{ asset, alt }
    }`,
    { limit },
    { next: { tags: ['product'] } }
  )
}

export async function getProductBySlug(slug) {
  if (!isSanityConfigured()) {
    return fixtureProducts.find((p) => p.slug.current === slug) ?? null
  }
  return client.fetch(
    `*[_type == "product" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      description,
      price,
      inStock,
      category,
      "images": images[]{ asset, alt }
    }`,
    { slug },
    { next: { tags: [`product:${slug}`] } }
  )
}

// ─── Portfolio ────────────────────────────────────────────────────────────

export async function getAllPortfolioPieces() {
  if (!isSanityConfigured()) return fixturePortfolioPieces
  return client.fetch(
    `*[_type == "portfolioPiece"] | order(date desc) {
      _id,
      title,
      slug,
      tags,
      date,
      "images": images[]{ asset, alt }
    }`,
    {},
    { next: { tags: ['portfolioPiece'] } }
  )
}

export async function getPortfolioPieceBySlug(slug) {
  if (!isSanityConfigured()) {
    return fixturePortfolioPieces.find((p) => p.slug.current === slug) ?? null
  }
  return client.fetch(
    `*[_type == "portfolioPiece" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      description,
      tags,
      date,
      "images": images[]{ asset, alt }
    }`,
    { slug },
    { next: { tags: [`portfolioPiece:${slug}`] } }
  )
}
