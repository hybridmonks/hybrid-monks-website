/** Creates an admin account, or sets a new password for an existing one. Run on the server: npm run cms:password */
import config from "@payload-config";
import { getPayload } from "payload";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

let hidden = false;
const output = new Writable({ write(chunk, encoding, done) { if (!hidden) process.stdout.write(chunk, encoding); done(); } });
const rl = createInterface({ input: process.stdin, output, terminal: true });
const ask = async (question: string, secret = false) => {
  if (secret) process.stdout.write(question);
  hidden = secret;
  const answer = await rl.question(secret ? "" : question);
  hidden = false;
  if (secret) process.stdout.write("\n");
  return answer;
};

const payload = await getPayload({ config });
const email = (await ask("Email: ")).trim().toLowerCase();
const { docs: [user] } = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1 });
const name = user ? user.name : (await ask("No account uses that email, so one will be created. Name: ")).trim();
const password = await ask("New password (12 characters or more, hidden while you type): ", true);
if (password !== (await ask("Type it again: ", true))) {
  console.error("The passwords do not match. Nothing changed.");
  process.exit(1);
}
try {
  if (user) await payload.update({ collection: "users", id: user.id, data: { password, loginAttempts: 0, lockUntil: null } });
  else await payload.create({ collection: "users", data: { email, name, password, role: "admin" }, context: { setup: true } });
  console.log(user ? "Password changed." : "Admin account created.");
  process.exit(0);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
