import { clerk } from "../lib/clerk.js";
import { loadToken, saveToken } from "../lib/token-store.js";

const stored = loadToken();

if (!stored) {
  console.log("❌ No token found. Run `pnpm generate` first.");
  process.exit(1);
} else {
  console.log(`🤖 Revoking token ${stored.id}...\n`);

  await clerk.m2m.revokeToken({ m2mTokenId: stored.id });
  saveToken({ ...stored, revoked: true });

  console.log("🚫 Token revoked successfully!");
  console.log("\n💡 Token still saved locally — run `pnpm get-analytics` to see Clerk reject the revoked token.");
}
