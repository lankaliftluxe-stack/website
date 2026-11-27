import {defineArrayMember, defineField, defineType} from 'sanity'

export const tourPackage = defineType({
  name: 'tourPackage',
  title: 'Tour package (home page)',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required().assetRequired()}),
    defineField({name: 'duration', type: 'string', description: 'e.g. 3 days', validation: (r) => r.required()}),
    defineField({name: 'route', type: 'string', description: 'e.g. Kandy · Nuwara Eliya · Ella', validation: (r) => r.required()}),
    defineField({name: 'highlights', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (r) => r.required().min(1)}),
    defineField({name: 'price', title: 'Price from', type: 'string', description: 'e.g. €290', validation: (r) => r.required()}),
    defineField({name: 'order', type: 'number', description: 'Lower numbers show first', validation: (r) => r.required()}),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
})
