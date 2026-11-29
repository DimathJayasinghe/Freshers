import { APIError, type CollectionConfig } from 'payload'

import {
  adminsField,
  adminsOnly,
  getUser,
  hasRole,
  isAdmin,
  ROLE_OPTIONS,
  superadminOnly,
} from '../access/roles'
import { env } from '../env'
import { auditChange, auditLogin } from '../hooks/audit'
import { isAllowedEmail, parseStudentEmail } from '../lib/studentEmail'

/**
 * CMS accounts. One per person, never shared (docs/04 §3).
 * - Only UCSC email domains (ALLOWED_EMAIL_DOMAINS).
 * - No self sign-up: an admin creates the account, Payload emails a verification link.
 * - Deactivate (active = false) instead of deleting, so authorship is kept.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role', 'active'],
    group: 'Admin',
    description: 'CMS accounts. Create one per member; they get an email to set their password.',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    tokenExpiration: 7 * 24 * 60 * 60,
    verify: true,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    admin: ({ req }) => Boolean(getUser(req)),
    create: adminsOnly,
    read: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      return isAdmin(req) ? true : { id: { equals: user.id } }
    },
    update: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      return isAdmin(req) ? true : { id: { equals: user.id } }
    },
    delete: superadminOnly,
    unlock: adminsOnly,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.email && !isAllowedEmail(data.email, env.allowedDomains)) {
          throw new APIError(
            `Only UCSC email addresses can have accounts (${env.allowedDomains.join(', ')}).`,
            400,
            null,
            true,
          )
        }
        return data
      },
    ],
    beforeChange: [
      ({ data, originalDoc, req }) => {
        // Seed scripts / system calls run without a user.
        if (req.user) {
          const editingSuperadmin = originalDoc?.role === 'superadmin' || data.role === 'superadmin'
          if (editingSuperadmin && !hasRole(req, 'superadmin')) {
            throw new APIError('Only a superadmin can create or change superadmin accounts.', 403, null, true)
          }
        }
        const info = parseStudentEmail(data.email ?? originalDoc?.email)
        if (info) {
          data.batch = info.batch
          data.degree = info.degree
        }
        return data
      },
    ],
    beforeLogin: [
      ({ user }) => {
        if (user.active === false) {
          throw new APIError('This account has been deactivated. Contact a Pahasara admin.', 403, null, true)
        }
        return user
      },
    ],
    afterLogin: [auditLogin],
    afterChange: [auditChange('users', (d) => `${d.email} · ${d.role}${d.active === false ? ' · inactive' : ''}`)],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'member',
      options: ROLE_OPTIONS,
      access: { create: adminsField, update: adminsField },
      admin: { position: 'sidebar' },
    },
    {
      name: 'avenues',
      label: 'Avenues they lead',
      type: 'relationship',
      relationTo: 'avenues',
      hasMany: true,
      access: { create: adminsField, update: adminsField },
      admin: {
        position: 'sidebar',
        condition: (data) => data?.role === 'avenueHead',
        description: 'Avenue heads can edit these avenue pages.',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      access: { create: adminsField, update: adminsField },
      admin: { position: 'sidebar', description: 'Untick when someone leaves Pahasara. Never delete accounts.' },
    },
    {
      name: 'member',
      label: 'Member profile',
      type: 'relationship',
      relationTo: 'members',
      access: { create: adminsField, update: adminsField },
      admin: { description: 'Links this login to their public member profile (authorship, team pages).' },
    },
    {
      type: 'row',
      fields: [
        { name: 'batch', type: 'number', admin: { readOnly: true, description: 'From the student email' } },
        { name: 'degree', type: 'text', admin: { readOnly: true, description: 'From the student email' } },
      ],
    },
  ],
}
