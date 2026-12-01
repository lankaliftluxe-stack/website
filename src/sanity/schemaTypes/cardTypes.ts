import {defineArrayMember, defineField, defineType} from 'sanity'
import {activities, tourFilters} from '../fallback'

const required = (name: string, title: string, description?: string, type: 'string' | 'text' = 'string') =>
  defineField({name, title, description, type, validation: (r) => r.required()})
const photo = defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required().assetRequired()})
const order = defineField({name: 'order', type: 'number', description: 'Lower numbers show first', validation: (r) => r.required()})
const orderings = [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc' as const}]}]

export const review = defineType({
  name: 'review',
  title: 'Guest review (home page)',
  type: 'document',
  fields: [
    required('name', 'Guest name'),
    required('detail', 'Country and trip type', 'e.g. UK, airport transfer'),
    required('text', 'Review', 'Real feedback from this guest', 'text'),
    order,
  ],
  orderings,
  preview: {select: {title: 'name', subtitle: 'detail'}},
})

export const airportRoute = defineType({
  name: 'airportRoute',
  title: 'Route price (Home, Airport Transfers)',
  type: 'document',
  fields: [
    required('title', 'Route', 'e.g. CMB → Kandy'),
    photo,
    required('meta', 'Time and distance', 'e.g. 3 hrs · 115 km'),
    required('price', 'Price', 'e.g. From €60'),
    defineField({name: 'showOnHome', title: 'Show on home page (first 4 ticked)', type: 'boolean'}),
    order,
  ],
  orderings,
  preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
})

export const privateTour = defineType({
  name: 'privateTour',
  title: 'Tour (Private Tours page)',
  type: 'document',
  fields: [
    required('title', 'Title'),
    photo,
    required('duration', 'Duration', 'e.g. 3 days'),
    required('text', 'Description', undefined, 'text'),
    defineField({name: 'tags', title: 'Filter buttons', type: 'array', of: [defineArrayMember({type: 'string'})], options: {list: tourFilters}, validation: (r) => r.required().min(1)}),
    required('price', 'Price from', 'e.g. €290 / person'),
    order,
  ],
  orderings,
  preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
})

export const activity = defineType({
  name: 'activity',
  title: 'Thing to do (Experiences page)',
  type: 'document',
  fields: [
    required('title', 'Title'),
    photo,
    defineField({name: 'icon', type: 'string', options: {list: activities.map((a) => a.icon)}, validation: (r) => r.required()}),
    required('text', 'Description', undefined, 'text'),
    required('duration', 'Duration', 'e.g. 4 to 8 hrs'),
    required('price', 'Price', 'e.g. From €45'),
    order,
  ],
  orderings,
  preview: {select: {title: 'title', subtitle: 'price', media: 'image'}},
})
