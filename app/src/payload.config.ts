import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Appointments } from './collections/Appointments'
import { AuditLog } from './collections/AuditLog'
import { Avenues } from './collections/Avenues'
import { Categories } from './collections/Categories'
import { Events } from './collections/Events'
import { Media } from './collections/Media'
import { Members } from './collections/Members'
import { Posts } from './collections/Posts'
import { Terms } from './collections/Terms'
import { Users } from './collections/Users'
import { env } from './env'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

// Origins allowed to use the admin/API with cookies (CSRF/CORS):
// the site URL, every Vercel URL of this deployment, and local dev ports.
const allowedOrigins = [
  env.siteUrl,
  ...env.vercelOrigins,
  ...(process.env.NODE_ENV !== 'production' ? ['http://localhost:3000', 'http://localhost:3001'] : []),
].filter((v, i, a) => a.indexOf(v) === i)

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: env.siteUrl,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Pahasara CMS', icons: [{ rel: 'icon', type: 'image/png', url: '/brand/logo-mark.png' }] },
    components: {
      graphics: {
        Logo: '/components/admin/Brand#Logo',
        Icon: '/components/admin/Brand#Icon',
      },
    },
  },
  collections: [Posts, Events, Categories, Media, Avenues, Members, Terms, Appointments, Users, AuditLog],
  globals: [SiteSettings],
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'සිංහල', code: 'si' },
      { label: 'தமிழ்', code: 'ta' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: env.payloadSecret,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: env.databaseUrl },
    // Local dev pushes schema changes automatically; Vercel/production only ever uses migrations.
    // Never push against the production (Neon) database, even from a local script.
    push: process.env.NODE_ENV !== 'production' && !process.env.VERCEL && !process.env.NEON_DATABASE_URL,
    // Self-hosted (Docker on the UCSC server): apply pending migrations when the server starts.
    // Opt-in via MIGRATE_ON_START=true (set in the Dockerfile) so a local `npm start` against the
    // dev database never stops at Payload's "dev mode push detected" prompt.
    // On Vercel migrations run in the build step instead (npm run vercel-build).
    prodMigrations: process.env.MIGRATE_ON_START === 'true' && !process.env.VERCEL ? migrations : undefined,
  }),
  // Without RESEND_API_KEY, Payload prints emails to the server console.
  email: env.resendApiKey
    ? resendAdapter({
        apiKey: env.resendApiKey,
        defaultFromAddress: env.emailFromAddress,
        defaultFromName: env.emailFromName,
      })
    : undefined,
  upload: { limits: { fileSize: 15_000_000 } },
  cors: allowedOrigins,
  csrf: allowedOrigins,
  sharp,
  plugins: [
    // Vercel Blob for images when BLOB_READ_WRITE_TOKEN is set (Vercel); local /media otherwise.
    // clientUploads: the browser uploads straight to Blob, avoiding Vercel's 4.5 MB request limit.
    // disablePayloadAccessControl: images are public, so serve them from Blob's CDN directly.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
      collections: {
        media: { prefix: 'media', disablePayloadAccessControl: true },
      },
    }),
  ],
})
