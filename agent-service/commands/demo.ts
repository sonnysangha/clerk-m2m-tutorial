import { clerk, DASHBOARD_URL } from "../lib/clerk.js";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function banner(step: number, title: string) {
  console.log(`\n${"═".repeat(50)}`);
  console.log(`  Step ${step}/4: ${title}`);
  console.log(`${"═".repeat(50)}\n`);
}

console.log("🤖 Clerk M2M Demo — Full Walkthrough");
console.log("────────────────────────────────────────────────\n");

// Step 1: Generate token
banner(1, "Generate M2M Token");
const m2mToken = await clerk.m2m.createToken();
console.log("🔑 Token created successfully!");
console.log(`   ID:      ${m2mToken.id}`);
console.log(`   Subject: ${m2mToken.subject}`);
console.log(`   Scopes:  ${m2mToken.scopes.length ? m2mToken.scopes.join(", ") : "(none)"}`);
console.log(`   JWT:     ${m2mToken.token!.slice(0, 30)}...`);

await sleep(1500);

// Step 2: Use token
banner(2, "Call Protected API with Valid Token");
console.log(`📡 GET ${DASHBOARD_URL}/api/analytics`);
console.log(`   Authorization: Bearer ${m2mToken.token!.slice(0, 20)}...\n`);

const res = await fetch(`${DASHBOARD_URL}/api/analytics`, {
  headers: { Authorization: `Bearer ${m2mToken.token!}` },
});
const data = await res.json();
console.log(`📊 Response: ${res.status} OK`);
console.log(JSON.stringify(data, null, 2));

await sleep(1500);

// Step 3: Revoke token
banner(3, "Revoke the Token");
await clerk.m2m.revokeToken({ m2mTokenId: m2mToken.id });
console.log(`🚫 Token ${m2mToken.id} has been revoked!`);

await sleep(1500);

// Step 4: Try revoked token
banner(4, "Call API Again with Revoked Token");
console.log(`📡 GET ${DASHBOARD_URL}/api/analytics`);
console.log(`   Authorization: Bearer ${m2mToken.token!.slice(0, 20)}...\n`);

const revokedRes = await fetch(`${DASHBOARD_URL}/api/analytics`, {
  headers: { Authorization: `Bearer ${m2mToken.token!}` },
});
const revokedData = await revokedRes.json();
console.log(`❌ Response: ${revokedRes.status}`);
console.log(JSON.stringify(revokedData, null, 2));

console.log(`\n${"═".repeat(50)}`);
console.log("  ✅ Demo complete!");
console.log(`${"═".repeat(50)}\n`);
