/**
 * The /studio route embeds Sanity Studio.
 * This page is intentionally not wrapped in Header/Footer — Studio provides
 * its own full-screen UI.
 */
'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
