import { APIError, type CollectionAfterChangeHook, type CollectionBeforeChangeHook } from 'payload'

import { getUser, idOf, userMemberId } from '../access/roles'
import { env } from '../env'
import { decideSave, type WorkflowStatus } from '../lib/workflow'

type Rel = number | string | { id: number | string }

/**
 * Enforces the review rule on Posts and Events:
 * members can draft and submit for review; one avenue head (or an admin) approves
 * and publishes. The approval is recorded in `approvedBy` / `approvedAt`.
 */
export const enforceWorkflow: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  const user = getUser(req)
  const memberId = userMemberId(user)
  const authors = ((data.authors ?? originalDoc?.authors ?? []) as Rel[]).map((a) => idOf(a))
  const isAuthor = memberId !== null && authors.some((a) => String(a) === String(memberId))

  const decision = decideSave({
    role: user ? (user.role ?? 'member') : null,
    isAuthor,
    publishing: data._status === 'published',
    requestedStatus: (data.workflowStatus ?? originalDoc?.workflowStatus ?? 'draft') as WorkflowStatus,
    headsNeedPeerApproval: env.headsNeedPeerApproval,
  })

  if (!decision.allowed) throw new APIError(decision.reason, 403, null, true)

  data.workflowStatus = decision.status
  if (decision.recordApproval && user) {
    data.approvedBy = Number(user.id)
    data.approvedAt = new Date().toISOString()
  } else if (user) {
    // Nobody can set approval fields by hand: keep whatever was recorded before.
    data.approvedBy = idOf(originalDoc?.approvedBy as Rel) ?? null
    data.approvedAt = originalDoc?.approvedAt ?? null
  }
  if (decision.status === 'published' && !data.publishedAt && !originalDoc?.publishedAt) {
    data.publishedAt = new Date().toISOString()
  }
  return data
}

/** Emails avenue heads when a post is submitted for review. */
export const notifyReviewers: CollectionAfterChangeHook = async ({ doc, previousDoc, req, collection }) => {
  const submitted = doc.workflowStatus === 'in_review' && previousDoc?.workflowStatus !== 'in_review'
  if (!submitted) return doc

  try {
    const heads = await req.payload.find({
      collection: 'users',
      where: { and: [{ role: { equals: 'avenueHead' } }, { active: { equals: true } }] },
      depth: 0,
      limit: 100,
      overrideAccess: true,
      req,
    })
    const avenueId = idOf(doc.avenue as Rel)
    // Heads of the post's own avenue first, then everyone else.
    const sorted = [...heads.docs].sort((a, b) => {
      const own = (u: (typeof heads.docs)[number]) =>
        (u.avenues ?? []).some((av) => String(idOf(av as Rel)) === String(avenueId)) ? 0 : 1
      return own(a) - own(b)
    })
    const to = sorted.map((u) => u.email).filter(Boolean)
    if (!to.length) return doc

    const adminUrl = `${env.siteUrl}/admin/collections/${collection.slug}/${doc.id}`
    await req.payload.sendEmail({
      to,
      subject: `Review needed: "${doc.title}"`,
      html: `<p>A Pahasara member submitted <strong>${doc.title}</strong> for review.</p>
<p>Any one avenue head can approve and publish it:</p>
<p><a href="${adminUrl}">${adminUrl}</a></p>`,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Could not notify reviewers' })
  }
  return doc
}
