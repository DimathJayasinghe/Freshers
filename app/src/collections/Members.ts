import type { CollectionConfig } from 'payload'

import { adminsField, adminsOnly, getUser, isAdmin, userMemberId } from '../access/roles'
import { slugFrom } from '../hooks/slug'

/** Public member profiles (team pages, post authors). Separate from login accounts. */
export const Members: CollectionConfig = {
  slug: 'members',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'status', 'batch', 'publicProfile'],
    group: 'Team',
  },
  access: {
    read: ({ req }) => (getUser(req) ? true : { publicProfile: { equals: true } }),
    create: adminsOnly,
    update: ({ req }) => {
      if (isAdmin(req)) return true
      const memberId = userMemberId(getUser(req))
      return memberId ? { id: { equals: memberId } } : false
    },
    delete: adminsOnly,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('name')] },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Cut-out portrait on a transparent background works best (shown on a cream card).' },
    },
    {
      type: 'row',
      fields: [
        { name: 'batch', type: 'number' },
        { name: 'degree', type: 'select', options: ['CS', 'IS', 'SE', 'Other'] },
      ],
    },
    { name: 'bio', type: 'textarea', localized: true },
    {
      name: 'avenues',
      type: 'relationship',
      relationTo: 'avenues',
      hasMany: true,
    },
    {
      name: 'socials',
      type: 'group',
      fields: [
        { name: 'linkedin', type: 'text' },
        { name: 'instagram', type: 'text' },
        { name: 'website', type: 'text' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'current',
      options: [
        { label: 'Current member', value: 'current' },
        { label: 'Alumni', value: 'alumni' },
      ],
      access: { update: adminsField },
      admin: { position: 'sidebar' },
    },
    {
      name: 'publicProfile',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Show this profile on the public website.' },
    },
  ],
}
