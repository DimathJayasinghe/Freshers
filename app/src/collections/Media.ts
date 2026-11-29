import type { CollectionConfig } from 'payload'

import { anyone, getUser, isAdmin, loggedIn } from '../access/roles'

/**
 * Images. Local disk in development (/media, git-ignored); switch to Cloudinary or S3/R2
 * storage before production (docs/03 §5).
 * The original is re-encoded through sharp (resizeOptions), which strips EXIF/GPS data.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: {
    read: anyone,
    create: loggedIn,
    update: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      return isAdmin(req) ? true : { uploadedBy: { equals: user.id } }
    },
    delete: ({ req }) => {
      const user = getUser(req)
      if (!user) return false
      return isAdmin(req) ? true : { uploadedBy: { equals: user.id } }
    },
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === 'create' && req.user && !data.uploadedBy) data.uploadedBy = Number(req.user.id)
        return data
      },
    ],
  },
  upload: {
    // Self-hosted: MEDIA_DIR=/app/media (a Docker volume). Default: ./media.
    ...(process.env.MEDIA_DIR ? { staticDir: process.env.MEDIA_DIR } : {}),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    adminThumbnail: 'thumbnail',
    resizeOptions: { width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 900 },
      { name: 'hero', width: 1920 },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      localized: true,
      admin: { description: 'Describe the photo for screen readers, e.g. "Dancers on stage at Reid Handawa".' },
    },
    { name: 'uploadedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true, position: 'sidebar' } },
  ],
}
