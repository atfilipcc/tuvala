import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Create a mock client for build time when env vars are not set
export const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: process.env.NODE_ENV === 'production',
    })
  : createClient({
      projectId: 'placeholder',
      dataset: 'production',
      apiVersion: '2024-01-01',
      useCdn: false,
    })

// Helper to check if Sanity is configured
export const isSanityConfigured = Boolean(projectId)
