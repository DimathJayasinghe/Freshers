import { describe, expect, it } from 'vitest'

import { decideSave } from '../../src/lib/workflow'

const base = { isAuthor: false, publishing: false, requestedStatus: 'draft' as const, headsNeedPeerApproval: false }

describe('blog approval workflow', () => {
  it('lets a member save a draft and submit for review', () => {
    expect(decideSave({ ...base, role: 'member', isAuthor: true })).toMatchObject({ allowed: true, status: 'draft' })
    expect(decideSave({ ...base, role: 'member', isAuthor: true, requestedStatus: 'in_review' })).toMatchObject({
      allowed: true,
      status: 'in_review',
    })
  })

  it('never lets a member publish or approve', () => {
    expect(decideSave({ ...base, role: 'member', isAuthor: true, publishing: true }).allowed).toBe(false)
    expect(decideSave({ ...base, role: 'member', isAuthor: true, requestedStatus: 'approved' }).allowed).toBe(false)
    expect(decideSave({ ...base, role: 'scorer', publishing: true }).allowed).toBe(false)
  })

  it("lets any one avenue head publish a member's post and records the approval", () => {
    expect(decideSave({ ...base, role: 'avenueHead', publishing: true, requestedStatus: 'in_review' })).toEqual({
      allowed: true,
      status: 'published',
      recordApproval: true,
    })
  })

  it("lets heads publish their own posts unless peer approval is required", () => {
    expect(decideSave({ ...base, role: 'avenueHead', isAuthor: true, publishing: true }).allowed).toBe(true)
    expect(
      decideSave({ ...base, role: 'avenueHead', isAuthor: true, publishing: true, headsNeedPeerApproval: true }).allowed,
    ).toBe(false)
  })

  it('lets admins and superadmins always publish', () => {
    for (const role of ['admin', 'superadmin'] as const) {
      expect(
        decideSave({ ...base, role, isAuthor: true, publishing: true, headsNeedPeerApproval: true }).allowed,
      ).toBe(true)
    }
  })

  it('lets a head request changes', () => {
    expect(decideSave({ ...base, role: 'avenueHead', requestedStatus: 'changes_requested' })).toMatchObject({
      allowed: true,
      status: 'changes_requested',
      recordApproval: false,
    })
  })

  it('never marks a draft save as published', () => {
    expect(decideSave({ ...base, role: 'admin', requestedStatus: 'published' })).toMatchObject({
      allowed: true,
      status: 'approved',
    })
  })

  it('allows system saves (seed scripts) to publish', () => {
    expect(decideSave({ ...base, role: null, publishing: true })).toMatchObject({ allowed: true, recordApproval: false })
  })
})
