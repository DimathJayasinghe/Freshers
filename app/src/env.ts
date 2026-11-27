import { z } from 'zod'

import { parseAllowedDomains } from './lib/studentEmail'

/**
 * Validated environment variables. The app refuses to start with missing or weak
 * values (docs/04 §4.3). Skipped during `next build` so CI can build without secrets.
 */
const schema = z.object({
  DATABASE_URL: z.string().min(1, 'is required (see .env.example)'),
  PAYLOAD_SECRET: z.string().min(32, 'must be at least 32 random characters'),
  NEXT_PUBLIC_SITE_URL: z.string().optional(),
  ALLOWED_EMAIL_DOMAINS: z.string().default('stu.ucsc.cmb.ac.lk,ucsc.cmb.ac.lk'),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM_ADDRESS: z.string().default('pahasara@ucsc.cmb.ac.lk'),
  EMAIL_FROM_NAME: z.string().default('Pahasara UCSC Media'),
  HEADS_NEED_PEER_APPROVAL: z.string().default('false'),
})

const skipValidation =
  process.env.NEXT_PHASE === 'phase-production-build' || process.env.SKIP_ENV_VALIDATION === 'true'

// Vercel's Neon integration may name the connection string POSTGRES_URL, or use a prefix
// (this project uses NEON_ to avoid clashing with self-hosting POSTGRES_* variables).
const source = {
  ...process.env,
  // NEON_DATABASE_URL wins: it only exists when running with production variables
  // (on Vercel, or locally via `vercel env run -e production`), where the local .env's
  // DATABASE_URL must never be used by mistake.
  DATABASE_URL:
    process.env.NEON_DATABASE_URL || process.env.DATABASE_URL || process.env.POSTGRES_URL || undefined,
}

const result = schema.safeParse(source)

if (!result.success && !skipValidation) {
  const issues = result.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
  const help = process.env.VERCEL
    ? [
        `On Vercel (${process.env.VERCEL_ENV ?? 'unknown'} environment):`,
        '  1. Storage → connect a Neon database to this environment (adds DATABASE_URL)',
        '  2. Settings → Environment Variables → add PAYLOAD_SECRET (48+ random characters)',
        '  3. Redeploy. Variables are only read when a build starts.',
        '  Full steps: docs/05-hosting-on-vercel.md',
      ].join('\n')
    : 'Copy .env.example to .env (or .env.production on the server) and fill it in.'
  throw new Error(`Invalid environment variables:\n${issues}\n${help}`)
}

const raw = result.success
  ? result.data
  : (schema.partial().parse(source) as Partial<z.infer<typeof schema>>)

// Vercel system variables (set automatically on every deployment).
const vercelOrigins = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
  .filter((v): v is string => Boolean(v))
  .map((host) => `https://${host}`)

export const env = {
  databaseUrl: raw.DATABASE_URL ?? '',
  payloadSecret: raw.PAYLOAD_SECRET ?? '',
  /**
   * Public site URL (Payload's serverURL). Vercel preview deployments always use their own URL,
   * because NEXT_PUBLIC_SITE_URL is shared with Production. Otherwise: NEXT_PUBLIC_SITE_URL,
   * else this deployment's Vercel URL, else localhost.
   */
  siteUrl: (
    (process.env.VERCEL_ENV === 'preview' ? vercelOrigins[0] : raw.NEXT_PUBLIC_SITE_URL) ||
    vercelOrigins[0] ||
    'http://localhost:3000'
  ).replace(/\/$/, ''),
  vercelOrigins,
  allowedDomains: parseAllowedDomains(raw.ALLOWED_EMAIL_DOMAINS),
  resendApiKey: raw.RESEND_API_KEY || undefined,
  emailFromAddress: raw.EMAIL_FROM_ADDRESS ?? 'pahasara@ucsc.cmb.ac.lk',
  emailFromName: raw.EMAIL_FROM_NAME ?? 'Pahasara UCSC Media',
  headsNeedPeerApproval: raw.HEADS_NEED_PEER_APPROVAL === 'true',
}
