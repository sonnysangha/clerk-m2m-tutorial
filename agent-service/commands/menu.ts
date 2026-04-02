import { select } from "@inquirer/prompts";
import { clerk, DASHBOARD_URL } from "../lib/clerk.js";
import { saveToken, loadToken, clearToken } from "../lib/token-store.js";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function tokenStatus(): string {
  const stored = loadToken();
  if (!stored) return `\x1b[90m○ No token stored\x1b[0m`;
  if (stored.revoked) return `\x1b[31m● Token stored (revoked)\x1b[0m  ${stored.id}`;
  return `\x1b[32m● Token stored\x1b[0m  ${stored.id}`;
}

async function generateToken() {
  console.log("\n🤖 Generating M2M token...\n");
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
}

async function getAnalytics() {
  const stored = loadToken();
  const headers: Record<string, string> = {};

  if (stored) {
    headers.Authorization = `Bearer ${stored.token}`;
    console.log(`\n🤖 Using token ${stored.id}`);
  } else {
    console.log("\n🤖 No token stored — calling without authentication");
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
}

async function revokeToken() {
  const stored = loadToken();
  if (!stored) {
    console.log("\n❌ No token found. Generate one first.");
    return;
  }
  console.log(`\n🤖 Revoking token ${stored.id}...\n`);
  await clerk.m2m.revokeToken({ m2mTokenId: stored.id });
  saveToken({ ...stored, revoked: true });
  console.log("🚫 Token revoked successfully!");
  console.log("💡 Token still saved locally — select Get analytics to see Clerk reject it.");
}

function deleteToken() {
  const stored = loadToken();
  if (!stored) {
    console.log("\n❌ No token stored. Nothing to delete.");
    return;
  }
  clearToken();
  console.log(`\n🗑️  Deleted stored token ${stored.id} from .token.json`);
}

async function runDemo() {
  function banner(step: number, title: string) {
    console.log(`\n${"═".repeat(50)}`);
    console.log(`  Step ${step}/4: ${title}`);
    console.log(`${"═".repeat(50)}\n`);
  }

  console.log("\n🤖 Clerk M2M Demo — Full Walkthrough");
  console.log("────────────────────────────────────────────────\n");

  banner(1, "Generate M2M Token");
  const m2mToken = await clerk.m2m.createToken();
  console.log("🔑 Token created successfully!");
  console.log(`   ID:      ${m2mToken.id}`);
  console.log(`   Subject: ${m2mToken.subject}`);
  console.log(`   Scopes:  ${m2mToken.scopes.length ? m2mToken.scopes.join(", ") : "(none)"}`);
  console.log(`   JWT:     ${m2mToken.token!.slice(0, 30)}...`);

  await sleep(1500);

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

  banner(3, "Revoke the Token");
  await clerk.m2m.revokeToken({ m2mTokenId: m2mToken.id });
  console.log(`🚫 Token ${m2mToken.id} has been revoked!`);

  await sleep(1500);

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
  console.log(`${"═".repeat(50)}`);
}

async function main() {
  console.log("\n🤖 Clerk M2M Agent Service");
  console.log("────────────────────────────\n");

  while (true) {
    console.log(`\n  ${tokenStatus()}\n`);

    const action = await select({
      message: "What do you want to do?",
      choices: [
        { name: "🔑  Generate token", value: "generate" },
        { name: "📊  Get analytics", value: "get" },
        { name: "🚫  Revoke token", value: "revoke" },
        { name: "🗑️   Delete local token", value: "delete" },
        { name: "🤖  Run full demo", value: "demo" },
        { name: "👋  Exit", value: "exit" },
      ],
    });

    switch (action) {
      case "generate":
        await generateToken();
        break;
      case "get":
        await getAnalytics();
        break;
      case "revoke":
        await revokeToken();
        break;
      case "delete":
        deleteToken();
        break;
      case "demo":
        await runDemo();
        break;
      case "exit":
        console.log("\n👋 Goodbye!\n");
        process.exit(0);
    }
  }
}

main();
