import type { CollectionConfig } from 'payload'

import { adminsOnly, anyone } from '../access/roles'
import { auditChange } from '../hooks/audit'
import { slugify } from '../hooks/slug'

/** Committee years, e.g. "2026/27". Exactly one is current. */
export const Terms: CollectionConfig = {
  slug: 'terms',
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'isCurrent', 'startDate', 'endDate'],
    group: 'Team',
    description: 'Add a new term at each AGM and tick "Current". The previous term becomes "past" on the Team page.',
  },
  defaultSort: '-startDate',
  access: { read: anyone, create: adminsOnly, update: adminsOnly, delete: adminsOnly },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.label && !data.slug) data.slug = slugify(String(data.label).replace('/', '-'))
        return data
      },
    ],
    afterChange: [
      async ({ doc, req, context }) => {
        if (doc.isCurrent && !context?.clearingCurrent) {
          await req.payload.update({
            collection: 'terms',
            where: { and: [{ id: { not_equals: doc.id } }, { isCurrent: { equals: true } }] },
            data: { isCurrent: false },
            req,
            overrideAccess: true,
            context: { clearingCurrent: true },
          })
        }
        return doc
      },
      auditChange('terms', (d) => String(d.label)),
    ],
  },
  fields: [
    { name: 'label', type: 'text', required: true, unique: true, admin: { description: 'e.g. 2026/27' } },
    { name: 'slug', type: 'text', unique: true, index: true, admin: { position: 'sidebar', description: 'URL: /team/<slug>' } },
    {
      type: 'row',
      fields: [
        { name: 'startDate', type: 'date' },
        { name: 'endDate', type: 'date' },
      ],
    },
    { name: 'isCurrent', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
