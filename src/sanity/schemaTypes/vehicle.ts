import {defineArrayMember, defineField, defineType} from 'sanity'

export const vehicle = defineType({
  name: 'vehicle',
  title: 'Fleet vehicle (Home, Fleet, Booking)',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required().assetRequired()}),
    defineField({name: 'capacity', type: 'string', description: 'e.g. Up to 3 guests', validation: (r) => r.required()}),
    defineField({name: 'badge', title: 'Capacity label colour', type: 'string', options: {list: ['green', 'yellow'], layout: 'radio'}, initialValue: 'green', validation: (r) => r.required()}),
    defineField({name: 'features', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (r) => r.required().min(1)}),
    defineField({name: 'price', title: 'Price per day', type: 'string', description: 'e.g. €60. Shown on the Fleet page and used for the Booking estimate.', validation: (r) => r.custom((v) => !v || /^€\d+$/.test(v) || 'Write it like €60: no spaces, commas or dots')}),
    defineField({name: 'category', title: 'Fleet filter button', type: 'string', options: {list: ['Cars', 'Vans', 'Buses', 'SUV']}}),
    defineField({name: 'bestFor', title: 'Best for', type: 'string', description: 'e.g. Families and groups'}),
    defineField({name: 'guests', title: 'Number of guests', type: 'number'}),
    defineField({name: 'bags', title: 'Number of bags', type: 'number'}),
    defineField({name: 'order', type: 'number', description: 'Lower numbers show first', validation: (r) => r.required()}),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'capacity', media: 'image'}},
})
