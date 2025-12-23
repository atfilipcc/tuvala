'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'

export default defineConfig({
  name: 'tuva-photography',
  title: 'Tuva Langhelle Andersen',
  
  projectId: 'p57n4krr',
  dataset: 'tuvala',
  
  basePath: '/studio',
  
  plugins: [
    structureTool(),
    visionTool({ defaultApiVersion: '2024-01-01' }),
  ],
  
  schema: {
    types: schemaTypes,
  },
})
