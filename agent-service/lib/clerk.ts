import { createClerkClient } from "@clerk/backend";

if (!process.env.CLERK_SECRET_KEY || !process.env.CLERK_MACHINE_SECRET_KEY) {
  throw new Error("Missing CLERK_SECRET_KEY or CLERK_MACHINE_SECRET_KEY in .env");
}

export const clerk = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
  machineSecretKey: process.env.CLERK_MACHINE_SECRET_KEY,
});

export const DASHBOARD_URL = process.env.DASHBOARD_URL || "http://localhost:3000";
