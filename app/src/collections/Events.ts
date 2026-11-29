import { APIError, type CollectionConfig } from 'payload'

import { adminsOnly, canApprove, getUser, loggedIn, publishedOrLoggedIn } from '../access/roles'
import { auditChange, auditDelete } from '../hooks/audit'
import { slugFrom } from '../hooks/slug'

/** Event coverage: one page per covered event, with a curated album and videos. */
export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', '_status'],
    group: 'Content',
    description: 'Every covered event gets a page within 72 hours. Members can draft; an avenue head publishes.',
  },
  defaultSort: '-date',
  versions: { drafts: true, maxPerDoc: 30 },
  access: {
    read: publishedOrLoggedIn,
    create: loggedIn,
    update: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      return canApprove(req) ? true : { createdBy: { equals: user.id } }
    },
    delete: adminsOnly,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (req.user && data._status === 'published' && !canApprove(req)) {
          throw new APIError('Only an avenue head can publish event coverage. Save a draft instead.', 403, null, true)
        }
        if (operation === 'create' && req.user && !data.createdBy) data.createdBy = Number(req.user.id)
        return data
      },
    ],
    afterChange: [auditChange('events', (d) => String(d.title))],
    afterDelete: [auditDelete('events')],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
        { name: 'venue', type: 'text' },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'cover', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'gallery',
      label: 'Curated album (best 20–60 photos)',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    { name: 'fullAlbumUrl', label: 'Full album link (Drive / Facebook)', type: 'text' },
    {
      name: 'videos',
      type: 'array',
      fields: [
        { name: 'youtubeId', type: 'text', required: true, admin: { description: 'The part after watch?v=' } },
        { name: 'title', type: 'text' },
      ],
    },
    { name: 'story', type: 'richText', localized: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('title')] },
    },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { position: 'sidebar' } },
    {
      name: 'avenues',
      type: 'relationship',
      relationTo: 'avenues',
      hasMany: true,
      admin: { position: 'sidebar', description: 'Shows this event as featured work on these avenue pages.' },
    },
    {
      name: 'crew',
      type: 'relationship',
      relationTo: 'members',
      hasMany: true,
      admin: { position: 'sidebar', description: 'Internal record of who covered it. Not shown on the public site.' },
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}
