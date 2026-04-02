import { clerk } from "../lib/clerk.js";
import { saveToken } from "../lib/token-store.js";

console.log("🤖 Generating M2M token...\n");

const m2mToken = await clerk.m2m.createToken();

saveToken({
  id: m2mToken.id,
  token: m2mToken.token!,
  subject: m2mToken.subject,
  scopes: m2mToken.scopes,
  createdAt: new Date().toISOString(),
});

console.log("🔑 Token created successfully!");
console.log(`   ID:      ${m2mToken.id}`);
console.log(`   Subject: ${m2mToken.subject}`);
console.log(`   Scopes:  ${m2mToken.scopes.length ? m2mToken.scopes.join(", ") : "(none)"}`);
console.log(`   JWT:     ${m2mToken.token!.slice(0, 30)}...`);
console.log("\n✅ Token saved to .token.json — run `pnpm get-analytics` to use it.");
