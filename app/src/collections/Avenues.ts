import type { CollectionConfig } from 'payload'

import {
  adminsField,
  adminsOnly,
  anyone,
  getUser,
  hasRole,
  isAdmin,
  superadminOnly,
  userAvenueIds,
} from '../access/roles'
import { auditChange } from '../hooks/audit'
import { slugFrom } from '../hooks/slug'

export const AVENUE_ICONS = [
  { label: 'News & Content', value: 'news' },
  { label: 'Photography', value: 'photography' },
  { label: 'Designing', value: 'designing' },
  { label: 'Post Production', value: 'postproduction' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Web', value: 'web' },
  { label: 'Announcing', value: 'announcing' },
  { label: 'Events', value: 'events' },
  { label: 'Videography', value: 'videography' },
  { label: 'Generic (star)', value: 'generic' },
]

/**
 * Avenues are managed here (docs/04 §6.1). Adding one automatically gives it a page at
 * /avenues/[slug], a place in the Avenues dropdown, the homepage grid and the Team page.
 * Archive instead of deleting so past heads stay in the history.
 */
export const Avenues: CollectionConfig = {
  slug: 'avenues',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['order', 'name', 'status', 'slug'],
    group: 'Team',
    description: 'The nine avenues of Pahasara. Avenue heads can edit their own avenue.',
  },
  defaultSort: 'order',
  access: {
    read: anyone,
    create: adminsOnly,
    update: ({ req }) => {
      if (isAdmin(req)) return true
      if (hasRole(req, 'avenueHead')) {
        const ids = userAvenueIds(getUser(req))
        return ids.length ? { id: { in: ids } } : false
      }
      return false
    },
    delete: superadminOnly,
  },
  hooks: {
    afterChange: [auditChange('avenues', (d) => String(d.name))],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Page content',
          fields: [
            { name: 'name', type: 'text', required: true, localized: true },
            { name: 'tagline', type: 'text', localized: true, admin: { description: 'e.g. "Every moment, framed."' } },
            {
              name: 'oneLiner',
              type: 'text',
              localized: true,
              admin: { description: 'Shown in the Avenues dropdown and homepage cards.' },
            },
            { name: 'about', type: 'richText', localized: true },
            {
              name: 'activities',
              label: 'What we do',
              type: 'array',
              maxRows: 8,
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'body', type: 'textarea', localized: true },
              ],
            },
            {
              name: 'skills',
              label: "Skills you'll build",
              type: 'array',
              maxRows: 10,
              fields: [{ name: 'skill', type: 'text', required: true, localized: true }],
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media' },
            {
              name: 'service',
              label: 'Service call-to-action',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', localized: true, admin: { description: 'e.g. "Need photographers for your event?"' } },
                { name: 'body', type: 'textarea', localized: true },
                { name: 'ctaLabel', type: 'text', localized: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      access: { update: adminsField },
      admin: { position: 'sidebar', description: 'URL: /avenues/<slug>' },
      hooks: { beforeValidate: [slugFrom('name')] },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 99,
      access: { update: adminsField },
      admin: { position: 'sidebar', description: 'Position in menus and grids (1 = first).' },
    },
    {
      name: 'icon',
      type: 'select',
      defaultValue: 'generic',
      options: AVENUE_ICONS,
      admin: { position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Archived (hidden from menus, history kept)', value: 'archived' },
      ],
      access: { update: adminsField },
      admin: { position: 'sidebar' },
    },
  ],
}
