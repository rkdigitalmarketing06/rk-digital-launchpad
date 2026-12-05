// Usage: ADMIN_PASSWORD='...' node scripts/create-admin.mjs <email> "<name>" <owner|manager|viewer>
// Prints a SQL statement. Run it with:
//   npx wrangler d1 execute rk_crm --remote --command "<printed SQL>"
// The password is read from an environment variable so it never lands in the repo.
import { webcrypto as crypto } from "node:crypto";

const [email, name, role = "owner"] = process.argv.slice(2);
const password = process.env.ADMIN_PASSWORD || "";
if (!email || !name || !["owner", "manager", "viewer"].includes(role)) {
  console.error('Usage: ADMIN_PASSWORD=... node scripts/create-admin.mjs <email> "<name>" <owner|manager|viewer>');
  process.exit(1);
}
if (password.length < 12) {
  console.error("ADMIN_PASSWORD must be at least 12 characters.");
  process.exit(1);
}
const iterations = 100000; // Cloudflare Workers maximum for PBKDF2
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
const b64 = (b) => Buffer.from(b).toString("base64");
const hash = `pbkdf2$${iterations}$${b64(salt)}$${b64(bits)}`;
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
console.log(
  `INSERT INTO admin_users (email, name, role, password_hash, created_at) VALUES (${q(email.toLowerCase())}, ${q(name)}, ${q(role)}, ${q(hash)}, ${q(new Date().toISOString())});`,
);
