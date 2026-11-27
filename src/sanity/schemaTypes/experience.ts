import {defineField, defineType} from 'sanity'

const text = (name: string, title: string, description: string) =>
  defineField({name, title, description, type: 'string', validation: (r) => r.required()})

export const experience = defineType({
  name: 'experience',
  title: 'Top experience (home page)',
  type: 'document',
  fields: [
    text('title', 'Title', 'e.g. Sigiriya'),
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required().assetRequired()}),
    text('subtitle', 'Subtitle', 'e.g. Ancient Rock Fortress'),
    defineField({name: 'description', type: 'text', rows: 3, validation: (r) => r.required()}),
    text('tags', 'Included', 'e.g. Private driver · Guide · Entry tickets'),
    text('meta', 'Duration', 'e.g. 2 to 3 days'),
    text('price', 'Price from', 'e.g. €120'),
    text('rating', 'Rating', 'e.g. ★ 4.9'),
    defineField({name: 'order', type: 'number', description: 'Lower numbers show first', validation: (r) => r.required()}),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'subtitle', media: 'image'}},
})
