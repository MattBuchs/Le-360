#!/usr/bin/env node
/**
 * Run: node scripts/generate-hash.mjs <your_password>
 * Then copy the output into .env.local as ADMIN_PASSWORD_HASH
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
	console.error("\nUsage: node scripts/generate-hash.mjs <password>\n");
	process.exit(1);
}

if (password.length < 12) {
	console.warn("\n⚠  Warning: password is shorter than 12 characters.\n");
}

const hash = await bcrypt.hash(password, 12);
console.log("\n✅  Hash generated. Add this to your .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH="${hash}"\n`);
