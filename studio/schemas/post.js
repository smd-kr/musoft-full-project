import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Başlık', type: 'string' }),
    defineField({ name: 'slug', title: 'URL', type: 'slug', options: { source: 'title', maxLength: 96 } }),
    defineField({ name: 'content', title: 'İçerik', type: 'text' }),
    defineField({ name: 'publishedAt', title: 'Yayın Tarihi', type: 'datetime' })
  ]
})
