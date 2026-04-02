# Clerk M2M Tokens Demo

Two services. One repo. Machine-to-machine authentication with [Clerk](https://go.clerk.com/sonny).

- **dashboard-app** — Next.js app with a protected API route (the receiving machine)
- **agent-service** — Node.js CLI that calls the API (the calling machine)

---

## 1. Sign Up & Create Machines

1. Sign up for [Clerk](https://go.clerk.com/sonny) and create a project
2. Go to [M2M Authentication](https://dashboard.clerk.com/~/machines/configure) in your Clerk dashboard
2. Create a machine called **"dashboard-api"**
3. Create a machine called **"analytics-agent"**
4. On **analytics-agent**, go to **Scopes** and select **dashboard-api**

> Scopes are machine IDs. They control which machines can talk to which.

---

## 2. Set Up Environment Variables

### Dashboard App

```bash
cd dashboard-app
cp .env.example .env.local
```

| Variable                            | Where to find it                                           |
| ----------------------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Dashboard → API Keys                                 |
| `CLERK_SECRET_KEY`                  | Clerk Dashboard → API Keys                                 |
| `CLERK_MACHINE_SECRET_KEY`          | Clerk Dashboard → M2M → **dashboard-api** → Machine secret |

### Agent Service

```bash
cd agent-service
cp .env.example .env
```

| Variable                   | Where to find it                                             |
| -------------------------- | ------------------------------------------------------------ |
| `CLERK_SECRET_KEY`         | Clerk Dashboard → API Keys                                   |
| `CLERK_MACHINE_SECRET_KEY` | Clerk Dashboard → M2M → **analytics-agent** → Machine secret |
| `DASHBOARD_URL`            | Leave as `http://localhost:3000` for local dev               |

> Each service gets its OWN machine secret key.

---

## 3. Install & Run

```bash
cd dashboard-app && pnpm install
cd ../agent-service && pnpm install
```

**Terminal 1 — Dashboard:**

```bash
cd dashboard-app
pnpm dev
```

**Terminal 2 — Agent:**

```bash
cd agent-service
pnpm start          # Interactive menu (recommended)
```

This launches an interactive CLI menu — use the arrow keys to select an action:

```
🤖 Clerk M2M Agent Service
────────────────────────────

  ○ No token stored

? What do you want to do?
❯ 🔑  Generate token
  📊  Get analytics
  🚫  Revoke token
  🗑️   Delete local token
  🤖  Run full demo
  👋  Exit
```

You can also run each command individually:

```bash
pnpm generate       # Create an M2M token and save to .token.json
pnpm get-analytics  # Call /api/analytics with the stored token
pnpm revoke         # Revoke the stored token via Clerk
pnpm delete         # Delete the local .token.json file
pnpm demo           # Run the full 4-step demo automatically
```

---

## 4. Recommended Demo Flow

1. **Get analytics** (no token) — see the 401 rejection
2. **Generate token** — create an M2M token via Clerk
3. **Get analytics** (valid token) — see the 200 OK with data
4. **Revoke token** — revoke it on Clerk's side
5. **Get analytics** (revoked token) — see the 401 rejection from Clerk
6. **Delete local token** — clear the local `.token.json`

Or select **Run full demo** to run steps 2-5 automatically with pauses between each.

---

## How It Works

**Agent creates a token:**

```ts
const m2mToken = await clerk.m2m.createToken();
```

**Agent sends it as a Bearer header:**

```ts
fetch("http://localhost:3000/api/analytics", {
  headers: { Authorization: `Bearer ${m2mToken.token}` },
});
```

**Dashboard verifies it:**

```ts
const client = await clerkClient();
const verified = await client.m2m.verify({ token });
// verified.subject = which machine is calling
// verified.revoked = whether the token has been revoked
```

---

## Resources

- [Sign up for Clerk](https://go.clerk.com/sonny)
- [Clerk M2M Docs](https://clerk.com/docs/guides/development/machine-auth/m2m-tokens)
- [Machine Auth Overview](https://clerk.com/docs/guides/development/machine-auth)
