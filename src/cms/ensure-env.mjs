// Creates a private key for local work the first time. Servers must set their own PAYLOAD_SECRET.
import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";

mkdirSync(process.env.STORAGE_DIR || "storage", { recursive: true });
const has = (file) => existsSync(file) && /^PAYLOAD_SECRET=\S+/m.test(readFileSync(file, "utf8"));
if (!process.env.PAYLOAD_SECRET && ![".env", ".env.local", ".env.production", ".env.production.local"].some(has)) {
  if (process.env.CI) throw new Error("Set PAYLOAD_SECRET in the environment.");
  appendFileSync(".env.local", `\nPAYLOAD_SECRET=${randomBytes(32).toString("hex")}\n`, { mode: 0o600 });
  console.log("Created a private key in .env.local.");
}
