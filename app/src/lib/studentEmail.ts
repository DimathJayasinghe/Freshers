/**
 * UCSC student emails look like `2024is105@stu.ucsc.cmb.ac.lk`:
 * batch (2024) + degree code (is) + index (105).
 */
export const STUDENT_DOMAIN = 'stu.ucsc.cmb.ac.lk'
export const DEFAULT_ALLOWED_DOMAINS = ['stu.ucsc.cmb.ac.lk', 'ucsc.cmb.ac.lk']

export type StudentEmailInfo = { batch: number; degree: string; indexNo: string }

export function parseStudentEmail(email: string | null | undefined): StudentEmailInfo | null {
  if (!email) return null
  const match = email
    .trim()
    .toLowerCase()
    .match(/^(\d{4})([a-z]+)(\d+)@stu\.ucsc\.cmb\.ac\.lk$/)
  if (!match) return null
  const [, year, degree, index] = match
  return { batch: Number(year), degree: degree.toUpperCase(), indexNo: `${year}${degree}${index}` }
}

export function parseAllowedDomains(raw: string | null | undefined): string[] {
  const list = (raw ?? '')
    .split(',')
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean)
  return list.length ? list : DEFAULT_ALLOWED_DOMAINS
}

export function isAllowedEmail(email: string | null | undefined, domains: string[]): boolean {
  if (!email) return false
  const at = email.trim().toLowerCase().lastIndexOf('@')
  if (at < 1) return false
  return domains.includes(email.trim().toLowerCase().slice(at + 1))
}
