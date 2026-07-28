// Prisma v7 config — connection URLs are defined here, not in schema.prisma
import "dotenv/config";
import { defineConfig } from "prisma/config";

// Add PostgreSQL schema=le360 to isolate Le 360 tables from other projects
// on the same shared Supabase database
function withSchema(url: string | undefined): string | undefined {
	if (!url) return url;
	const sep = url.includes("?") ? "&" : "?";
	return `${url}${sep}schema=le360`;
}

export default defineConfig({
	schema: "prisma/schema.prisma",
	migrations: {
		path: "prisma/migrations",
	},
	datasource: {
		// Use DIRECT_URL (port 5432) for Prisma CLI / migrations — bypasses pgbouncer
		// le360 schema keeps our tables isolated from other projects on the same DB
		url: withSchema(process.env.DIRECT_URL ?? process.env.DATABASE_URL),
	},
});
