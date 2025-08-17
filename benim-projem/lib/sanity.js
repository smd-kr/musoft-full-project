// lib/sanity.js
import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'pimyhafa', // Sanity dashboard’dan aldığın ID
  dataset: 'production',
  useCdn: true, // hızlı cache için
  apiVersion: '2025-08-17', // bugünün tarihi veya v1
})
