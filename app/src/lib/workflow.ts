import type { Role } from '../access/roles'

/**
 * Blog / event review workflow (docs/04 §5).
 *
 *   member writes → draft → in_review → (one avenue head approves) → published
 *                                    ↘ changes_requested → back to the author
 *
 * Pure function so it can be unit-tested without a database.
 */
export const WORKFLOW_STATUSES = [
  'draft',
  'in_review',
  'changes_requested',
  'approved',
  'published',
] as const
export type WorkflowStatus = (typeof WORKFLOW_STATUSES)[number]

export const WORKFLOW_OPTIONS: { label: string; value: WorkflowStatus }[] = [
  { label: 'Draft', value: 'draft' },
  { label: 'In review (submit to an avenue head)', value: 'in_review' },
  { label: 'Changes requested', value: 'changes_requested' },
  { label: 'Approved (not yet published)', value: 'approved' },
  { label: 'Published', value: 'published' },
]

const APPROVERS: Role[] = ['superadmin', 'admin', 'avenueHead']
const MEMBER_ALLOWED: WorkflowStatus[] = ['draft', 'in_review']

export type SaveInput = {
  /** null = system / seed script (no signed-in user) */
  role: Role | null
  /** The signed-in user is one of the post's authors. */
  isAuthor: boolean
  /** This save publishes the document (Payload `_status: 'published'`). */
  publishing: boolean
  /** workflowStatus the editor selected for this save. */
  requestedStatus: WorkflowStatus
  /** HEADS_NEED_PEER_APPROVAL: avenue heads' own posts need another head. */
  headsNeedPeerApproval: boolean
}

export type SaveDecision =
  | { allowed: true; status: WorkflowStatus; recordApproval: boolean }
  | { allowed: false; reason: string }

export function canPublish(role: Role | null, isAuthor: boolean, headsNeedPeerApproval: boolean) {
  if (role === null) return true // system
  if (role === 'superadmin' || role === 'admin') return true
  if (role === 'avenueHead') return !(isAuthor && headsNeedPeerApproval)
  return false
}

export function decideSave(input: SaveInput): SaveDecision {
  const { role, isAuthor, publishing, requestedStatus, headsNeedPeerApproval } = input
  const approver = role === null || APPROVERS.includes(role)

  if (publishing) {
    if (!canPublish(role, isAuthor, headsNeedPeerApproval)) {
      return {
        allowed: false,
        reason:
          role === 'avenueHead'
            ? 'Your own posts need another avenue head to approve them. Set the status to "In review" and save a draft.'
            : 'Only an avenue head can publish. Set the status to "In review" and save a draft so a head can approve it.',
      }
    }
    return { allowed: true, status: 'published', recordApproval: role !== null }
  }

  // Saving a draft (or autosave)
  if (!approver && !MEMBER_ALLOWED.includes(requestedStatus)) {
    return {
      allowed: false,
      reason: 'Members can save as "Draft" or submit "In review". An avenue head approves and publishes.',
    }
  }
  // A draft save can never mark the document "published"
  const status: WorkflowStatus = requestedStatus === 'published' ? 'approved' : requestedStatus
  return { allowed: true, status, recordApproval: approver && status === 'approved' && role !== null }
}
