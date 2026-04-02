import { readFileSync, writeFileSync, unlinkSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TOKEN_PATH = join(__dirname, "..", ".token.json");

export interface StoredToken {
  id: string;
  token: string;
  subject: string;
  scopes: string[];
  createdAt: string;
  revoked?: boolean;
}

export function saveToken(data: StoredToken): void {
  writeFileSync(TOKEN_PATH, JSON.stringify(data, null, 2));
}

export function loadToken(): StoredToken | null {
  if (!existsSync(TOKEN_PATH)) return null;
  return JSON.parse(readFileSync(TOKEN_PATH, "utf-8"));
}

export function clearToken(): void {
  if (existsSync(TOKEN_PATH)) unlinkSync(TOKEN_PATH);
}
