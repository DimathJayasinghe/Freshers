import type { CollectionConfig, Where } from 'payload'

import { adminsOnly, canApprove, getUser, loggedIn, userMemberId } from '../access/roles'
import { auditChange, auditDelete } from '../hooks/audit'
import { slugFrom } from '../hooks/slug'
import { enforceWorkflow, notifyReviewers } from '../hooks/workflow'
import { WORKFLOW_OPTIONS } from '../lib/workflow'

/**
 * Built-in blog. Any member can write; one avenue head approves and publishes
 * (docs/04 §5). Payload drafts + versions give autosave, preview and history.
 */
export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'avenue', 'workflowStatus', '_status', 'updatedAt'],
    group: 'Content',
    description:
      'Write a post, set status to "In review" and Save draft. An avenue head will approve and publish it.',
  },
  versions: {
    drafts: { autosave: { interval: 2000 }, schedulePublish: true },
    maxPerDoc: 50,
  },
  access: {
    read: ({ req }) => {
      const user = getUser(req)
      if (!user) return { _status: { equals: 'published' } }
      if (canApprove(req)) return true
      const memberId = userMemberId(user)
      const where: Where = {
        or: [{ _status: { equals: 'published' } }, ...(memberId ? [{ authors: { in: [memberId] } }] : [])],
      }
      return where
    },
    readVersions: ({ req }) => {
      if (canApprove(req)) return true
      const memberId = userMemberId(getUser(req))
      return memberId ? { 'version.authors': { in: [memberId] } } : false
    },
    create: loggedIn,
    update: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      if (canApprove(req)) return true
      const memberId = userMemberId(user)
      return memberId ? { authors: { in: [memberId] } } : false
    },
    delete: adminsOnly,
  },
  hooks: {
    beforeChange: [enforceWorkflow],
    afterChange: [notifyReviewers, auditChange('posts', (d) => `${d.title} · ${d.workflowStatus}`)],
    afterDelete: [auditDelete('posts')],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'excerpt', type: 'textarea', localized: true, maxLength: 300 },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar' },
      hooks: { beforeValidate: [slugFrom('title')] },
    },
    {
      name: 'avenue',
      type: 'relationship',
      relationTo: 'avenues',
      required: true,
      admin: { position: 'sidebar', description: 'The head of this avenue is notified first.' },
    },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'members',
      hasMany: true,
      required: true,
      admin: { position: 'sidebar' },
      defaultValue: ({ user }: { user?: { member?: number | { id: number } | null } | null }) => {
        const m = user?.member
        return m ? [typeof m === 'object' ? m.id : m] : []
      },
    },
    {
      name: 'workflowStatus',
      label: 'Review status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: WORKFLOW_OPTIONS,
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'reviewNotes',
      type: 'textarea',
      admin: { position: 'sidebar', description: 'Internal notes between author and reviewer. Never shown publicly.' },
    },
    {
      name: 'approvedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar', readOnly: true, description: 'Set automatically when a head approves.' },
    },
    { name: 'approvedAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'isArchive', label: 'From the 2015–2019 archive', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
