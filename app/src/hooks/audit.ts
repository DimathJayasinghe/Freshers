import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionAfterLoginHook,
  PayloadRequest,
} from 'payload'

import { getUser } from '../access/roles'

/**
 * Audit log (docs/04 §7): who changed what, and when. Includes every approval.
 * Written with the same `req` so it joins the request's transaction.
 */
async function write(
  req: PayloadRequest,
  entry: { action: 'create' | 'update' | 'delete' | 'login'; collection: string; docId?: string; summary?: string },
) {
  try {
    const user = getUser(req)
    await req.payload.create({
      collection: 'audit-log',
      data: {
        action: entry.action,
        targetCollection: entry.collection,
        docId: entry.docId,
        summary: entry.summary,
        user: user ? Number(user.id) : undefined,
      },
      req,
      overrideAccess: true,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to write audit log entry' })
  }
}

export const auditChange =
  (collection: string, describe?: (doc: Record<string, unknown>) => string): CollectionAfterChangeHook =>
  async ({ doc, operation, req, context }) => {
    if (context?.skipAudit) return doc
    await write(req, {
      action: operation === 'create' ? 'create' : 'update',
      collection,
      docId: String(doc.id),
      summary: describe?.(doc as Record<string, unknown>),
    })
    return doc
  }

export const auditDelete =
  (collection: string): CollectionAfterDeleteHook =>
  async ({ doc, req }) => {
    await write(req, { action: 'delete', collection, docId: String(doc.id) })
    return doc
  }

export const auditLogin: CollectionAfterLoginHook = async ({ user, req }) => {
  await write(req, { action: 'login', collection: 'users', docId: String(user.id), summary: user.email })
  return user
}
