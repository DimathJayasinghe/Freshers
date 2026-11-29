import type { CollectionConfig } from 'payload'

import { adminsOnly, nobody } from '../access/roles'

/** Append-only log written by hooks (src/hooks/audit.ts). Readable by admins only. */
export const AuditLog: CollectionConfig = {
  slug: 'audit-log',
  admin: {
    useAsTitle: 'summary',
    defaultColumns: ['createdAt', 'action', 'targetCollection', 'summary', 'user'],
    group: 'Admin',
  },
  defaultSort: '-createdAt',
  access: { read: adminsOnly, create: nobody, update: nobody, delete: nobody },
  fields: [
    {
      name: 'action',
      type: 'select',
      required: true,
      options: ['create', 'update', 'delete', 'login'],
    },
    { name: 'targetCollection', type: 'text', required: true },
    { name: 'docId', type: 'text' },
    { name: 'summary', type: 'text' },
    { name: 'user', type: 'relationship', relationTo: 'users' },
  ],
}
