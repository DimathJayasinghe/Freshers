import type { Access, FieldAccess, PayloadRequest } from 'payload'

/**
 * Roles (see docs/04-cms-backend-and-access.md §2).
 * Access rules run on the server for every request: the admin UI hiding a button is
 * never the only protection.
 */
export const ROLES = ['superadmin', 'admin', 'avenueHead', 'member', 'scorer'] as const
export type Role = (typeof ROLES)[number]

export const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: 'Superadmin', value: 'superadmin' },
  { label: 'Admin (executive committee)', value: 'admin' },
  { label: 'Avenue head', value: 'avenueHead' },
  { label: 'Member', value: 'member' },
  { label: 'Scorer (live events only)', value: 'scorer' },
]

type ID = number | string
type Rel = ID | { id: ID } | null | undefined

export type SessionUser = {
  id: ID
  collection?: string
  role?: Role | null
  active?: boolean | null
  avenues?: Rel[] | null
  member?: Rel
}

export const idOf = (value: Rel): ID | null =>
  value === null || value === undefined ? null : typeof value === 'object' ? value.id : value

/** The signed-in, *active* CMS user, or null. */
export const getUser = (req: PayloadRequest): SessionUser | null => {
  const user = req.user as unknown as SessionUser | null | undefined
  if (!user) return null
  if (user.collection && user.collection !== 'users') return null
  if (user.active === false) return null
  return user
}

export const hasRole = (req: PayloadRequest, ...roles: Role[]): boolean => {
  const user = getUser(req)
  return Boolean(user?.role && roles.includes(user.role))
}

export const isAdmin = (req: PayloadRequest) => hasRole(req, 'superadmin', 'admin')
/** Who may approve and publish members' blog posts and events. */
export const canApprove = (req: PayloadRequest) => hasRole(req, 'superadmin', 'admin', 'avenueHead')

export const userAvenueIds = (user: SessionUser | null): ID[] =>
  (user?.avenues ?? []).map(idOf).filter((v): v is ID => v !== null)

export const userMemberId = (user: SessionUser | null): ID | null => idOf(user?.member)

// ---- Reusable access functions ------------------------------------------------
export const anyone: Access = () => true
export const loggedIn: Access = ({ req }) => Boolean(getUser(req))
export const adminsOnly: Access = ({ req }) => isAdmin(req)
export const superadminOnly: Access = ({ req }) => hasRole(req, 'superadmin')
export const nobody: Access = () => false

export const adminsField: FieldAccess = ({ req }) => isAdmin(req)
export const approversField: FieldAccess = ({ req }) => canApprove(req)

/** Public sees published documents only; signed-in members see drafts too. */
export const publishedOrLoggedIn: Access = ({ req }) =>
  getUser(req) ? true : { _status: { equals: 'published' } }
