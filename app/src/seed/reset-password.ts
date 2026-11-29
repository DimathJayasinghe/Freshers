/**
 * Emergency password reset for a CMS account, run on the server only:
 *
 *   npm run reset-password -- 2024is105@stu.ucsc.cmb.ac.lk
 *
 * Prints a new random password once, also unlocks the account and marks it verified.
 * Normal users should use "Forgot password" on /admin instead.
 */
import config from '@payload-config'
import crypto from 'crypto'
import { getPayload } from 'payload'

const email = (process.argv.slice(2).find((a) => a.includes('@')) || process.env.RESET_EMAIL || '').trim().toLowerCase()
if (!email) {
  console.error('Usage: npm run reset-password -- <email>')
  process.exit(1)
}

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, depth: 0 })
if (!docs[0]) {
  console.error(`No CMS account with email ${email}`)
  process.exit(1)
}

const password = crypto.randomBytes(12).toString('base64url')
await payload.update({
  collection: 'users',
  id: docs[0].id,
  data: { password, _verified: true, loginAttempts: 0, lockUntil: null },
})
console.log(`\nNew password for ${email}:\n\n    ${password}\n\nSign in at /admin and change it under your account.\n`)
process.exit(0)
