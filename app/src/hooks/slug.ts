import type { FieldHook } from 'payload'

export const slugify = (value: string): string =>
  value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9඀-෿஀-௿]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Fills an empty slug from another field (e.g. title/name) on save. */
export const slugFrom =
  (sourceField: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = data?.[sourceField]
    if (typeof source === 'string' && source.trim()) return slugify(source)
    return value
  }
