import type { CollectionConfig } from 'payload'

import { adminsOnly, anyone } from '../access/roles'
import { auditChange } from '../hooks/audit'

/**
 * Who held which role in which term. Powers /team, /team/[term], "Past heads" on avenue
 * pages and the presidents list.
 */
export const Appointments: CollectionConfig = {
  slug: 'appointments',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['term', 'group', 'title', 'avenue', 'member'],
    group: 'Team',
  },
  defaultSort: 'order',
  access: { read: anyone, create: adminsOnly, update: adminsOnly, delete: adminsOnly },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.group === 'avenueHead' && !data.title) data.title = 'Avenue Head'
        return data
      },
    ],
    afterChange: [auditChange('appointments', (d) => String(d.title))],
  },
  fields: [
    { name: 'term', type: 'relationship', relationTo: 'terms', required: true, index: true },
    { name: 'member', type: 'relationship', relationTo: 'members', required: true },
    {
      name: 'group',
      type: 'select',
      required: true,
      defaultValue: 'avenueHead',
      options: [
        { label: 'Executive committee', value: 'executive' },
        { label: 'Avenue head', value: 'avenueHead' },
      ],
    },
    { name: 'title', type: 'text', admin: { description: 'e.g. President, Vice President, Secretary, Treasurer' } },
    {
      name: 'avenue',
      type: 'relationship',
      relationTo: 'avenues',
      index: true,
      admin: { condition: (data) => data?.group === 'avenueHead' },
      validate: (value: unknown, { siblingData }: { siblingData: { group?: string } }) =>
        siblingData?.group === 'avenueHead' && !value ? 'Pick the avenue this person heads.' : true,
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
