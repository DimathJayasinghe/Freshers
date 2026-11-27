import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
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

// In development Next.js moves to :3001 when :3000 is busy; allow both for admin logins.
const allowedOrigins = [
  env.siteUrl,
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
    // Dev pushes schema changes automatically; production uses `npm run migrate`.
    push: process.env.NODE_ENV !== 'production',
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
  plugins: [],
})
