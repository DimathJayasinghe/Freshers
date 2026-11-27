import type { CollectionConfig } from 'payload'

import { adminsOnly, anyone } from '../access/roles'
import { slugFrom } from '../hooks/slug'

/** Coverage categories (Freshers, UCSC Events, Club Events, Sports, Stage Events, Live Broadcast, Milestones). */
export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'name', defaultColumns: ['order', 'name', 'slug'], group: 'Content' },
  defaultSort: 'order',
  access: { read: anyone, create: adminsOnly, update: adminsOnly, delete: adminsOnly },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('name')] },
    },
    { name: 'order', type: 'number', defaultValue: 99, admin: { position: 'sidebar' } },
  ],
}
