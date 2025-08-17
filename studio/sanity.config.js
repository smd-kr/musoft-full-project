import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schema } from './schemas/schema'

export default defineConfig({
  name: 'default',
  title: 'My Studio',
  projectId: 'pimyhafa',
  dataset: 'production',
  plugins: [deskTool()],
  schema
})
