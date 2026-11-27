import {defineArrayMember, defineField, defineType} from 'sanity'

export const vehicle = defineType({
  name: 'vehicle',
  title: 'Fleet vehicle (home page)',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required().assetRequired()}),
    defineField({name: 'capacity', type: 'string', description: 'e.g. Up to 3 guests', validation: (r) => r.required()}),
    defineField({name: 'badge', title: 'Capacity label colour', type: 'string', options: {list: ['green', 'yellow'], layout: 'radio'}, initialValue: 'green', validation: (r) => r.required()}),
    defineField({name: 'features', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (r) => r.required().min(1)}),
    defineField({name: 'order', type: 'number', description: 'Lower numbers show first', validation: (r) => r.required()}),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'capacity', media: 'image'}},
})
