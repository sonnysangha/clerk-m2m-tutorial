import { DASHBOARD_URL } from "../lib/clerk.js";
import { loadToken } from "../lib/token-store.js";

const stored = loadToken();
const headers: Record<string, string> = {};

if (stored) {
  headers.Authorization = `Bearer ${stored.token}`;
  console.log(`🤖 Using token ${stored.id}`);
} else {
  console.log("🤖 No token stored — calling without authentication");
}

console.log(`   Calling GET ${DASHBOARD_URL}/api/analytics...\n`);

const res = await fetch(`${DASHBOARD_URL}/api/analytics`, { headers });
const body = await res.json();

if (res.ok) {
  console.log(`📊 Response: ${res.status} OK`);
} else {
  console.log(`❌ Response: ${res.status}`);
}

console.log(JSON.stringify(body, null, 2));
