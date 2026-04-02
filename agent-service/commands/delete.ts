import { loadToken, clearToken } from "../lib/token-store.js";

const stored = loadToken();

if (!stored) {
  console.log("❌ No token stored. Nothing to delete.");
  process.exit(1);
} else {
  clearToken();
  console.log(`🗑️  Deleted stored token ${stored.id} from .token.json`);
  console.log("\n💡 Run `pnpm generate` to create a new one.");
}
