import { createClerkClient } from '@clerk/backend'

if (!process.env.CLERK_SECRET_KEY || !process.env.CLERK_MACHINE_SECRET_KEY) {
  throw new Error('Missing CLERK_SECRET_KEY or CLERK_MACHINE_SECRET_KEY in .env')
}

const clerk = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
  machineSecretKey: process.env.CLERK_MACHINE_SECRET_KEY,
})

const DASHBOARD_URL = process.env.DASHBOARD_URL || 'http://localhost:3000'

console.log('🤖 Agent starting...\n')

// 1. Create an M2M token
const m2mToken = await clerk.m2m.createToken()
console.log('🔑 Token created:', m2mToken.id)
console.log('   Subject:', m2mToken.subject)
console.log('   Scopes:', m2mToken.scopes)

// 2. Use the token to call a protected API
const res = await fetch(`${DASHBOARD_URL}/api/analytics`, {
  headers: { Authorization: `Bearer ${m2mToken.token}` },
})
console.log('\n📊 GET /api/analytics:', res.status)
console.log('  ', await res.json())

// 3. Revoke the token
await clerk.m2m.revokeToken({ m2mTokenId: m2mToken.id })
console.log('\n🚫 Token revoked!')

// 4. Try the revoked token
const revokedRes = await fetch(`${DASHBOARD_URL}/api/analytics`, {
  headers: { Authorization: `Bearer ${m2mToken.token}` },
})
console.log('\n❌ After revocation:', revokedRes.status)
console.log('  ', await revokedRes.json())
